export const CANVAS: Readonly<Record<string, string>> = {
  Crashes: 'Quedas',
  'Losing one instance': 'Perder uma instância',
  Slowdowns: 'Lentidões',
  'Cut connections': 'Conexões cortadas',
  'Stalls (a process pauses)': 'Travamentos (um processo pausa)',
  'Answers lost on the way back': 'Respostas perdidas na volta',
  'Keep {who} up': 'Manter {who} de pé',
  'Keep everyone up': 'Manter todos de pé',
  'Keep {who} fast': 'Manter {who} rápido',
  'Stay fast': 'Continuar rápido',
  'No lost writes': 'Nenhuma escrita perdida',
  'No lost jobs': 'Nenhum job perdido',
  'Every payment charged at most once': 'Cada pagamento cobrado no máximo uma vez',
  'No saved write is lost': 'Nenhuma escrita salva se perde',
  'Read your own writes': 'Ler as próprias escritas',
  'Everyone reads the latest write': 'Todos leem a última escrita',
  'Fewer than': 'Menos de',
  '% of {their}requests fail.': '% das requisições {their}falham.',
  'At most': 'No máximo',
  'saved writes are lost.': 'escritas salvas se perdem.',
  'payments are charged more than once.': 'pagamentos são cobrados mais de uma vez.',
  'writes the client was told were saved are lost.':
    'escritas que o cliente ouviu que foram salvas se perdem.',
  'reads miss a write the same client was told was saved.':
    'leituras não veem uma escrita que o mesmo cliente ouviu que foi salva.',
  'reads get an older value than one already confirmed.':
    'leituras trazem um valor mais antigo que um já confirmado.',
  'accepted jobs fail.': 'jobs aceitos falham.',
  'Still breaks.': 'Ainda quebra.',
  'Broke it.': 'Quebrou.',
  'Held.': 'Aguentou.',
  'Already broken.': 'Já estava quebrado.',
  'Stopped.': 'Parado.',
  'Already broken with no faults. {worst}': 'Já quebra sem nenhuma falha. {worst}',
  'Show the panel': 'Mostrar o painel',
  'Fold the panel': 'Recolher o painel',
  'You changed the design after this ran. A replay plays it as it was.':
    'Você mudou o desenho depois desta execução. O replay a toca como era.',
  'Broke at:': 'Quebrou em:',
  'Change the design, then run it again. Those faults are tried first.':
    'Mude o desenho e rode de novo. Essas falhas são testadas primeiro.',
  'Show the verdict': 'Mostrar o veredito',
  'Replay done': 'Replay concluído',
  'Replay {at} of {endMs}': 'Replay {at} de {endMs}',
  'Stop replay': 'Parar replay',
  Replay: 'Replay',
  ' The first fault lands at {firstMs}, in {until}s.':
    ' A primeira falha acontece em {firstMs}, daqui a {until}s.',
  'Pick what has to hold. Breakscale throws faults at your design until it fails, or until it runs out of tries.':
    'Escolha o que precisa se manter. O Breakscale joga falhas no seu desenho até ele falhar, ou até acabarem as tentativas.',
  'Pick another goal.': 'Escolha outra meta.',
  'What has to hold': 'O que precisa se manter',
  'Pick the part that charges the card to measure it.':
    'Escolha o componente que cobra o cartão para medir isso.',
  '{worst} That is the worst of three runs of traffic.':
    '{worst} Este é o pior de três execuções de tráfego.',
  'Measuring it with no faults…': 'Medindo sem nenhuma falha…',
  'Single points of failure': 'Pontos únicos de falha',
  'Each of these is a single point of failure. This goal is about the data, not about staying up, so the search crashes and cuts them like any other part.':
    'Cada um destes é um ponto único de falha. Esta meta é sobre os dados, não sobre continuar de pé, então a busca os derruba e corta como qualquer outro componente.',
  'Each of these is a single point of failure: lose one and that traffic has nowhere to go, which breaks any goal. So the search only slows them and takes down single machines.':
    'Cada um destes é um ponto único de falha: perca um e o tráfego não tem para onde ir, o que quebra qualquer meta. Por isso a busca só os deixa lentos e derruba máquinas isoladas.',
  'Crash and cut them too': 'Derrubar e cortar também',
  'What can go wrong': 'O que pode dar errado',
  'Kinds of fault': 'Tipos de falha',
  'Up to': 'Até',
  'faults at once': 'falhas ao mesmo tempo',
  'Leave these alone:': 'Não mexer nestes:',
  'Try to break it': 'Tentar quebrar',
  'Stopped after': 'Parou depois de',
  of: 'de',
  '. Nothing broke it yet.': '. Nada quebrou ainda.',
  Starting: 'Começando',
  '{tried} of {budget} tried': '{tried} de {budget} testadas',
  tried: 'testadas',
  ', then': ', depois',
  'smaller versions': 'versões menores',
  'Now:': 'Agora:',
  'The break from last time holds now. Looking for another way in.':
    'A quebra da última vez agora aguenta. Procurando outro jeito.',
  '{holds} breaks from before hold now. Looking for another way in.':
    '{holds} quebras de antes agora aguentam. Procurando outro jeito.',
  '{target} is gone, so that one no longer applies.':
    '{target} não existe mais, então essa não se aplica.',
  'Keep going': 'Continuar',
  'Change the goal': 'Mudar a meta',
  Stop: 'Parar',
  'It is already broken with no faults.': 'Já está quebrado sem nenhuma falha.',
  'Held across': 'Aguentou',
  fault: 'falha',
  'Each landed between 10s and 15s, and the goal was measured from 5s to 35s on three runs of traffic.':
    'Cada uma aconteceu entre 10s e 15s, e a meta foi medida de 5s a 35s em três execuções de tráfego.',
  'You fixed': 'Você consertou',
  '{target} is gone, so that break no longer applies.':
    '{target} não existe mais, então essa quebra não se aplica.',
  'Try harder': 'Tentar com mais força',
  'The same faults as last time.': 'As mesmas falhas da última vez.',
  'Found on try {foundAt}, then made smaller in {shrinkTried} more.':
    'Encontrada na tentativa {foundAt} e depois reduzida em mais {shrinkTried}.',
  'Found on try {foundAt}.': 'Encontrada na tentativa {foundAt}.',
  'It broke on this run of traffic and on another one too.':
    'Quebrou nesta execução de tráfego e em outra também.',
  'Watch the replay': 'Ver o replay',
  'Replay link': 'Link do replay',
  'Try to fix it': 'Tentar consertar',
  'Charged again': 'Cobrado de novo',
  Stale: 'Desatualizado',
  'Pick another goal': 'Escolher outra meta',
  'Run again': 'Rodar de novo',
  'A payment charged twice breaks the':
    'Um pagamento cobrado duas vezes quebra a regra de',
  'at most once': 'no máximo uma vez',
  'rule. It happens when a call that already charged looks failed to its caller, after a':
    '. Acontece quando uma chamada que já cobrou parece ter falhado para quem chamou, depois de um',
  timeout: 'timeout',
  'or an error further on, and the': 'ou um erro mais adiante, e o',
  retry: 'retry',
  'charges again, or when the network delivers the same call twice. An':
    'cobra de novo, ou quando a rede entrega a mesma chamada duas vezes. Uma',
  'on the part that charges is the usual fix.':
    'no componente que cobra é a solução usual.',
  'Counts every': 'Conta toda',
  'acknowledged write': 'escrita confirmada',
  'that never reaches storage, a': 'que nunca chega ao armazenamento, uma',
  'lost write': 'escrita perdida',
  '. A write still on its way when the run ends is not counted.':
    '. Uma escrita ainda a caminho quando a execução termina não conta.',
  Checks: 'Verifica',
  'read your writes': 'ler as próprias escritas',
  ': once a client is told a write was saved, its next read of that record should show it. A':
    ': depois que um cliente ouve que a escrita foi salva, a próxima leitura daquele registro deve mostrá-la. Uma',
  'replica that is behind': 'réplica atrasada',
  'serves a': 'entrega uma',
  'stale read': 'leitura desatualizada',
  'instead.': 'no lugar.',
  linearizability: 'linearizabilidade',
  ': once a write is confirmed to anyone, every read that starts after it should show it or something newer. A':
    ': depois que uma escrita é confirmada a qualquer um, toda leitura que começa depois deve mostrá-la ou algo mais novo. Uma',
  'Counted at': 'Contado em',
  ", where each finished call charges money. Change it in the part's settings.":
    ', onde cada chamada concluída cobra dinheiro. Mude nas configurações do componente.',
  'Which part charges the card?': 'Qual componente cobra o cartão?',
  'Pick one': 'Escolha um',
  Hide: 'Ocultar',
  Follow: 'Seguir',
  request: 'requisição',
  Down: 'Fora',
  'Network split. Calls fail at the caller.':
    'Partição de rede. As chamadas falham em quem chama.',
  'The caller is holding calls back for now.':
    'Quem chama está segurando as chamadas por enquanto.',
  '+{retryRate} tried again': '+{retryRate} repetidas',
  scales: 'escala',
  'Delete connection': 'Excluir conexão',
  Interface: 'Interface',
  Handwritten: 'Manuscrita',
  Serif: 'Serifada',
  Monospace: 'Monoespaçada',
  'Tap to read': 'Toque para ler',
  'Section shade {n}': 'Tom da seção {n}',
  '{queued} of {limit} waiting in line': '{queued} de {limit} esperando na fila',
  'primary plus {n} read replicas': 'primary mais {n} réplicas de leitura',
  ', turning calls away': ', recusando chamadas',
  'fault {breakMark} of the break': 'falha {breakMark} da quebra',
  'being tested for a break': 'sendo testado para quebrar',
  'Connected {from} to {to}.': '{from} conectado a {to}.',
  Here: 'Aqui',
  'Component name': 'Nome do componente',
  'Section label': 'Rótulo da seção',
  Time: 'Tempo',
  'Connect {label} to {label2}. Arrows pick, Enter connects, Esc cancels.':
    'Conectar {label} a {label2}. Setas escolhem, Enter conecta, Esc cancela.',
  '{label} already connects to everything. Esc to close.':
    '{label} já está conectado a tudo. Esc para fechar.',
  'Tap a component to connect': 'Toque num componente para conectar',
  'Click a component to connect · Esc to cancel':
    'Clique num componente para conectar · Esc cancela',
  'Tap the canvas to place a note': 'Toque no canvas para pôr uma nota',
  'Click the canvas to place a note · Esc to cancel':
    'Clique no canvas para pôr uma nota · Esc cancela',
  'Drag to draw a section': 'Arraste para desenhar uma seção',
  'Drag to draw a section · Esc to cancel':
    'Arraste para desenhar uma seção · Esc cancela',
  'Drag to move': 'Arraste para mover',
  'Delete to remove': 'Delete para remover',
  'Double-click to rename': 'Duplo clique para renomear',
  'Scroll to pan': 'Role para mover a tela',
  'Ctrl+scroll to zoom': 'Ctrl+rolagem para zoom',
  'Shift+drag to select': 'Shift+arrastar para selecionar',
  'Text size': 'Tamanho do texto',
  'Size {size}': 'Tamanho {size}',
  Bold: 'Negrito',
  Italic: 'Itálico',
  Underline: 'Sublinhado',
  Typeface: 'Fonte',
  'Text colour': 'Cor do texto',
  'Colour {n}': 'Cor {n}',
  'Default colour': 'Cor padrão',
  'Follow the text colour': 'Seguir a cor do texto',
  'Zoom to 70% for every number': 'Zoom em 70% para ver todos os números',
  'Zoom out': 'Diminuir zoom',
  'Zoom out ({n})': 'Diminuir zoom ({n})',
  'Zoom {n} percent. Fit the diagram on screen':
    'Zoom {n} por cento. Enquadrar o diagrama na tela',
  'Fit the diagram on screen (Shift+1)': 'Enquadrar o diagrama na tela (Shift+1)',
  'Zoom in': 'Aumentar zoom',
  'Zoom in ({n})': 'Aumentar zoom ({n})',
  'Fit the diagram on screen': 'Enquadrar o diagrama na tela',
  'Estimated cost': 'Custo estimado',
  'Monthly cost': 'Custo mensal',
  '/mo': '/mês',
  'Pick an instance size for a component in the inspector and its cost will appear here.':
    'Escolha um tamanho de instância no inspector e o custo aparece aqui.',
  'Not counted, no size chosen:': 'Fora da conta, sem tamanho escolhido:',
  'Name this design': 'Dê um nome a este desenho',
  'Design name': 'Nome do desenho',
  Save: 'Salvar',
  'Add something to the canvas first.': 'Adicione algo ao canvas antes.',
  'Nothing saved yet. Name what is on the canvas and press Save, and it will wait here for you.':
    'Nada salvo ainda. Dê um nome ao que está no canvas, aperte Salvar, e ele espera aqui por você.',
  'Rename {name}': 'Renomear {name}',
  component: 'componente',
  Rename: 'Renomear',
  'Saved in this browser only, on this computer. Nothing is uploaded. Clearing your browser data will remove them.':
    'Salvo só neste navegador, neste computador. Nada é enviado. Limpar os dados do navegador apaga tudo.',
  'used. To keep a design somewhere safer, or open it elsewhere, save it to a file from Settings.':
    'usados. Para guardar um desenho com mais segurança, ou abrir em outro lugar, salve em arquivo pelas Configurações.',
  'Before it answers': 'Antes de responder',
  'Writes reach disk': 'Escritas chegam ao disco',
  'It answers before the write is on disk, and writes it there {v}. A crash or restart loses every write still waiting.':
    'Responde antes de a escrita estar no disco, e grava {v}. Uma queda ou reinício perde toda escrita ainda esperando.',
  'It writes each change to disk before it answers, so a crash loses nothing it said was saved.':
    'Grava cada mudança no disco antes de responder, então uma queda não perde nada que ele disse ter salvo.',
  'More on the left': 'Mais à esquerda',
  'More on the right': 'Mais à direita',
  'Show more of the diagram on the left': 'Mostrar mais do diagrama à esquerda',
  'Show more of the diagram on the right': 'Mostrar mais do diagrama à direita',
  'Nothing here yet': 'Nada aqui ainda',
  'Drag a client, a service and a database in from the left.':
    'Arraste um cliente, um serviço e um banco de dados da esquerda.',
  'Open Build to add a client, a service and a database.':
    'Abra Construir para adicionar um cliente, um serviço e um banco de dados.',
  'Start with one service': 'Comece com um serviço',
  'Try a challenge': 'Tente um desafio',
  'Every term this app puts on screen, and why it matters.':
    'Todos os termos que este app mostra, e por que importam.',
  'Search terms': 'Buscar termos',
  'Search glossary terms': 'Buscar no glossário',
  'No term matches “': 'Nenhum termo corresponde a “',
  'Try a shorter word, or clear the search to browse them all.':
    'Tente uma palavra mais curta, ou limpe a busca para ver todos.',
  'What it is': 'O que é',
  'Real example': 'Exemplo real',
  'When to use it': 'Quando usar',
  'See it break': 'Veja quebrar',
  'See also': 'Veja também',
  'More about {about}': 'Mais sobre {about}',
  pinned: 'fixado',
  'Waiting for traffic': 'Esperando tráfego',
  now: 'agora',
  'Latency over the last 60 seconds': 'Latência nos últimos 60 segundos',
  Latency: 'Latência',
  'Latency chart. Arrow keys read each sample.':
    'Gráfico de latência. Setas leem cada amostra.',
  'Throughput over the last 60 seconds': 'Throughput nos últimos 60 segundos',
  Throughput: 'Throughput',
  'succeeded /s': 'com sucesso /s',
  'Throughput chart. Arrow keys read each sample.':
    'Gráfico de throughput. Setas leem cada amostra.',
  '{t}: offered {offered} a second, succeeded {goodput} a second, lost {lostValue}':
    '{t}: oferecidas {offered} por segundo, com sucesso {goodput} por segundo, perdidas {lostValue}',
  'went round in a loop': 'deram volta em um loop',
  'Failures over the last 60 seconds': 'Falhas nos últimos 60 segundos',
  Failures: 'Falhas',
  'Failures chart. Arrow keys read each second.':
    'Gráfico de falhas. Setas leem cada segundo.',
  'Nothing was failing {t}.': 'Nada estava falhando {t}.',
  'Recovered. Nothing is failing now.': 'Recuperado. Nada está falhando agora.',
  'Nothing has failed in the last 60 seconds.': 'Nada falhou nos últimos 60 segundos.',
  'Nothing was failing {t}': 'Nada estava falhando {t}',
  'Each traffic source over the last 60 seconds':
    'Cada fonte de tráfego nos últimos 60 segundos',
  'By traffic source': 'Por fonte de tráfego',
  Show: 'Mostrar',
  'Traffic source chart. Arrow keys read each sample.':
    'Gráfico de fontes de tráfego. Setas leem cada amostra.',
  'Press play to start the clock.': 'Aperte Rodar para iniciar o relógio.',
  'No traffic yet.': 'Sem tráfego ainda.',
  ', better': ', melhor',
  ', worse': ', pior',
  'Keep these numbers, change something, then compare.':
    'Guarde estes números, mude algo e compare.',
  'Pinned run against now': 'Execução fixada contra agora',
  'Pin again': 'Fixar de novo',
  Running: 'Rodando',
  'Slowed {n}': 'Lento {n}',
  'Cut off': 'Isolado',
  Restarting: 'Reiniciando',
  Paused: 'Pausado',
  'Faults for {label}': 'Falhas de {label}',
  'Tap a part to crash, slow or fix it.':
    'Toque num componente para derrubar, deixar lento ou consertar.',
  'Click a part or Tab to one. X crashes it, W slows it, R fixes it.':
    'Clique num componente ou use Tab. X derruba, W deixa lento, R conserta.',
  'This design': 'Este desenho',
  'They get your boxes and settings, and it runs fresh from the start.':
    'A pessoa recebe suas caixas e configurações, e a execução começa do zero.',
  'Link to this design': 'Link deste desenho',
  'This exact run': 'Esta execução exata',
  'They watch this run from the start, with each fault at the moment it happened.':
    'A pessoa vê esta execução desde o início, com cada falha no momento em que aconteceu.',
  'Link to this exact run': 'Link desta execução exata',
  'Your design for {name}': 'Seu desenho para {name}',
  'They see this challenge with your design on it, and the check runs again on their machine.':
    'A pessoa vê este desafio com o seu desenho, e a verificação roda de novo na máquina dela.',
  'Hand-in link': 'Link de entrega',
  'Link ready. Copy it from the field.': 'Link pronto. Copie do campo.',
  'Link copied': 'Link copiado',
  'Hand in': 'Entregar',
  'If you changed the design partway through, the replay uses it as it is now.':
    'Se você mudou o desenho no meio, o replay usa como ele está agora.',
  'Making link…': 'Gerando link…',
  'Try again': 'Tentar de novo',
  Copied: 'Copiado',
  'Copy link': 'Copiar link',
  'Encrypted in your browser before it is stored. The store cannot read it.':
    'Criptografado no seu navegador antes de ser armazenado. O servidor não consegue ler.',
  'The design travels inside the link itself.':
    'O desenho viaja dentro do próprio link.',
  'Back to the top': 'Voltar ao topo',
  'More below': 'Mais abaixo',
  '. Press Enter for the full explanation.':
    '. Aperte Enter para a explicação completa.',
  'Request trace': 'Trace da requisição',
  'One request': 'Uma requisição',
  'Waiting for a request to finish. Press play, or raise the load.':
    'Esperando uma requisição terminar. Aperte Rodar, ou aumente a carga.',
  'Most of this request was spent waiting, not working.':
    'A maior parte desta requisição foi espera, não trabalho.',
  'Almost all of this was real work. Nothing was queueing.':
    'Quase tudo foi trabalho real. Nada estava na fila.',
  'Waiting and working are close, so nothing is backed up yet.':
    'Espera e trabalho estão próximos, então nada está acumulado ainda.',
  ms: 'ms',
  'This one did not finish:': 'Esta não terminou:',
  '. The hops below are how far it got.': '. Os saltos abaixo são até onde chegou.',
  waiting: 'esperando',
  working: 'trabalhando',
  'Got through': 'Passou',
  Failed: 'Falhou',
  'Tried again': 'Repetida',
  'Lost on the wire': 'Perdida no caminho',
  'Turned away at the door': 'Recusada na porta',
  'No answer yet': 'Sem resposta ainda',
  'Hide key': 'Ocultar legenda',
  Key: 'Legenda',
  'Each bar shows how calls on that connection ended.':
    'Cada barra mostra como terminaram as chamadas naquela conexão.',
  'Busier connections carry more dots. Zoom in for the exact rate.':
    'Conexões mais movimentadas têm mais pontos. Aproxime para ver a taxa exata.',
  On: 'Em',
  Size: 'Tamanho',
  'Choose a size': 'Escolha um tamanho',
  ' · {vcpu} vCPU': ' · {vcpu} vCPU',
  'These sizes are for their published specs and prices. This kind is not limited by an instance size, so picking one changes nothing in the simulation.':
    'Estes tamanhos servem pelas especificações e preços publicados. Este tipo não é limitado pelo tamanho da instância, então escolher um não muda nada na simulação.',
  'Specs and prices published by': 'Especificações e preços publicados por',
  Source: 'Fonte',
  ', read {pricedOn}': ', lidos em {pricedOn}',
  'slow {target} {factor}x': 'deixar {target} {factor}x mais lento',
  'make {target} fail {rate} of requests':
    'fazer {target} falhar {rate} das requisições',
  'make {target} deliver {rate} of requests twice':
    'fazer {target} entregar {rate} das requisições duas vezes',
  'make {target} lose its answers': 'fazer {target} perder as respostas',
  'Between {from} and {to}': 'Entre {from} e {to}',
  'A backlog that keeps growing fails everything in the end, so this counts as broken whatever the goal.':
    'Um acúmulo que não para de crescer acaba fazendo tudo falhar, então isto conta como quebrado seja qual for a meta.',
  'The goal was {max} or less.': 'A meta era {max} ou menos.',
  'The goal was none.': 'A meta era nenhum.',
  'The goal was {max} or fewer.': 'A meta era {max} ou menos.',
  '{WINDOW_PHRASE}, none of the {who} got through.':
    '{WINDOW_PHRASE}, nenhuma das {who} passou.',
  '{WINDOW_PHRASE}, {who} piled up faster than they finished: {answered} got an answer and the rest were still waiting.':
    '{WINDOW_PHRASE}, {who} se acumularam mais rápido do que terminavam: {answered} tiveram resposta e o resto ainda esperava.',
  '{WINDOW_PHRASE}, none of the {who} got an answer.':
    '{WINDOW_PHRASE}, nenhuma das {who} teve resposta.',
  '{WINDOW_PHRASE}, {actual} of {who} failed.':
    '{WINDOW_PHRASE}, {actual} das {who} falharam.',
  '{WINDOW_PHRASE}, the slowest 1 in 100 {who} took {actual} or longer.':
    '{WINDOW_PHRASE}, a mais lenta em cada 100 {who} levou {actual} ou mais.',
  '{WINDOW_PHRASE}, the slowest 1 in 20 {who} took {actual} or longer.':
    '{WINDOW_PHRASE}, a mais lenta em cada 20 {who} levou {actual} ou mais.',
  'With no faults, none of the {who} get through.':
    'Sem nenhuma falha, nenhuma das {who} passa.',
  'With no faults, {who} already pile up faster than they finish.':
    'Sem nenhuma falha, {who} já se acumulam mais rápido do que terminam.',
  'With no faults, {actual} of {who} fail.':
    'Sem nenhuma falha, {actual} das {who} falham.',
  'With no faults, 99 in 100 {who} finish within {actual}.':
    'Sem nenhuma falha, 99 em cada 100 {who} terminam em até {actual}.',
  'With no faults, 19 in 20 {who} finish within {actual}.':
    'Sem nenhuma falha, 19 em cada 20 {who} terminam em até {actual}.',
  'With no faults, {n} saved writes are lost.':
    'Sem nenhuma falha, {n} escritas salvas se perdem.',
  'With no faults, {n} accepted jobs fail.':
    'Sem nenhuma falha, {n} jobs aceitos falham.',
  'With no faults, no payment is charged twice.':
    'Sem nenhuma falha, nenhum pagamento é cobrado duas vezes.',
  'With no faults, every write the client is told was saved reaches storage.':
    'Sem nenhuma falha, toda escrita que o cliente ouve que foi salva chega ao armazenamento.',
  'With no faults, every read shows the writes its client was told were saved.':
    'Sem nenhuma falha, toda leitura mostra as escritas que o cliente ouviu que foram salvas.',
  'With no faults, every read shows the latest confirmed write.':
    'Sem nenhuma falha, toda leitura mostra a última escrita confirmada.',
  'Measuring it with no faults': 'Medindo sem nenhuma falha',
  'Trying the faults that broke it last time':
    'Testando as falhas que quebraram da última vez',
  'Trying one fault at a time': 'Testando uma falha por vez',
  'Trying two at once': 'Testando duas de uma vez',
  'Trying three at once': 'Testando três de uma vez',
  'Found a way in. Making it smaller': 'Achamos um jeito. Reduzindo',
  'Nothing has come close yet.': 'Nada chegou perto ainda.',
  'Closest call: {what}. Requests started to pile up.':
    'Chegou mais perto: {what}. As requisições começaram a se acumular.',
  'Closest call: {what}. {actual} failed.':
    'Chegou mais perto: {what}. {actual} falharam.',
  'Closest call: {what}. The slowest took {actual}.':
    'Chegou mais perto: {what}. A mais lenta levou {actual}.',
  'Closest call: {what}.': 'Chegou mais perto: {what}.',
  'One fault: {n}.': 'Uma falha: {n}.',
  'Two at once: {n}.': 'Duas de uma vez: {n}.',
  'Three at once: {n}.': 'Três de uma vez: {n}.',
  'Every request from {c} has to pass through {n}.':
    'Toda requisição de {c} precisa passar por {n}.',
  'when {at} crashed': 'quando {at} caiu',
  'on a cut connection from {at}': 'numa conexão cortada a partir de {at}',
  'on a lossy link from {at}': 'num link com perda a partir de {at}',
  'when {at} timed out saving it': 'quando {at} deu timeout ao salvar',
  'when {at} failed to save it': 'quando {at} não conseguiu salvar',
  'The client was told it went through.': 'O cliente ouviu que deu certo.',
  'The client was told it failed.': 'O cliente ouviu que falhou.',
  'The client never heard back.': 'O cliente nunca teve resposta.',
  'at {id} at {n}': 'em {id} em {n}',
  'Request {rid} was charged {length}, {each}. {told}':
    'A requisição {rid} foi cobrada {length}, {each}. {told}',
  'Request {rid} was charged {length} at {nodeId}, at {at}. {told}':
    'A requisição {rid} foi cobrada {length} em {nodeId}, em {at}. {told}',
  'Request {rid} read a record at {nodeId} at {readMs}. The same client had been told at {savedMs} that request {wroteRid} saved a change to it, but the change only showed up in reads at {visibleMs}, so the read got the old value.':
    'A requisição {rid} leu um registro em {nodeId} em {readMs}. O mesmo cliente tinha ouvido em {savedMs} que a requisição {wroteRid} salvou uma mudança nele, mas a mudança só apareceu nas leituras em {visibleMs}, então a leitura trouxe o valor antigo.',
  '{read} and got a value that was never written.':
    '{read} e recebeu um valor que nunca foi escrito.',
  'was told its write to k{key} was saved': 'ouviu que a escrita na k{key} foi salva',
  'already got the newer k{key}': 'já tinha recebido o k{key} mais novo',
  '{who} {told} at {answeredMs}, then read k{key} at {invokedMs} and got an older value.':
    '{who} {told} em {answeredMs}, depois leu k{key} em {invokedMs} e recebeu um valor mais antigo.',
  '{read} and got an older value than one already {how} to {clientId} at {answeredMs}.':
    '{read} e recebeu um valor mais antigo que um já {how} a {clientId} em {answeredMs}.',
  'Request {rid} was saved by {nodeId} at {bufferedMs}, and the client was told so, but it was still in memory. It was lost when {lostAt} went down at {lostMs}, before it reached disk.':
    'A requisição {rid} foi salva por {nodeId} em {bufferedMs}, e o cliente foi avisado, mas ela ainda estava na memória. Perdeu-se quando {lostAt} caiu em {lostMs}, antes de chegar ao disco.',
  'Request {rid} was held in {nodeId} at {bufferedMs}, and the client was told it was saved. It was lost {reason} at {lostMs}, before it reached storage.':
    'A requisição {rid} ficou em {nodeId} em {bufferedMs}, e o cliente ouviu que estava salva. Perdeu-se {reason} em {lostMs}, antes de chegar ao armazenamento.',
  '{node} sends it.': '{node} envia.',
  '{from} calls {to} again, try {n}.': '{from} chama {to} de novo, tentativa {n}.',
  '{from} calls {to}.': '{from} chama {to}.',
  "{from}'s call to {to} never arrives.": 'A chamada de {from} para {to} nunca chega.',
  '{node} answers, but the answer is lost on the way back to {to}.':
    '{node} responde, mas a resposta se perde na volta para {to}.',
  '{node} answers that it failed, but the answer is lost on the way back to {to}.':
    '{node} responde que falhou, mas a resposta se perde na volta para {to}.',
  "The connection delivers {from}'s call to {to} a second time.":
    'A conexão entrega a chamada de {from} para {to} uma segunda vez.',
  '{node} stops waiting for {to}. That try keeps running there.':
    '{node} para de esperar {to}. Aquela tentativa continua rodando lá.',
  '{node} will try {to} again.': '{node} vai tentar {to} de novo.',
  "{node} answers the read from before request {wroteRid}'s write showed up.":
    '{node} responde a leitura de antes de a escrita da requisição {wroteRid} aparecer.',
  '{node} answers with the older value.': '{node} responde com o valor antigo.',
  '{node} does its part.': '{node} faz a sua parte.',
  '{node} charges the card again.': '{node} cobra o cartão de novo.',
  '{node} charges the card.': '{node} cobra o cartão.',
  '{node} refuses it: the same request is still being worked on.':
    '{node} recusa: a mesma requisição ainda está sendo processada.',
  '{node} has done this request already, so it answers with the first result.':
    '{node} já fez esta requisição, então responde com o primeiro resultado.',
  '{node} saves it and says so, but has not written it to disk yet.':
    '{node} salva e confirma, mas ainda não gravou em disco.',
  '{node} says it is saved, but only holds it in memory.':
    '{node} diz que está salvo, mas só guarda na memória.',
  '{node} writes it to disk.': '{node} grava em disco.',
  "{node}'s copy reaches storage.": 'A cópia de {node} chega ao armazenamento.',
  '{node} goes down before writing it to disk, so it is lost.':
    '{node} cai antes de gravar em disco, então se perde.',
  "{node}'s copy is lost {reason}.": 'A cópia de {node} se perde {reason}.',
  'The client hears it worked.': 'O cliente ouve que funcionou.',
  'The client hears it failed.': 'O cliente ouve que falhou.',
  '{node} finishes, but nobody is waiting for the answer.':
    '{node} termina, mas ninguém está esperando a resposta.',
  '{node} fails, but nobody is waiting for the answer.':
    '{node} falha, mas ninguém está esperando a resposta.',
  '{node} answers that it failed.': '{node} responde que falhou.',
  '{node} stops waiting for {to}, never having heard back.':
    '{node} para de esperar {to}, sem nunca ter tido resposta.',
  'Not every request was checked: this design sends more than the 1,048,576 requests one check can follow, and the ones after that were left out.':
    'Nem toda requisição foi verificada: este desenho envia mais que as 1.048.576 requisições que uma verificação consegue acompanhar, e as seguintes ficaram de fora.',
  'Nothing on the way to {parts} sends a call again, and no connection was tried delivering a call twice, so nothing tried could charge twice. Turn on retries before it, or let the search deliver requests twice, to test it.':
    'Nada no caminho até {parts} reenvia uma chamada, e nenhuma conexão foi testada entregando duas vezes, então nada testado poderia cobrar duas vezes. Ligue retries antes dele, ou deixe a busca entregar requisições duas vezes, para testar.',
  'Nothing in the design says a write is saved before it is any more, so no saved write can be lost this way.':
    'Nada no desenho diz mais que uma escrita foi salva antes de ser, então nenhuma escrita salva pode se perder assim.',
  'Nothing in the design holds jobs for workers any more, so no job can be lost this way.':
    'Nada no desenho segura mais jobs para workers, então nenhum job pode se perder assim.',
  'No store in the design serves reads that trail its writes any more, so no read can miss a write this way.':
    'Nenhum banco no desenho entrega mais leituras atrasadas em relação às escritas, então nenhuma leitura pode perder uma escrita assim.',
  'No store in the design serves reads that trail its writes any more, so no read can get an older value this way.':
    'Nenhum banco no desenho entrega mais leituras atrasadas em relação às escritas, então nenhuma leitura pode trazer um valor mais antigo assim.',
  'No part of the design can charge money any more.':
    'Nenhum componente do desenho consegue mais cobrar dinheiro.',
  'That traffic source is gone.': 'Essa fonte de tráfego não existe mais.',
  'a connection is cut': 'uma conexão é cortada',
  Duplicates: 'Duplicatas',
  'Lost answers': 'Respostas perdidas',
  Outage: 'Indisponibilidade',
  'one {name} machine crashes': 'uma máquina de {name} cai',
  Slowdown: 'Lentidão',
  Errors: 'Erros',
  'Duplicate all {n}': 'Duplicar os {n}',
  'Copy all {n}': 'Copiar os {n}',
  'Connect to…': 'Conectar a…',
  'Slow down {DEFAULT_SLOW_FACTOR}': 'Deixar lento {DEFAULT_SLOW_FACTOR}',
  'Delete all {n}': 'Excluir os {n}',
  'Restore connection': 'Restaurar conexão',
  'Remove packet loss': 'Remover perda de pacotes',
  'Add {DEFAULT_LOSS_RATE} packet loss':
    'Adicionar {DEFAULT_LOSS_RATE} de perda de pacotes',
  'Paste here': 'Colar aqui',
  'Add component here': 'Adicionar componente aqui',
  'Fit diagram': 'Enquadrar o diagrama',
  '{n} and {n2} more parts': '{n} e mais {n2} componentes',
  'What are {name}?': 'O que são {name}?',
  'What is {article} {name}?': 'O que é {article} {name}?',
  'Pinned at {n}s, {rps}': 'Fixado em {n}s, {rps}',
  'turned away by a full queue': 'recusadas por uma fila cheia',
  'finding nowhere to go': 'sem ter para onde ir',
  'going round in a loop': 'dando voltas em um loop',
  'held back by a rate limiter': 'seguradas por um rate limiter',
  'hitting a crashed component': 'batendo em um componente derrubado',
  'stopped by a cut network link': 'barradas por um link cortado',
  'refused a connection': 'com conexão recusada',
  'failing to sign in': 'falhando no login',
  'refused by a full bulkhead': 'recusadas por um bulkhead cheio',
  'waiting too long for a free slot': 'esperando demais por um slot livre',
  'dropped to protect other traffic': 'descartadas para proteger outro tráfego',
  'lost on the network': 'perdidas na rede',
  '{failing}, mostly {n}': '{failing}, principalmente {n}',
  'slow, 1 in 100 requests take {p99} or longer':
    'lento, 1 em cada 100 requisições leva {p99} ou mais',
  '{clientId}: {errorRate} failing.': '{clientId}: {errorRate} falhando.',
  '{fine}: fine.': '{fine}: tudo certo.',
  'What just happened:': 'O que acabou de acontecer:',
  'What just happened': 'O que acabou de acontecer',
  'not shown': 'não mostrados',
  'No traffic is flowing, so nothing can struggle yet.':
    'Não há tráfego ainda, então nada pode sofrer.',
  '{label}: its slowest reader is {n} messages behind, and {n2} a second expire before they are read.':
    '{label}: o leitor mais lento está {n} mensagens atrás, e {n2} por segundo expiram antes de serem lidas.',
  '{label} is giving up on it, {gaveUp} timeouts a second.':
    '{label} está desistindo dele, {gaveUp} timeouts por segundo.',
  '{label} has every slot waiting on it.':
    '{label} está com todos os slots esperando por ele.',
  '{label} is slow to answer, p99 {p99}. {blame}':
    '{label} está demorando para responder, p99 {p99}. {blame}',
  '{label}: it failed too many of the calls sent to it, so {label2} has stopped calling it for now. {label3} fails {n} requests a second straight away, to give it room to recover.':
    '{label}: falhou em chamadas demais, então {label2} parou de chamá-lo por enquanto. {label3} falha {n} requisições por segundo na hora, para dar espaço para ele se recuperar.',
  'Nothing is full. {label} is turning away {n} a second on purpose, which is its job.':
    'Nada está cheio. {label} está recusando {n} por segundo de propósito, que é o trabalho dele.',
  'Nothing is struggling right now. The busiest part is {label} at {fill}.':
    'Nada está sofrendo agora. O componente mais ocupado é {label}, em {fill}.',
  'Nothing is struggling right now.': 'Nada está sofrendo agora.',
  'Nothing is full, but {label} is failing {errorRate} of its requests.':
    'Nada está cheio, mas {label} está falhando {errorRate} das requisições.',
  ' {drops} a second expire before they are read.':
    ' {drops} por segundo expiram antes de serem lidas.',
  '{label}: {all} delivering to {who}, which is {lag} messages behind.{expiring} Each partition hands {who2} one message at a time, so more instances of it will not help. More partitions will.':
    '{label}: {all} entregando para {who}, que está {lag} mensagens atrás.{expiring} Cada partição entrega a {who2} uma mensagem por vez, então mais instâncias não ajudam. Mais partições ajudam.',
  '{slots} taken, {inFlight} working and {held} waiting on its calls':
    '{slots} ocupados, {inFlight} trabalhando e {held} esperando as chamadas',
  'its busiest partition is at {fill}': 'a partição mais ocupada está em {fill}',
  'turning away {refused} a second': 'recusando {refused} por segundo',
  ' {label} is full and turning away {shedRate} a second.':
    ' {label} está cheio e recusando {shedRate} por segundo.',
  ' {label} takes in {arrivalRate} a second but only {throughput} a second get done, so the line keeps growing.':
    ' {label} recebe {arrivalRate} por segundo, mas só {throughput} por segundo ficam prontas, então a fila não para de crescer.',
  ' {label} is giving up on it, {gaveUp} timeouts a second.':
    ' {label} está desistindo dele, {gaveUp} timeouts por segundo.',
  ' {label} is stuck behind it, with {waitingOnDownstream} requests waiting on its calls.':
    ' {label} está preso atrás dele, com {waitingOnDownstream} requisições esperando as chamadas.',
  '{name}: you crashed it, so everything sent to it fails.':
    '{name}: você derrubou, então tudo enviado a ele falha.',
  '{name}: you restarted it, so everything sent to it fails until it is back.':
    '{name}: você reiniciou, então tudo enviado a ele falha até voltar.',
  '{name}: you stalled it, so its work waits, and callers that give up may send it again.':
    '{name}: você travou, então o trabalho espera, e quem desiste pode reenviar.',
  '{name}: you made it fail {n} of requests.':
    '{name}: você o fez falhar {n} das requisições.',
  'one of its links': 'um dos links',
  'you crashed one of its machines': 'você derrubou uma das máquinas',
  '{name}: {did}, and it is keeping up for now.':
    '{name}: {did}, e está dando conta por enquanto.',
  '{name}: {did}. Now {r}.{r2}{r3}': '{name}: {did}. Agora {r}.{r2}{r3}',
  'A removed part': 'Um componente removido',
  'You added {label}.': 'Você adicionou {label}.',
  "You changed {label}'s {words} from {from} to {to}.":
    'Você mudou {words} de {label} de {from} para {to}.',
  "You changed {label}'s settings.": 'Você mudou as configurações de {label}.',
  '{id} is back up.': '{id} voltou.',
  '{id} carries on.': '{id} continua.',
  'The fault on {id} was cleared.': 'A falha em {id} foi removida.',
  'The link {id} was cut.': 'O link {id} foi cortado.',
  'The link {id} was restored.': 'O link {id} foi restaurado.',
  'The link {edgeId} started delivering {rate} of requests twice.':
    'O link {edgeId} começou a entregar {rate} das requisições duas vezes.',
  'The link {id} delivers each request once again.':
    'O link {id} voltou a entregar cada requisição uma vez.',
  'The link {edgeId} started losing the answers coming back.':
    'O link {edgeId} começou a perder as respostas na volta.',
  'The link {id} carries answers back again, but {calls} still waiting for answers it lost.':
    'O link {id} voltou a trazer as respostas, mas {calls} ainda esperando respostas que ele perdeu.',
  'The link {id} carries answers back again.':
    'O link {id} voltou a trazer as respostas.',
  'from {n} to {n2}': 'de {n} para {n2}',
  '{label}: {waiting} waiting on its calls.':
    '{label}: {waiting} esperando as chamadas.',
  '{label} started turning away {refused} a second.':
    '{label} começou a recusar {refused} por segundo.',
  '{label} started giving up on slow calls, {gaveUp} a second.':
    '{label} começou a desistir de chamadas lentas, {gaveUp} por segundo.',
  '{label} is keeping up again.': '{label} voltou a dar conta.',
  'This design reached {MAX_LIVE_REQUESTS} calls in flight, the most the simulator can track. New requests are turned away and counted as failed until some finish.':
    'Este desenho chegou a {MAX_LIVE_REQUESTS} chamadas em andamento, o máximo que o simulador acompanha. Requisições novas são recusadas e contadas como falha até algumas terminarem.',
  '{err} of requests started failing.': '{err} das requisições começaram a falhar.',
  'Worst so far: {err} of requests failing.':
    'Pior até agora: {err} das requisições falhando.',
  'Requests are getting through again, only {err} failing.':
    'As requisições voltaram a passar, só {err} falhando.',
  'Requests are getting through again, none failing.':
    'As requisições voltaram a passar, nenhuma falhando.',
  'p99 passed 1s: the slowest 1 in 100 requests took {p99}.':
    'p99 passou de 1s: a mais lenta em cada 100 requisições levou {p99}.',
  'p99 is back under 1s, at {p99}.': 'p99 voltou abaixo de 1s, em {p99}.',
  'Requests are going round in a loop, back into {n}.':
    'Requisições estão dando voltas em um loop, voltando para {n}.',
  'Requests are going round in a loop between {labels}.':
    'Requisições estão dando voltas em um loop entre {labels}.',
  '{where} Any that keep going round are stopped within {MAX_HOP_DEPTH} hops and counted as failed where they started.':
    '{where} As que continuam dando voltas são interrompidas em até {MAX_HOP_DEPTH} saltos e contadas como falha onde começaram.',
  'You {dir} the load from {from} to {to} a second.':
    'Você {dir} a carga de {from} para {to} por segundo.',
  '{waiting} of its {slots} slots': '{waiting} dos {slots} slots',
  "One of {name}'s machines crashed.": 'Uma das máquinas de {name} caiu.',
  '{name} stalled for {n}.': '{name} travou por {n}.',
  '{name} slowed down {n}.': '{name} ficou lento {n}.',
  '{name} started failing {n} of its requests.':
    '{name} começou a falhar {n} das requisições.',
};
