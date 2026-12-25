import type {
  Attack,
  Closest,
  SearchPhase,
  SeedRun,
  SinglePoint,
} from '../sim/breakit';
import { BREAK_END_MS, BREAK_WARMUP_MS } from '../sim/breakit';
import type { Goal } from '../sim/challenge';
import type { RequestTimeline, TimelineEvent, Violation } from '../sim/oplog';
import type { FailureReason } from '../sim/types';
import { formatCount, formatGoalMs, formatGoalPct, formatShareDown } from './format';
import { t } from '../i18n';

/* ------------------------------------------------------------------ *
 * The words "Can you break it?" uses: fault phrases, schedules and
 * verdict sentences. Kept apart from the panel so they can be tested
 * without rendering anything.
 * ------------------------------------------------------------------ */

/** Names for the parts of a design, by id. */
export interface Names {
  node: (id: string) => string;
  /** An edge as "the cable from A to B". */
  edge: (id: string) => string;
}

/** Seconds as a reader would say them: "12s", "0.5s". */
export function secs(ms: number): string {
  const s = ms / 1000;
  return `${Number.isInteger(s) ? s : s.toFixed(1)}s`;
}

function pct(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

/** One fault, without its timing: "slow Database 5x". */
export function faultPhrase(a: Attack, names: Names): string {
  switch (a.kind) {
    case 'crash':
      return t('crash {target}', { target: names.node(a.target) });
    case 'crash-instance':
      return t('take down one machine of {target}', { target: names.node(a.target) });
    case 'slow':
      return t('slow {target} {factor}x', {
        target: names.node(a.target),
        factor: a.factor,
      });
    case 'errors':
      return t('make {target} fail {rate} of requests', {
        target: names.node(a.target),
        rate: pct(a.rate),
      });
    case 'cut':
      return t('cut {target}', { target: names.edge(a.target) });
    case 'duplicate':
      return t('make {target} deliver {rate} of requests twice', {
        target: names.edge(a.target),
        rate: pct(a.rate),
      });
    case 'pause':
      return t('stall {target}', { target: names.node(a.target) });
    case 'cut-replies':
      return t('make {target} lose its answers', { target: names.edge(a.target) });
  }
}

/** One fault with its timing: "slow Database 5x at 10s for 5s". */
export function attackPhrase(a: Attack, names: Names): string {
  const length = a.forMs === null ? '' : t(' for {length}', { length: secs(a.forMs) });
  return t('{fault} at {time}{length}', {
    fault: faultPhrase(a, names),
    time: secs(a.atMs),
    length,
  });
}

/**
 * A whole schedule as one sentence. Faults at the same moment are joined
 * with "and", later ones with "then". Times are on the replay's clock.
 */
export function scheduleSentence(attacks: readonly Attack[], names: Names): string {
  const groups: Attack[][] = [];
  for (const a of attacks) {
    const last = groups[groups.length - 1];
    if (last && last[0].atMs === a.atMs) last.push(a);
    else groups.push([a]);
  }
  const text = groups
    .map((g) => g.map((a) => attackPhrase(a, names)).join(t(' and ')))
    .join(t(', then '));
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

/** The counted window, as the verdict names it. */
export function windowPhrase(): string {
  return t('Between {from} and {to}', {
    from: secs(BREAK_WARMUP_MS),
    to: secs(BREAK_END_MS),
  });
}

/** Whose requests a goal is about: "requests" or "requests from Checkout". */
function whose(goal: Goal, names: Names): string {
  return goal.route === undefined
    ? t('requests')
    : t('requests from {name}', { name: names.node(goal.route) });
}

/**
 * The line a goal has to stay under, as the verdict quotes it. A run that
 * fell behind broke whatever the goal said, so it gets the reason instead.
 */
export function goalLine(goal: Goal, run?: SeedRun): string {
  if (run?.outcome === 'falling-behind') {
    return t(
      'A backlog that keeps growing fails everything in the end, so this counts as broken whatever the goal.',
    );
  }
  switch (goal.metric) {
    case 'errorRate':
      return t('The goal was {max} or less.', { max: formatGoalPct(goal.max) });
    case 'p99':
      return t('The goal was {max} or less.', { max: formatGoalMs(goal.max) });
    case 'p95':
      return t('The goal was {max} or less.', { max: formatGoalMs(goal.max) });
    default:
      return goal.max === 0
        ? t('The goal was none.')
        : t('The goal was {max} or fewer.', { max: goal.max });
  }
}

/** What a run did to the goal, in a sentence, without the goal itself. */
export function effectSentence(run: SeedRun, goal: Goal, names: Names): string {
  const who = whose(goal, names);
  if (run.outcome === 'nothing-completed') {
    return t('{WINDOW_PHRASE}, none of the {who} got through.', {
      WINDOW_PHRASE: windowPhrase(),
      who,
    });
  }
  if (run.outcome === 'falling-behind') {
    const share = formatShareDown(run.keptUp);
    const answered = (run.keptUp ?? 0) > 0.9 ? share : t('only {share}', { share });
    return t(
      '{WINDOW_PHRASE}, {who} piled up faster than they finished: {answered} got an answer and the rest were still waiting.',
      { WINDOW_PHRASE: windowPhrase(), who, answered },
    );
  }
  switch (goal.metric) {
    case 'errorRate':
      return run.actual === null
        ? t('{WINDOW_PHRASE}, none of the {who} got an answer.', {
            WINDOW_PHRASE: windowPhrase(),
            who,
          })
        : t('{WINDOW_PHRASE}, {actual} of {who} failed.', {
            WINDOW_PHRASE: windowPhrase(),
            actual: formatGoalPct(run.actual),
            who,
          });
    case 'p99':
      return t('{WINDOW_PHRASE}, the slowest 1 in 100 {who} took {actual} or longer.', {
        WINDOW_PHRASE: windowPhrase(),
        who,
        actual: formatGoalMs(run.actual),
      });
    case 'p95':
      return t('{WINDOW_PHRASE}, the slowest 1 in 20 {who} took {actual} or longer.', {
        WINDOW_PHRASE: windowPhrase(),
        who,
        actual: formatGoalMs(run.actual),
      });
    case 'lostWrites':
      return run.actual === 1
        ? t('{n} saved write never reached the database.', { n: run.actual ?? 0 })
        : t('{n} saved writes never reached the database.', { n: run.actual ?? 0 });
    case 'lostJobs':
      return run.actual === 1
        ? t('{n} accepted job failed later.', { n: run.actual ?? 0 })
        : t('{n} accepted jobs failed later.', { n: run.actual ?? 0 });
    case 'doubleCharges':
      return run.actual === 1
        ? t('{window}, {n} payment was charged more than once.', {
            window: windowPhrase(),
            n: run.actual ?? 0,
          })
        : t('{window}, {n} payments were charged more than once.', {
            window: windowPhrase(),
            n: run.actual ?? 0,
          });
    case 'lostAckedWrites':
      return run.actual === 1
        ? t(
            '{window}, {n} write the client was told was saved never reached storage.',
            { window: windowPhrase(), n: run.actual ?? 0 },
          )
        : t(
            '{window}, {n} writes the client was told were saved never reached storage.',
            { window: windowPhrase(), n: run.actual ?? 0 },
          );
    case 'staleReads':
      return run.actual === 1
        ? t(
            '{window}, {n} read missed a write the same client had been told was saved.',
            { window: windowPhrase(), n: run.actual ?? 0 },
          )
        : t(
            '{window}, {n} reads missed a write the same client had been told was saved.',
            { window: windowPhrase(), n: run.actual ?? 0 },
          );
    case 'nonLinearizable':
      return run.actual === 1
        ? t('{window}, {n} read got an older value than one already confirmed.', {
            window: windowPhrase(),
            n: run.actual ?? 0,
          })
        : t('{window}, {n} reads got an older value than one already confirmed.', {
            window: windowPhrase(),
            n: run.actual ?? 0,
          });
    case 'queueDepth':
      return '';
  }
}

/** The fault-free figure under a goal: "With no faults, 0.4% of requests fail." */
export function baselineSentence(run: SeedRun, goal: Goal, names: Names): string {
  const who = whose(goal, names);
  if (run.outcome === 'nothing-completed')
    return t('With no faults, none of the {who} get through.', { who });
  if (run.outcome === 'falling-behind') {
    return t('With no faults, {who} already pile up faster than they finish.', { who });
  }
  switch (goal.metric) {
    case 'errorRate':
      return t('With no faults, {actual} of {who} fail.', {
        actual: formatGoalPct(run.actual),
        who,
      });
    case 'p99':
      return t('With no faults, 99 in 100 {who} finish within {actual}.', {
        who,
        actual: formatGoalMs(run.actual),
      });
    case 'p95':
      return t('With no faults, 19 in 20 {who} finish within {actual}.', {
        who,
        actual: formatGoalMs(run.actual),
      });
    case 'lostWrites':
      return t('With no faults, {n} saved writes are lost.', { n: run.actual ?? 0 });
    case 'lostJobs':
      return t('With no faults, {n} accepted jobs fail.', { n: run.actual ?? 0 });
    case 'doubleCharges':
      return run.actual === 0
        ? t('With no faults, no payment is charged twice.')
        : run.actual === 1
          ? t('With no faults, {n} payment is charged more than once.', {
              n: run.actual ?? 0,
            })
          : t('With no faults, {n} payments are charged more than once.', {
              n: run.actual ?? 0,
            });
    case 'lostAckedWrites':
      return run.actual === 0
        ? t('With no faults, every write the client is told was saved reaches storage.')
        : run.actual === 1
          ? t(
              'With no faults, {n} write the client is told was saved never reaches storage.',
              { n: run.actual ?? 0 },
            )
          : t(
              'With no faults, {n} writes the client is told were saved never reach storage.',
              { n: run.actual ?? 0 },
            );
    case 'staleReads':
      return run.actual === 0
        ? t(
            'With no faults, every read shows the writes its client was told were saved.',
          )
        : run.actual === 1
          ? t(
              'With no faults, {n} read misses a write the same client was told was saved.',
              { n: run.actual ?? 0 },
            )
          : t(
              'With no faults, {n} reads miss a write the same client was told was saved.',
              { n: run.actual ?? 0 },
            );
    case 'nonLinearizable':
      return run.actual === 0
        ? t('With no faults, every read shows the latest confirmed write.')
        : run.actual === 1
          ? t(
              'With no faults, {n} read gets an older value than one already confirmed.',
              { n: run.actual ?? 0 },
            )
          : t(
              'With no faults, {n} reads get an older value than one already confirmed.',
              { n: run.actual ?? 0 },
            );
    case 'queueDepth':
      return '';
  }
}

/** What the search is doing, announced as it changes. */
export function phaseLine(phase: SearchPhase): string {
  switch (phase) {
    case 'baseline':
      return t('Measuring it with no faults');
    case 'remembered':
      return t('Trying the faults that broke it last time');
    case 'single':
      return t('Trying one fault at a time');
    case 'pair':
      return t('Trying two at once');
    case 'triple':
      return t('Trying three at once');
    case 'shrink':
      return t('Found a way in. Making it smaller');
  }
}

/** The near miss so far, or that there has not been one. */
export function closestLine(closest: Closest | null, goal: Goal, names: Names): string {
  if (closest === null || closest.score < 0.5) return t('Nothing has come close yet.');
  const sentence = scheduleSentence(closest.attacks, names).slice(0, -1);
  const what = `${sentence.charAt(0).toLowerCase()}${sentence.slice(1)}`;
  if (closest.outcome === 'falling-behind' || closest.pilingUp) {
    return t('Closest call: {what}. Requests started to pile up.', { what });
  }
  switch (goal.metric) {
    case 'errorRate':
      return t('Closest call: {what}. {actual} failed.', {
        what,
        actual: formatGoalPct(closest.actual),
      });
    case 'p99':
    case 'p95':
      return t('Closest call: {what}. The slowest took {actual}.', {
        what,
        actual: formatGoalMs(closest.actual),
      });
    default:
      return t('Closest call: {what}.', { what });
  }
}

/** How many of each size the search tried. */
export function triedLine(bySize: readonly [number, number, number]): string {
  const parts = [t('One fault: {n}.', { n: bySize[0] })];
  if (bySize[1] > 0) parts.push(t('Two at once: {n}.', { n: bySize[1] }));
  if (bySize[2] > 0) parts.push(t('Three at once: {n}.', { n: bySize[2] }));
  return parts.join(' ');
}

/** A list as a reader would say it: "A, B and C". */
function listed(items: readonly string[]): string {
  return items.length < 2
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')}${t(' and ')}${items[items.length - 1]}`;
}

/**
 * The single points of failure as findings, one line per traffic source:
 * "Every request from Client has to pass through API Server and Database."
 */
export function singlePointLines(
  points: readonly SinglePoint[],
  names: Names,
): string[] {
  const byClient = new Map<string, string[]>();
  for (const p of points) {
    const what = p.type === 'node' ? names.node(p.id) : names.edge(p.id);
    for (const c of p.clients) {
      const list = byClient.get(c);
      if (list) list.push(what);
      else byClient.set(c, [what]);
    }
  }
  // Parts first, cables after, so the sentence reads boxes then wires.
  return [...byClient].map(([c, parts]) => {
    const boxes = parts.filter((x) => !x.startsWith('the connection'));
    const cables = parts.filter((x) => x.startsWith('the connection'));
    return t('Every request from {c} has to pass through {n}.', {
      c: names.node(c),
      n: listed([...boxes, ...cables]),
    });
  });
}

/* ---------------- correctness evidence ---------------- */

/** A time on the replay's clock to the hundredth of a second: "10.64s". */
export function clock(ms: number): string {
  return `${(ms / 1000).toFixed(2)}s`;
}

/** How a write's kept copy was lost, after "lost": "when Database crashed". */
function lostHow(reason: FailureReason, at: string): string {
  switch (reason) {
    case 'crashed':
      return t('when {at} crashed', { at });
    case 'partitioned':
      return t('on a cut connection from {at}', { at });
    case 'packet-loss':
      return t('on a lossy link from {at}', { at });
    case 'timeout':
      return t('when {at} timed out saving it', { at });
    default:
      return t('when {at} failed to save it', { at });
  }
}

function times(n: number): string {
  return n === 2 ? 'twice' : `${n} times`;
}

/**
 * The earliest violation as evidence: which request, what happened to it
 * and when, on the replay's clock.
 */
export function evidenceSentence(v: Violation, names: Names): string {
  if (v.check === 'atMostOnce') {
    const at = v.chargedMs.map(clock);
    const told =
      v.outcome === 'ok'
        ? t('The client was told it went through.')
        : v.outcome === 'failed'
          ? t('The client was told it failed.')
          : t('The client never heard back.');
    const where = new Set(v.nodeIds);
    if (where.size > 1) {
      const each = v.nodeIds.map((id, i) =>
        t('at {id} at {n}', { id: names.node(id), n: at[i] }),
      );
      return t('Request {rid} was charged {length}, {each}. {told}', {
        rid: v.rid,
        length: times(v.chargedMs.length),
        each: listed(each),
        told,
      });
    }
    return t('Request {rid} was charged {length} at {nodeId}, at {at}. {told}', {
      rid: v.rid,
      length: times(v.chargedMs.length),
      nodeId: names.node(v.nodeId),
      at: listed(at),
      told,
    });
  }
  if (v.check === 'readYourWrites') {
    return t(
      'Request {rid} read a record at {nodeId} at {readMs}. The same client had been told at {savedMs} that request {wroteRid} saved a change to it, but the change only showed up in reads at {visibleMs}, so the read got the old value.',
      {
        rid: v.rid,
        nodeId: names.node(v.nodeId),
        readMs: clock(v.readMs),
        savedMs: clock(v.savedMs),
        wroteRid: v.wroteRid,
        visibleMs: clock(v.visibleMs),
      },
    );
  }
  if (v.check === 'linearizable') {
    const who = names.node(v.clientId);
    const read = `${who} read k${v.key} at ${clock(v.invokedMs)}`;
    if (v.missed === null)
      return t('{read} and got a value that was never written.', { read });
    // One client on both sides reads better as its own story: it was told
    // something, then read back something older.
    if (v.missed.clientId === v.clientId) {
      const told = v.missed.write
        ? t('was told its write to k{key} was saved', { key: v.key })
        : t('already got the newer k{key}', { key: v.key });
      return t(
        '{who} {told} at {answeredMs}, then read k{key} at {invokedMs} and got an older value.',
        {
          who,
          told,
          answeredMs: clock(v.missed.answeredMs),
          key: v.key,
          invokedMs: clock(v.invokedMs),
        },
      );
    }
    const how = v.missed.write ? 'confirmed' : 'returned';
    return t(
      '{read} and got an older value than one already {how} to {clientId} at {answeredMs}.',
      {
        read,
        how,
        clientId: names.node(v.missed.clientId),
        answeredMs: clock(v.missed.answeredMs),
      },
    );
  }
  if (v.copy === 'disk') {
    return t(
      'Request {rid} was saved by {nodeId} at {bufferedMs}, and the client was told so, but it was still in memory. It was lost when {lostAt} went down at {lostMs}, before it reached disk.',
      {
        rid: v.rid,
        nodeId: names.node(v.nodeId),
        bufferedMs: clock(v.bufferedMs),
        lostAt: names.node(v.lostAt),
        lostMs: clock(v.lostMs),
      },
    );
  }
  return t(
    'Request {rid} was held in {nodeId} at {bufferedMs}, and the client was told it was saved. It was lost {reason} at {lostMs}, before it reached storage.',
    {
      rid: v.rid,
      nodeId: names.node(v.nodeId),
      bufferedMs: clock(v.bufferedMs),
      reason: lostHow(v.reason, names.node(v.lostAt)),
      lostMs: clock(v.lostMs),
    },
  );
}

/** The line an event is drawn with: "Charged again" and "Lost" carry the meaning in words. */
export type TimelineTag = 'charged-again' | 'lost' | 'stale' | null;

export interface TimelineLine {
  t: number;
  text: string;
  tag: TimelineTag;
}

/** One line of a request's story. `v` is the violation it is followed for. */
function eventLine(e: TimelineEvent, names: Names, v?: Violation): TimelineLine {
  const n = names.node;
  const line = (text: string, tag: TimelineTag = null): TimelineLine => ({
    t: e.t,
    text,
    tag,
  });
  switch (e.type) {
    case 'invoke':
      return line(t('{node} sends it.', { node: n(e.node) }));
    case 'send':
      // Tries count from 0 in the log: try 0 is the first call.
      return line(
        e.attempt > 0
          ? t('{from} calls {to} again, try {n}.', {
              from: n(e.from),
              to: n(e.to),
              n: e.attempt + 1,
            })
          : t('{from} calls {to}.', { from: n(e.from), to: n(e.to) }),
      );
    case 'lost':
      return line(
        t("{from}'s call to {to} never arrives.", { from: n(e.from), to: n(e.to) }),
        'lost',
      );
    case 'reply-lost':
      return line(
        e.ok
          ? t('{node} answers, but the answer is lost on the way back to {to}.', {
              node: n(e.node),
              to: n(e.to),
            })
          : t(
              '{node} answers that it failed, but the answer is lost on the way back to {to}.',
              { node: n(e.node), to: n(e.to) },
            ),
        'lost',
      );
    case 'duplicate':
      return line(
        t("The connection delivers {from}'s call to {to} a second time.", {
          from: n(e.from),
          to: n(e.to),
        }),
      );
    case 'timeout':
      return line(
        t('{node} stops waiting for {to}. That try keeps running there.', {
          node: n(e.node),
          to: n(e.to),
        }),
      );
    case 'retry':
      return line(t('{node} will try {to} again.', { node: n(e.node), to: n(e.to) }));
    case 'apply':
      if (v?.check === 'readYourWrites' && e.node === v.nodeId && e.t >= v.readMs) {
        return line(
          t(
            "{node} answers the read from before request {wroteRid}'s write showed up.",
            { node: n(e.node), wroteRid: v.wroteRid },
          ),
          'stale',
        );
      }
      if (v?.check === 'linearizable' && e.node === v.nodeId && e.t >= v.readMs) {
        return line(
          t('{node} answers with the older value.', { node: n(e.node) }),
          'stale',
        );
      }
      if (!e.charge) return line(t('{node} does its part.', { node: n(e.node) }));
      return e.repeat
        ? line(
            t('{node} charges the card again.', { node: n(e.node) }),
            'charged-again',
          )
        : line(t('{node} charges the card.', { node: n(e.node) }));
    case 'dedupe':
      return line(
        e.inFlight
          ? t('{node} refuses it: the same request is still being worked on.', {
              node: n(e.node),
            })
          : t(
              '{node} has done this request already, so it answers with the first result.',
              { node: n(e.node) },
            ),
      );
    case 'buffered':
      return line(
        e.disk
          ? t('{node} saves it and says so, but has not written it to disk yet.', {
              node: n(e.node),
            })
          : t('{node} says it is saved, but only holds it in memory.', {
              node: n(e.node),
            }),
      );
    case 'landed':
      return line(
        e.disk
          ? t('{node} writes it to disk.', { node: n(e.node) })
          : t("{node}'s copy reaches storage.", { node: n(e.node) }),
      );
    case 'dropped':
      return line(
        e.disk
          ? t('{node} goes down before writing it to disk, so it is lost.', {
              node: n(e.node),
            })
          : t("{node}'s copy is lost {reason}.", {
              node: n(e.node),
              reason: lostHow(e.reason, n(e.at)),
            }),
        'lost',
      );
    case 'answer':
      if (e.heard === 'client') {
        return line(
          e.ok ? t('The client hears it worked.') : t('The client hears it failed.'),
        );
      }
      if (e.heard === 'nobody') {
        return line(
          e.ok
            ? t('{node} finishes, but nobody is waiting for the answer.', {
                node: n(e.node),
              })
            : t('{node} fails, but nobody is waiting for the answer.', {
                node: n(e.node),
              }),
        );
      }
      return line(
        e.ok
          ? `${n(e.node)} answers.`
          : t('{node} answers that it failed.', { node: n(e.node) }),
      );
  }
}

/** A request's story in lines, in the order it happened. */
export function timelineWords(
  tl: RequestTimeline,
  names: Names,
  v?: Violation,
): TimelineLine[] {
  // A try whose answer was lost has already finished, so when its caller
  // gives up on it, it is not still running anywhere.
  const answered = new Set<string>();
  return tl.events.map((e) => {
    if (e.type === 'reply-lost') answered.add(`${e.to}|${e.node}|${e.attempt}`);
    if (e.type === 'timeout' && answered.has(`${e.node}|${e.to}|${e.attempt}`)) {
      return {
        t: e.t,
        text: t('{node} stops waiting for {to}, never having heard back.', {
          node: names.node(e.node),
          to: names.node(e.to),
        }),
        tag: null,
      };
    }
    return eventLine(e, names, v);
  });
}

/**
 * For a correctness goal that held: that every schedule was checked, how
 * many things that is on the run with no faults, and what was not checked.
 */
export function checkedLine(goal: Goal, checked: number): string {
  const n = formatCount(checked);
  switch (goal.metric) {
    case 'doubleCharges':
      return `Every fault schedule was checked; with no faults that is ${n} ${checked === 1 ? 'payment' : 'payments'}. Not checked: a payment the client was told failed that was charged anyway.`;
    case 'lostAckedWrites':
      return `Every fault schedule was checked; with no faults that is ${n} ${checked === 1 ? 'write' : 'writes'} the client was told ${checked === 1 ? 'was' : 'were'} saved.`;
    case 'staleReads':
    case 'nonLinearizable':
      return `Every fault schedule was checked; with no faults that is ${n} ${checked === 1 ? 'read' : 'reads'} from stores whose reads trail their writes.`;
    default:
      return '';
  }
}

/** The log keeps so many requests; past them a run is only partly checked. */
export const TRUNCATED_LINE =
  'Not every request was checked: this design sends more than the 1,048,576 requests one check can follow, and the ones after that were left out.';

/**
 * For a held double-charge goal where nothing on the way to a charge
 * retries: why it held, so it is not read as the work of idempotency.
 */
export function nothingRetriesLine(charged: readonly string[], names: Names): string {
  const parts = listed(charged.map(names.node));
  return t(
    'Nothing on the way to {parts} sends a call again, and no connection was tried delivering a call twice, so nothing tried could charge twice. Turn on retries before it, or let the search deliver requests twice, to test it.',
    { parts },
  );
}

/**
 * Why a goal picked earlier is no longer offered, by its template id: the
 * part it was about has gone from the design.
 */
export function goneLine(id: string): string {
  switch (id.split(':')[0]) {
    case 'saved':
      return t(
        'Nothing in the design says a write is saved before it is any more, so no saved write can be lost this way.',
      );
    case 'jobs':
      return t(
        'Nothing in the design holds jobs for workers any more, so no job can be lost this way.',
      );
    case 'fresh':
      return t(
        'No store in the design serves reads that trail its writes any more, so no read can miss a write this way.',
      );
    case 'latest':
      return t(
        'No store in the design serves reads that trail its writes any more, so no read can get an older value this way.',
      );
    case 'once':
      return t('No part of the design can charge money any more.');
    default:
      return t('That traffic source is gone.');
  }
}
