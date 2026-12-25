export const INSPECTOR: Readonly<Record<string, string>> = {
  'Sends requests and waits for each answer. Its timeout decides when a slow reply becomes a failure.':
    'Envia requisições e espera cada resposta. O timeout dele decide quando uma resposta lenta vira falha.',
  'Spreads requests across its targets. Its own pool and backlog can saturate before theirs do.':
    'Distribui requisições entre os destinos. O próprio pool e a fila dele podem saturar antes dos deles.',
  'The workhorse. How many it handles at once, divided by how long each takes, is the ceiling everything else queues behind.':
    'O burro de carga. Quantas ele trata ao mesmo tempo, dividido pelo tempo de cada uma, é o teto atrás do qual todo o resto faz fila.',
  'Answers hits without touching downstream. With a set hit rate, each cache rolls its own chance, so stacking them multiplies misses. Turn on remembering keys and a later cache only sees what the earlier one could not keep.':
    'Responde os hits sem tocar no que vem depois. Com hit rate fixo, cada cache sorteia a própria chance, então empilhar vários multiplica os misses. Ligue a memória de chaves e o cache seguinte só vê o que o anterior não conseguiu guardar.',
  'Works on a few requests at once. When they are all busy, the rest wait in line here.':
    'Trabalha em poucas requisições por vez. Quando estão todas ocupadas, o resto faz fila aqui.',
  'A buffer. Depth is the whole story: it absorbs bursts up to the limit, then turns work away.':
    'Um buffer. A profundidade é tudo: absorve rajadas até o limite e depois recusa trabalho.',
  'Drains a queue at its own pace. Too few workers and the backlog never recovers.':
    'Esvazia uma fila no próprio ritmo. Com poucos workers o acúmulo nunca se recupera.',
  'Reads scale with the replica count, but a read can arrive before the last write has propagated. Watch the stale rate as you raise the lag.':
    'As leituras escalam com o número de réplicas, mas uma leitura pode chegar antes de a última escrita ter se propagado. Observe a taxa de leituras desatualizadas ao aumentar o lag.',
  'Splits data across partitions by key, so capacity adds up, until one key gets hot and a single shard has to carry it alone.':
    'Divide os dados em partições por chave, então a capacidade soma, até uma chave ficar quente e um único shard ter de aguentá-la sozinho.',
  'Watches one node and adds capacity when it runs hot. New capacity takes warmup time to arrive, so load always leads it.':
    'Observa um nó e aumenta a capacidade quando ele esquenta. A capacidade nova leva um tempo de aquecimento, então a carga sempre chega antes.',
  'Sends traffic to one region at a time. If that region dies, failover costs you a full outage window before the next one takes over.':
    'Manda tráfego para uma região por vez. Se ela cair, o failover custa uma janela inteira de indisponibilidade antes de a próxima assumir.',
  'An edge cache in front of everything. At a 0.9 hit rate one CDN leaves a tenth of the traffic for the origin, and with a set hit rate that chance is rolled independently of every other cache on the path. It is still the cheapest capacity you will ever add.':
    'Um cache de borda na frente de tudo. Com hit rate de 0,9, uma CDN deixa um décimo do tráfego para a origem, e com hit rate fixo essa chance é sorteada independentemente de todos os outros caches no caminho. Ainda é a capacidade mais barata que você vai adicionar.',
  'A token bucket. Refuses excess traffic instantly instead of queueing it, which is what stops a busy system turning into a dead one.':
    'Um token bucket. Recusa o excesso na hora em vez de enfileirar, e é isso que impede um sistema ocupado de virar um sistema morto.',
  'Watches its downstream and stops calling it once it is failing. Cutting the traffic to zero is what gives a struggling dependency room to recover.':
    'Observa o que vem depois e para de chamá-lo quando está falhando. Zerar o tráfego é o que dá a uma dependência em apuros espaço para se recuperar.',
  'Blob storage. Every request pays a high flat latency, but the pool is wide enough that saturating it takes deliberate effort. Not a database, and that is the point.':
    'Armazenamento de blobs. Toda requisição paga uma latência fixa alta, mas o pool é tão largo que saturá-lo exige esforço. Não é um banco de dados, e essa é a ideia.',
  'Searches are cheap; writes pay an indexing surcharge and only become searchable after the refresh lag. The stale-search rate is that lag made visible.':
    'Buscas são baratas; escritas pagam um custo de indexação e só aparecem na busca depois do atraso de refresh. A taxa de buscas desatualizadas é esse atraso visível.',
  'Built to swallow appends by the thousand. A range query costs hundreds of appends, so a few percent of them dominates the store, which is why metrics do not live in your main database.':
    'Feito para engolir appends aos milhares. Uma consulta por intervalo custa centenas de appends, então poucos por cento delas dominam o banco, e é por isso que métricas não ficam no banco principal.',
  'Stores relationships. Every extra hop of traversal depth multiplies the edges visited by three, so a friends-of-friends query costs triple and one more hop triples it again.':
    'Guarda relacionamentos. Cada salto a mais de profundidade multiplica por três as arestas visitadas, então uma consulta de amigos de amigos custa o triplo e mais um salto triplica de novo.',
  'The archive tier: cheap to keep, seconds to read. Fine for a trickle of restores behind a queue, hopeless for anything a user is waiting on.':
    'A camada de arquivo: barata de manter, segundos para ler. Serve para um fio de restaurações atrás de uma fila, péssima para qualquer coisa que um usuário esteja esperando.',
  'Similarity search over embeddings. Cost grows with the log of the corpus and explodes as recall approaches perfect, so the recall slider is a latency slider read backwards.':
    'Busca por similaridade em embeddings. O custo cresce com o log do acervo e explode quando o recall se aproxima do perfeito, então o controle de recall é um controle de latência lido ao contrário.',
  'A partitioned, replayable log. Producers are acked instantly; each outgoing edge is an independent consumer group whose lag grows when its consumers are slower than the producers. Partition count, not consumer count, caps how fast a group can drain.':
    'Um log particionado e reproduzível. Produtores recebem ack na hora; cada conexão de saída é um consumer group independente cujo lag cresce quando os consumidores são mais lentos que os produtores. O número de partições, não de consumidores, limita a velocidade de um grupo.',
  'One publish becomes one delivery per subscriber. A slow subscriber sheds at its own node without delaying the others, but the total load is multiplied by the fan-out, whether you noticed or not.':
    'Uma publicação vira uma entrega por assinante. Um assinante lento descarta no próprio nó sem atrasar os outros, mas a carga total é multiplicada pelo fan-out, percebendo você ou não.',
  'Holds long-lived connections. Capacity is concurrent connections held, not requests per second: at 30 new connections a second held 8 seconds each, 240 slots are simply occupied. Chat systems run out of sockets long before they run out of CPU.':
    'Mantém conexões de longa duração. A capacidade é de conexões abertas simultâneas, não de requisições por segundo: com 30 conexões novas por segundo, cada uma aberta por 8 segundos, 240 slots estão simplesmente ocupados. Sistemas de chat ficam sem sockets muito antes de ficar sem CPU.',
  'The front door: authenticates, rate limits, and routes each request to the backend its weights choose. Three components worth of refusals happen here so the backends only ever see traffic worth serving.':
    'A porta de entrada: autentica, aplica rate limit e roteia cada requisição para o backend que os pesos escolherem. As recusas de três componentes acontecem aqui, para os backends só verem tráfego que vale atender.',
  'A proxy beside one service. It charges its service time on every single request, and pays you back with retries, a per-attempt deadline, and ejecting the upstream after repeated failures. Put one at every hop and watch the taxes stack; that is a service mesh.':
    'Um proxy ao lado de um serviço. Cobra o tempo de serviço dele em cada requisição e devolve com retries, prazo por tentativa e ejeção do upstream após falhas seguidas. Ponha um a cada salto e veja os pedágios se acumularem; isso é um service mesh.',
  'Scales instantly with load, up to its concurrency cap, and there is no queue past it. The catch is the cold start: a request that finds no warm instance pays a large extra latency, so idle periods and bursts are exactly when it is slowest.':
    'Escala na hora com a carga, até o limite de concorrência, e não há fila além dele. O porém é o cold start: a requisição que não acha uma instância quente paga uma latência extra grande, então períodos ociosos e rajadas são justamente quando ele é mais lento.',
  'Fires on a schedule and dumps its whole batch at once. The database that handles the steady daytime load falls over at midnight not because traffic grew, but because this arrived all in the same instant.':
    'Dispara em um horário marcado e despeja o lote inteiro de uma vez. O banco que aguenta a carga estável do dia cai à meia-noite não porque o tráfego cresceu, mas porque isto chegou todo no mesmo instante.',
  'Caps how many calls may be outstanding to the dependency behind it. When that dependency slows down, the pool fills within one round trip and the excess fails fast here, instead of queueing behind a sick service.':
    'Limita quantas chamadas podem estar pendentes para a dependência atrás dele. Quando ela fica lenta, o pool enche em um ida e volta e o excesso falha rápido aqui, em vez de fazer fila atrás de um serviço doente.',
  'Acks the sender instantly, delivers downstream itself, and redelivers failures with backoff. Messages that fail every attempt land on the dead letter shelf: counted, not vanished.':
    'Confirma ao remetente na hora, entrega ele mesmo e reentrega as falhas com backoff. Mensagens que falham em todas as tentativas vão para a prateleira de dead letter: contadas, não sumidas.',
  'A batch farm: jobs take seconds, so throughput is boxes times jobs-per-box divided by job time. Feed it from a queue, and size it against arrivals, because a structural deficit grows the backlog forever.':
    'Uma fazenda de lotes: os jobs levam segundos, então a vazão é máquinas vezes jobs por máquina dividido pelo tempo do job. Alimente por uma fila e dimensione contra as chegadas, porque um déficit estrutural faz o acúmulo crescer para sempre.',
  'A small function running in the PoP. The share of requests it can fully answer never touches your origin; the rest pass through. Unlike a CDN hit rate, that share is a property of your code, not your traffic.':
    'Uma função pequena rodando no PoP. A parcela de requisições que ela responde inteira nunca toca sua origem; o resto passa. Diferente do hit rate de uma CDN, essa parcela é uma propriedade do seu código, não do tráfego.',
  'Acknowledges writes from memory and flushes them to the store later. The caller sees a one-millisecond write; the store sees the same load smoothed. Crash it, and every write still in the buffer is lost after being confirmed.':
    'Confirma escritas a partir da memória e grava no banco depois. Quem chama vê uma escrita de um milissegundo; o banco vê a mesma carga suavizada. Derrube-o e toda escrita ainda no buffer se perde depois de ter sido confirmada.',
  'A token bucket that refuses by priority: low-priority traffic must leave a reserve untouched, so under saturation it is dropped first while the traffic that matters keeps being admitted. Degradation as a policy, not an accident.':
    'Um token bucket que recusa por prioridade: o tráfego de baixa prioridade precisa deixar uma reserva intocada, então na saturação ele é descartado primeiro enquanto o tráfego importante continua entrando. Degradação como política, não como acidente.',
  'The same rate the whole time.': 'A mesma taxa o tempo todo.',
  'Climbs from nothing to the full rate over one cycle, then holds.':
    'Sobe do zero até a taxa total em um ciclo e depois se mantém.',
  'Quiet, then 4× for a moment. The average is about half the offered load.':
    'Calmo, e de repente 4× por um instante. A média é cerca de metade da carga oferecida.',
  'A quiet night and a busy afternoon, from a quarter of the rate to twice it.':
    'Uma noite calma e uma tarde cheia, de um quarto da taxa até o dobro dela.',
  'Same average, but requests come in': 'A mesma média, mas as requisições chegam em',
  clumps: 'grupos',
  'Once a cycle, a': 'Uma vez por ciclo, uma',
  herd: 'manada',
  'of callers piles in on top of the normal rate.':
    'de chamadores entra de uma vez, além da taxa normal.',
  'How long the climb to the full rate takes.':
    'Quanto tempo leva a subida até a taxa total.',
  'Time from one spike to the next.': 'Tempo de um pico até o próximo.',
  'One whole simulated day.': 'Um dia simulado inteiro.',
  'Time from one herd to the next. The first lands one cycle in.':
    'Tempo de uma manada até a próxima. A primeira chega depois de um ciclo.',
  'That is {said} seconds of normal traffic arriving {when}.':
    'São {said} segundos de tráfego normal chegando {when}.',
  'Offered load': 'Carga oferecida',
  Instances: 'Instâncias',
  'How many copies of this component are running. An autoscaler adds and removes these.':
    'Quantas cópias deste componente estão rodando. Um autoscaler adiciona e remove cópias.',
  'Slots per instance': 'Slots por instância',
  'at once, on one instance': 'ao mesmo tempo, em uma instância',
  'How many requests one instance works on at once. Total slots = instances × this.':
    'Em quantas requisições uma instância trabalha ao mesmo tempo. Total de slots = instâncias × isto.',
  'Service time': 'Tempo de serviço',
  'How uneven the work is': 'Quão irregular é o trabalho',
  '0 is steady, 1 is very uneven': '0 é constante, 1 é muito irregular',
  'every one the same': 'todos iguais',
  'Most that can wait in line': 'Máximo que pode esperar na fila',
  'Hit rate': 'Hit rate',
  'Each cache or CDN rolls this chance on its own. Two at 80% leave about 4% of traffic for whatever is behind them, because the chances multiply. Turn on Remember which keys it holds for a hit rate that comes from the traffic instead.':
    'Cada cache ou CDN sorteia essa chance por conta própria. Dois com 80% deixam cerca de 4% do tráfego para o que está atrás, porque as chances se multiplicam. Ligue "Lembrar quais chaves guarda" para o hit rate vir do tráfego.',
  'Random errors': 'Erros aleatórios',
  Timeout: 'Timeout',
  Retries: 'Retries',
  'copies, besides the primary': 'cópias, além do primary',
  'Read-only copies behind the primary. They add read capacity only; every write still goes through the one primary.':
    'Cópias somente leitura atrás do primary. Só somam capacidade de leitura; toda escrita ainda passa pelo único primary.',
  'Replication lag': 'Lag de replicação',
  'Reads, as a share of traffic': 'Leituras, como parte do tráfego',
  'percent of traffic': 'por cento do tráfego',
  Shards: 'Shards',
  'How many partitions the data is split across. A key goes to exactly one of them.':
    'Em quantas partições os dados são divididos. Uma chave vai para exatamente uma delas.',
  'Slots per shard': 'Slots por shard',
  'at once, on one shard': 'ao mesmo tempo, em um shard',
  'How many requests one partition works on at once. A hot key can only ever use its own shard’s slots.':
    'Em quantas requisições uma partição trabalha ao mesmo tempo. Uma hot key só consegue usar os slots do próprio shard.',
  'Key spread': 'Distribuição das chaves',
  'skew, 0 is even': 'skew, 0 é uniforme',
  'Every one of the 64 keys is equally likely, about 1.6% of requests each.':
    'Cada uma das 64 chaves é igualmente provável, cerca de 1,6% das requisições cada.',
  'The hottest of the 64 keys gets {v} of requests, and a sharded store sends all of them to one partition.':
    'A chave mais quente das 64 recebe {v} das requisições, e um banco com sharding manda todas para uma partição.',
  'Keys it holds': 'Chaves que guarda',
  'of the 64 keys': 'das 64 chaves',
  'When it is full, the key used least recently makes room. Hot keys stay, so the hotter the traffic, the more it hits.':
    'Quando está cheio, a chave usada há mais tempo abre espaço. As chaves quentes ficam, então quanto mais quente o tráfego, mais ele acerta.',
  'Forget a key after': 'Esquecer a chave depois de',
  'milliseconds, 0 keeps it until it is pushed out':
    'milissegundos, 0 mantém até ser expulsa',
  'Once a key is this old, the next read of it goes to the store again. Every key expiring at once is a stampede.':
    'Quando uma chave atinge essa idade, a próxima leitura vai ao banco de novo. Todas expirando ao mesmo tempo é um stampede.',
  'Traffic shape': 'Formato do tráfego',
  'how the load arrives over time': 'como a carga chega ao longo do tempo',
  Steady: 'Constante',
  'Ramp up': 'Rampa',
  Spike: 'Pico',
  'Daily cycle': 'Ciclo diário',
  Bursty: 'Em rajadas',
  'Thundering herd': 'Thundering herd',
  'Cycle length': 'Duração do ciclo',
  'Average clump': 'Tamanho médio do grupo',
  'Clumps come further apart, so the average rate stays the same.':
    'Os grupos vêm mais espaçados, então a taxa média continua a mesma.',
  'Callers in the herd': 'Chamadores na manada',
  'Spread the herd over': 'Espalhar a manada por',
  'Every caller fires in the same millisecond.':
    'Todos os chamadores disparam no mesmo milissegundo.',
  'Each caller first waits a random delay of up to {v}, so the herd arrives spread out.':
    'Cada chamador espera antes um atraso aleatório de até {v}, então a manada chega espalhada.',
  'Traffic hitting one hot key': 'Tráfego que cai em uma hot key',
  'Keep utilisation near': 'Manter a utilização perto de',
  'Never scale below': 'Nunca reduzir abaixo de',
  'Never scale above': 'Nunca escalar acima de',
  'Wait between changes': 'Espera entre mudanças',
  'Change capacity by': 'Mudar a capacidade em',
  'percent of capacity': 'por cento da capacidade',
  'New capacity takes': 'Capacidade nova leva',
  Regions: 'Regiões',
  'How many regions exist in total. Only one of them serves traffic at a time; which one is a separate number, below.':
    'Quantas regiões existem no total. Só uma atende o tráfego por vez; qual delas é o número abaixo.',
  'Serving from region': 'Atendendo pela região',
  'Which region is serving right now, not how many exist. Change it to move service without crashing anything.':
    'Qual região está atendendo agora, não quantas existem. Mude para mover o serviço sem derrubar nada.',
  'Failover takes': 'Failover leva',
  'How long requests fail while traffic moves to the next region. Nothing is served in that window, however many healthy regions are left.':
    'Por quanto tempo as requisições falham enquanto o tráfego vai para a próxima região. Nada é atendido nessa janela, não importa quantas regiões saudáveis restem.',
  'Rate limit': 'Rate limit',
  'Burst allowance': 'Folga para rajadas',
  'Trip when errors reach': 'Abrir quando os erros chegarem a',
  'Measured over': 'Medidos ao longo de',
  'Stay open for': 'Ficar aberto por',
  'Test requests before closing': 'Requisições de teste antes de fechar',
  'Indexing cost per write': 'Custo de indexação por escrita',
  'Extra time a write pays to update the index. Searches never pay it.':
    'Tempo extra que uma escrita paga para atualizar o índice. Buscas nunca pagam.',
  'Searchable after': 'Aparece na busca depois de',
  'milliseconds after a write commits': 'milissegundos após o commit da escrita',
  'How long before a new write shows up in searches. This is the refresh interval; searches inside it read the old index.':
    'Quanto tempo até uma escrita nova aparecer nas buscas. É o intervalo de refresh; buscas dentro dele leem o índice antigo.',
  'Traffic that is range queries': 'Tráfego que é consulta por intervalo',
  'Range query costs': 'Consulta por intervalo custa',
  'Extra time a range query pays to scan and aggregate. Appends never pay it.':
    'Tempo extra que uma consulta por intervalo paga para varrer e agregar. Appends nunca pagam.',
  'Traversal depth': 'Profundidade de travessia',
  'How many hops each query walks. Every extra hop multiplies the work by about 3, so depth 3 costs 9× depth 1.':
    'Quantos saltos cada consulta percorre. Cada salto a mais multiplica o trabalho por cerca de 3, então profundidade 3 custa 9× a profundidade 1.',
  'Index size': 'Tamanho do índice',
  'thousands of vectors': 'milhares de vetores',
  '{n}M vectors': '{n}M de vetores',
  '{v}K vectors': '{v}K vetores',
  'Recall target': 'Recall alvo',
  'fraction of true neighbours found': 'fração dos vizinhos verdadeiros encontrados',
  'How close to perfect the search must be. Cost scales with 1 / (1 - recall): the last percent costs more than everything before it.':
    'Quão perto do perfeito a busca precisa ser. O custo cresce com 1 / (1 - recall): o último por cento custa mais que tudo antes dele.',
  Partitions: 'Partições',
  'The most one consumer group can work on in parallel. A message lands in one partition by key, and a group takes one message per partition at a time.':
    'O máximo em que um consumer group trabalha em paralelo. Uma mensagem cai em uma partição pela chave, e um grupo pega uma mensagem por partição de cada vez.',
  'Connection lifetime': 'Duração da conexão',
  'How long each accepted connection occupies a slot. Held connections settle at rate × lifetime, which is the number that fills up.':
    'Quanto tempo cada conexão aceita ocupa um slot. As conexões abertas estabilizam em taxa × duração, e é esse número que enche.',
  'Failing auth': 'Falhando na autenticação',
  'percent of requests': 'por cento das requisições',
  'Eject after': 'Ejetar depois de',
  'Failures in a row before the proxy stops calling it for a while. Simpler than the breaker on purpose; this is how sidecar outlier detection works.':
    'Falhas seguidas antes de o proxy parar de chamar por um tempo. Mais simples que o breaker de propósito; é assim que funciona a detecção de outliers do sidecar.',
  'Cold start costs': 'Cold start custa',
  'Instances stay warm': 'Instâncias ficam quentes',
  'How long a finished instance waits, warm, before the platform reclaims it. Shorter keep-warm means more cold starts on the next burst.':
    'Quanto tempo uma instância ociosa espera, quente, antes de a plataforma recolhê-la. Menos keep-warm significa mais cold starts na próxima rajada.',
  'Slots, at most': 'Slots, no máximo',
  'across every instance (the platform limit)':
    'somando todas as instâncias (limite da plataforma)',
  'Past it requests are refused at once; a lambda has no line to wait in.':
    'Acima disso as requisições são recusadas na hora; uma lambda não tem fila para esperar.',
  'Fires every': 'Dispara a cada',
  'Requests per firing': 'Requisições por disparo',
  'per outgoing edge, at once': 'por conexão de saída, de uma vez',
  'Calls in flight, at most': 'Chamadas em andamento, no máximo',
  'to the dependency behind it': 'para a dependência atrás dele',
  'The size of the pool. Roughly this divided by the dependency’s latency in seconds is the most it admits each second.':
    'O tamanho do pool. Mais ou menos isto dividido pela latência da dependência em segundos é o máximo que ele admite por segundo.',
  'When the pool is full': 'Quando o pool está cheio',
  'Reject fails immediately. Wait holds a request until a connection opens, or its acquire timeout expires.':
    'Rejeitar falha na hora. Esperar segura a requisição até uma conexão abrir ou o timeout de aquisição vencer.',
  Reject: 'Rejeitar',
  Wait: 'Esperar',
  'Waiting acquires, at most': 'Aquisições esperando, no máximo',
  'Acquire timeout': 'Timeout de aquisição',
  'Writes sit dirty for': 'Escritas ficam sujas por',
  'Time between the ack and the flush landing. Everything inside this window is lost if the node crashes.':
    'Tempo entre o ack e a gravação chegar. Tudo dentro dessa janela se perde se o nó cair.',
  'Answered at the edge': 'Respondidas na borda',
  'Low-priority traffic': 'Tráfego de baixa prioridade',
  'Derived from the request key, so the same caller is always the same priority. If a client skews its keys, its busiest caller sits in one tier and this share drifts.':
    'Derivado da chave da requisição, então o mesmo chamador tem sempre a mesma prioridade. Se um cliente concentra as chaves, o chamador mais ativo fica em um nível e essa parcela se desvia.',
  'Reserved for high priority': 'Reservado para alta prioridade',
  'percent of the bucket': 'por cento do bucket',
  'Low-priority requests must leave this share of tokens untouched. That is why they are cut first.':
    'Requisições de baixa prioridade precisam deixar essa parcela de tokens intocada. Por isso são cortadas primeiro.',
  'Lock wait per concurrent write': 'Espera de lock por escrita concorrente',
  'Each write waits this long for every write already in progress. Adding instances does not shorten this wait.':
    'Cada escrita espera esse tempo para cada escrita já em andamento. Adicionar instâncias não reduz essa espera.',
  'Ceiling per key prefix': 'Teto por prefixo de chave',
  'requests per second, each prefix': 'requisições por segundo, cada prefixo',
  'Keys map onto 8 prefixes. Evenly spread traffic sustains 8× this; a hot prefix gets exactly 1× and then slowdowns, however idle the pool is.':
    'As chaves são mapeadas em 8 prefixos. Tráfego bem distribuído sustenta 8× isto; um prefixo quente recebe exatamente 1× e depois slowdowns, por mais ocioso que o pool esteja.',
  'Renditions per job': 'Versões por job',
  'output files, per finished job': 'arquivos de saída, por job concluído',
  'The quality ladder. Storage behind the farm sees this many uploads per job, so its write load is this times the job rate.':
    'A escada de qualidades. O armazenamento atrás da fazenda vê esse tanto de uploads por job, então a carga de escrita dele é isto vezes a taxa de jobs.',
  'CPU budget per request': 'Orçamento de CPU por requisição',
  'milliseconds of execution': 'milissegundos de execução',
  'A request that runs past this is killed at the edge and sent to the origin anyway. Heavier edge code blows the budget more often.':
    'Uma requisição que passa disso é morta na borda e enviada à origem mesmo assim. Código de borda mais pesado estoura o orçamento mais vezes.',
  'Connections per instance': 'Conexões por instância',
  'held at once, on one machine': 'abertas de uma vez, em uma máquina',
  'A slot here is a held connection, not a request in service. Held connections settle at connect rate × lifetime, which is the number that fills up.':
    'Um slot aqui é uma conexão aberta, não uma requisição em atendimento. As conexões abertas estabilizam em taxa de conexão × duração, e é esse número que enche.',
  'Dirty writes held': 'Escritas sujas guardadas',
  'The buffer is memory: how many acknowledged writes may sit dirty at once. It is not a thread count.':
    'O buffer é memória: quantas escritas confirmadas podem ficar sujas de uma vez. Não é número de threads.',
  Retention: 'Retenção',
  'messages kept, across all partitions':
    'mensagens guardadas, somando todas as partições',
  'How far back the log keeps messages, counted across all its partitions together. A consumer group that falls further behind than this skips ahead, and the skipped messages are lost to it.':
    'Até onde o log guarda mensagens, somando todas as partições. Um consumer group que fica mais atrasado que isso pula para a frente, e as mensagens puladas se perdem para ele.',
  'Change the fleet by': 'Mudar a frota em',
  'percent of instances': 'por cento das instâncias',
  'What it does': 'O que faz',
  'How much it can handle': 'Quanto aguenta',
  'When things go wrong': 'Quando as coisas dão errado',
  'Fixed for this challenge: it is how the people sending requests behave, not part of your design.':
    'Fixo neste desafio: é como se comportam as pessoas que enviam requisições, não faz parte do seu desenho.',
  'Fixed for this challenge: it describes the work, not your design.':
    'Fixo neste desafio: descreve o trabalho, não o seu desenho.',
  'Decrease {label}': 'Diminuir {label}',
  'Increase {label}': 'Aumentar {label}',
  mixed: 'variado',
  'Learn more about {n}': 'Saiba mais sobre {n}',
  'Learn more': 'Saiba mais',
  'How {n} behaves here': 'Como {n} se comporta aqui',
  Utilisation: 'Utilização',
  'Tokens left': 'Tokens restantes',
  'Pool in use': 'Pool em uso',
  'Worst lag vs retention': 'Pior lag contra a retenção',
  'Consumer lag': 'Consumer lag',
  'Connections held': 'Conexões abertas',
  'How busy it is': 'Quão ocupado está',
  'On the diagram': 'No diagrama',
  'What it is doing': 'O que está fazendo',
  'Next firing in': 'Próximo disparo em',
  'Sent since start': 'Enviadas desde o início',
  'Between firings it does nothing at all. The whole batch lands downstream in the same instant, which is exactly what makes it dangerous.':
    'Entre os disparos não faz absolutamente nada. O lote inteiro chega ao próximo no mesmo instante, e é exatamente isso que o torna perigoso.',
  'Serving from': 'Atendendo por',
  'Regions healthy': 'Regiões saudáveis',
  'Traffic resumes in': 'Tráfego volta em',
  'Mid-failover: every request arriving right now fails. This window is what failover costs, and it is never free.':
    'No meio do failover: toda requisição que chega agora falha. Essa janela é o custo do failover, e ele nunca é de graça.',
  'Hit rate right now': 'Hit rate agora',
  'Keys held': 'Chaves guardadas',
  'Fetched from origin': 'Buscadas na origem',
  Admitted: 'Admitidas',
  'Refused (rate limit)': 'Recusadas (rate limit)',
  Circuit: 'Circuito',
  'Downstream errors, windowed': 'Erros do próximo, na janela',
  'Probes again in': 'Testa de novo em',
  'Refused (circuit open)': 'Recusadas (circuito aberto)',
  'Times tripped': 'Vezes que abriu',
  Upstream: 'Upstream',
  'Upstream failures': 'Falhas do upstream',
  'Consecutive failures': 'Falhas seguidas',
  'Times ejected': 'Vezes ejetado',
  'New connections': 'Conexões novas',
  'Connections refused': 'Conexões recusadas',
  'Cold starts': 'Cold starts',
  'Running now': 'Rodando agora',
  'Warm and idle': 'Quentes e ociosas',
  'Refused (at the cap)': 'Recusadas (no limite)',
  'Worst group lag': 'Lag do pior grupo',
  Delivering: 'Entregando',
  'Lost to retention': 'Perdidas pela retenção',
  Subscribers: 'Assinantes',
  'Refused (bad auth)': 'Recusadas (auth inválida)',
  Reads: 'Leituras',
  Writes: 'Escritas',
  'Lock wait per write': 'Espera de lock por escrita',
  'Slowdowns, hot prefix': 'Slowdowns, prefixo quente',
  'Restore jobs running': 'Jobs de restauração rodando',
  'Refused (quota full)': 'Recusadas (cota cheia)',
  'Renditions out': 'Versões geradas',
  'Stale searches': 'Buscas desatualizadas',
  Searches: 'Buscas',
  'Index writes': 'Escritas no índice',
  Appends: 'Appends',
  'Range queries': 'Consultas por intervalo',
  'Cost per traversal, measured': 'Custo por travessia, medido',
  'Cost per query, measured': 'Custo por consulta, medido',
  'Refused (pool full)': 'Recusadas (pool cheio)',
  'Waiting to acquire': 'Esperando para adquirir',
  'Last acquire wait, measured': 'Última espera de aquisição, medida',
  'Acquire timeouts': 'Timeouts de aquisição',
  Delivered: 'Entregues',
  Redelivering: 'Reentregando',
  'Dead letters, total': 'Dead letters, total',
  Flushing: 'Gravando',
  'Flushes failing': 'Gravações falhando',
  'Passed to origin': 'Passadas para a origem',
  'Killed by the CPU budget': 'Mortas pelo orçamento de CPU',
  'High priority admitted': 'Alta prioridade admitidas',
  'Low priority admitted': 'Baixa prioridade admitidas',
  'Low priority cut': 'Baixa prioridade cortadas',
  'High priority cut': 'Alta prioridade cortadas',
  Inspector: 'Inspector',
  '1 connection selected.': '1 conexão selecionada.',
  '{selectedEdgeCount} connections selected.':
    '{selectedEdgeCount} conexões selecionadas.',
  '. Press Delete to remove it.': '. Aperte Delete para remover.',
  'Packet loss': 'Perda de pacotes',
  'Break it on purpose': 'Quebrar de propósito',
  'Connections have nothing to configure. Press Delete to remove them.':
    'Conexões não têm o que configurar. Aperte Delete para removê-las.',
  'Select a component on the canvas and its settings will appear here.':
    'Selecione um componente no canvas e as configurações aparecem aqui.',
  'Still measuring. It will not act for another {secs}s.':
    'Ainda medindo. Não vai agir por mais {secs}s.',
  '{booting} more booting. They start serving in {secs}s.':
    'Mais {booting} iniciando. Começam a atender em {secs}s.',
  'Just acted. It will not act again for {secs}s.':
    'Acabou de agir. Não vai agir de novo por {secs}s.',
  'Holding steady. Load does not call for a change.':
    'Mantendo. A carga não pede mudança.',
  'Not wired to anything yet. Draw a connection from this autoscaler to the component it should scale, and it will start watching it.':
    'Ainda não está ligado a nada. Desenhe uma conexão deste autoscaler até o componente que ele deve escalar, e ele começa a observar.',
  Watching: 'Observando',
  ', which has no instances to add or remove. This autoscaler cannot help it.':
    ', que não tem instâncias para adicionar ou remover. Este autoscaler não consegue ajudar.',
  'It is at': 'Está em',
  'A managed store is one logical service rather than a pool of machines, so there is no fleet to grow. If it is overloaded, the answer is spreading the load across its keyspace rather than adding capacity.':
    'Um banco gerenciado é um serviço lógico, não um conjunto de máquinas, então não há frota para crescer. Se está sobrecarregado, a solução é espalhar a carga pelo espaço de chaves em vez de somar capacidade.',
  ', aiming to keep it at': ', com a meta de ficar em',
  'busy.': 'ocupado.',
  'Instances running': 'Instâncias rodando',
  'Instances wanted': 'Instâncias desejadas',
  'Booting now': 'Iniciando agora',
  'Across the set': 'No conjunto',
  'Primary (writes)': 'Primary (escritas)',
  'Read replicas, average': 'Réplicas de leitura, média',
  'Reads served stale': 'Leituras entregues desatualizadas',
  'Reads sent to the primary': 'Leituras enviadas ao primary',
  'The primary is the bottleneck, not the replicas. Adding more read replicas will not help; every write still goes through the one primary':
    'O gargalo é o primary, não as réplicas. Mais réplicas de leitura não vão ajudar; toda escrita ainda passa pelo único primary',
  ', and so do the reads sent to it while the copies are behind.':
    ', e também as leituras enviadas a ele enquanto as cópias estão atrasadas.',
  'Some reads are answered by a replica that has not caught up with the latest write yet. Lower the replication lag, or send those reads to the primary under Correctness.':
    'Algumas leituras são respondidas por uma réplica que ainda não recebeu a última escrita. Reduza o lag de replicação, ou mande essas leituras ao primary em Correção.',
  'Delivering to {name}': 'Entregando para {name}',
  'Partitions busy': 'Partições ocupadas',
  'Most it can deliver': 'Máximo que consegue entregar',
  'Can keep up with': 'Consegue acompanhar',
  ' Each partition hands {name} one message at a time, so while {name2} has slots free, more instances of it will not raise this. More partitions will, or quicker deliveries.':
    ' Cada partição entrega a {name} uma mensagem por vez, então enquanto {name2} tiver slots livres, mais instâncias não vão aumentar isto. Mais partições vão, ou entregas mais rápidas.',
  'The load arriving now, with room to spare.': 'A carga que chega agora, com folga.',
  'Across the partitions': 'Entre as partições',
  'Busiest one': 'A mais ocupada',
  'Quietest one': 'A mais calma',
  Average: 'Média',
  'Hottest key': 'Chave mais quente',
  'One key is': 'Uma chave é',
  'of the requests here, and all of them go to partition':
    'das requisições aqui, e todas vão para a partição',
  '. More shards cannot split a single key.':
    '. Mais shards não dividem uma única chave.',
  'Badly uneven. One partition is doing most of the work while the others sit idle. Adding shards will not help until the keys spread out.':
    'Muito desbalanceado. Uma partição faz quase todo o trabalho enquanto as outras ficam paradas. Mais shards não ajudam até as chaves se espalharem.',
  'The fleet': 'A frota',
  'Instances serving': 'Instâncias atendendo',
  'These are not serving traffic yet. Requests can still fail while they boot; that gap is why capacity always lags a spike.':
    'Estas ainda não atendem. Requisições podem falhar enquanto iniciam; esse intervalo é o motivo de a capacidade sempre chegar depois do pico.',
  'The line': 'A fila',
  'How full it is': 'Quão cheia está',
  'Full. It is turning away': 'Cheia. Está recusando',
  '. Work arriving now is being destroyed, not delayed. The consumers cannot keep up.':
    '. O trabalho que chega agora está sendo destruído, não atrasado. Os consumidores não dão conta.',
  'Work is waiting here because the consumers are slower than the producers. It drains once they catch up.':
    'O trabalho espera aqui porque os consumidores são mais lentos que os produtores. Esvazia quando eles alcançarem.',
  Duplicate: 'Duplicar',
  Copy: 'Copiar',
  'Node name': 'Nome do nó',
  'In a loop': 'Em um loop',
  'This part sends requests back to itself, so they can go round and round.':
    'Este componente manda requisições de volta para si, então elas podem ficar dando voltas.',
  'Requests can come back to this part through {others}.':
    'Requisições podem voltar a este componente por {others}.',
  'A request that keeps going round is stopped within {MAX_HOP_DEPTH} hops and counted as failed where it started.':
    'Uma requisição que fica dando voltas é interrompida em até {MAX_HOP_DEPTH} saltos e contada como falha onde começou.',
  'Calls stopped here for looping': 'Chamadas interrompidas aqui por loop',
  'Remember which keys it holds': 'Lembrar quais chaves guarda',
  'Hits only on keys it really holds, so hot keys raise its hit rate. Off, every request rolls the hit rate on its own. On, it holds real keys out of the {KEYSPACE} the clients ask for, fills one when the store behind it answers a read, and loses them all if it crashes or restarts. Its hit rate then comes from how hot the keys are, and a second cache behind it only sees the keys this one could not keep.':
    'Só acerta chaves que realmente guarda, então hot keys aumentam o hit rate. Desligado, cada requisição sorteia o hit rate por conta própria. Ligado, guarda chaves reais entre as {KEYSPACE} que os clientes pedem, preenche uma quando o banco atrás responde uma leitura, e perde todas se cair ou reiniciar. O hit rate passa a vir de quão quentes são as chaves, e um segundo cache atrás só vê as chaves que este não conseguiu guardar.',
  Correctness: 'Correção',
  'Each finished call charges money': 'Cada chamada concluída cobra dinheiro',
  'Only the correctness checks in Can you break it? read this. It changes nothing about how the run plays.':
    'Só as verificações de correção em "Consegue quebrar?" leem isto. Não muda nada na forma como a execução roda.',
  'Ignore repeats with an': 'Ignorar repetições com uma',
  'idempotency key': 'chave de idempotência',
  'Retries with the same key are answered from memory instead of charging again. Every request carries a key, the same on each retry. A key whose call succeeded here gets that answer again instead of doing the work twice. One still being worked on is refused, so the caller tries again, and one that did its work and then failed downstream keeps that work, so a retry only calls downstream again. Turn this on where the card is charged. A part in front of it only keeps its own work, so a call that charged behind it and then failed on the way back is sent down again, and the retry charges again. Keys are forgotten after 65,536 newer requests.':
    'Retries com a mesma chave são respondidos da memória em vez de cobrar de novo. Toda requisição leva uma chave, a mesma em cada retry. Uma chave cuja chamada deu certo aqui recebe essa resposta de novo em vez de o trabalho ser feito duas vezes. Uma ainda em processamento é recusada, para o chamador tentar de novo, e uma que fez o trabalho e falhou adiante mantém esse trabalho, então o retry só chama o que vem depois. Ligue onde o cartão é cobrado. Um componente na frente só guarda o próprio trabalho, então uma chamada que cobrou atrás dele e falhou na volta é enviada de novo, e o retry cobra de novo. As chaves são esquecidas após 65.536 requisições mais novas.',
  'Read from the primary while the copies are behind':
    'Ler do primary enquanto as cópias estão atrasadas',
  "A read of a record the copies have not caught up on goes to the primary, so people always see a change they were told was saved. Each one waits for and takes one of the primary's write slots.":
    'A leitura de um registro que as cópias ainda não receberam vai para o primary, então as pessoas sempre veem uma mudança que foi confirmada como salva. Cada uma espera e ocupa um slot de escrita do primary.',
  Durability: 'Durabilidade',
  'What that works out to': 'Quanto isso dá',
  'Most it can finish': 'Máximo que consegue concluir',
  '{capacity} at once ÷ {serviceMsLabel}ms each':
    '{capacity} ao mesmo tempo ÷ {serviceMsLabel}ms cada',
  ', if everything it calls answered instantly':
    ', se tudo que ele chama respondesse na hora',
  'Slots held': 'Slots ocupados',
  'It can finish {headroom} of what arrives. The rest waits or fails.':
    'Consegue concluir {headroom} do que chega. O resto espera ou falha.',
  'Suggested fix': 'Sugestão de correção',
  'Right now': 'Agora',
  'Being handled now': 'Sendo tratadas agora',
  'Waiting on its calls': 'Esperando as chamadas',
  'Waiting in line': 'Esperando na fila',
  Finishing: 'Finalizando',
  Arriving: 'Chegando',
  'Not on disk yet': 'Ainda não gravadas em disco',
  'Lost when it last went down': 'Perdidas na última queda',
  'Typical request': 'Requisição típica',
  'Slower requests': 'Requisições mais lentas',
  'Slowest requests': 'As mais lentas',
  Failing: 'Falhando',
  'Turned away': 'Recusadas',
  'Timed out': 'Timeout',
  'Completed, total': 'Concluídas, total',
  'Failed, total': 'Falhas, total',
  'Nothing has reached this component yet. Press Play and it will start reporting.':
    'Nada chegou a este componente ainda. Aperte Rodar e ele começa a reportar.',
  'Delete component': 'Excluir componente',
  'Mixed selection': 'Seleção mista',
  'Changing anything below applies it to all':
    'Alterar qualquer item abaixo aplica a todos os',
  'of these. Where they currently disagree the value reads':
    'selecionados. Onde hoje eles diferem, o valor mostra',
  ', until you move it.': ', até você alterar.',
  'These are different kinds of component, so they have no settings in common. Select one on its own to configure it, or delete the whole selection below.':
    'São componentes de tipos diferentes, então não têm configurações em comum. Selecione um só para configurar, ou exclua a seleção inteira abaixo.',
  Delete: 'Excluir',
  selected: 'selecionados',
  'Load is {said}, where 1x is {baselineRps}':
    'A carga é {said}, onde 1x é {baselineRps}',
  'Load as a multiple': 'Carga como múltiplo',
  '1x is': '1x é',
  ', the rate these multiples count from.':
    ', a taxa a partir da qual os múltiplos contam.',
  'Past the {RPS_MAX} limit': 'Acima do limite de {RPS_MAX}',
  Make: 'Tornar',
  'the new 1x': 'o novo 1x',
  ' ([ slower, ] faster)': ' ([ mais lento, ] mais rápido)',
  'Speed {speed}. Press for {next}': 'Velocidade {speed}. Aperte para {next}',
  'Speed {speed}{keys}': 'Velocidade {speed}{keys}',
  'Set to {speed}. This design runs at {slowAt} on this machine.':
    'Definido em {speed}. Este desenho roda a {slowAt} nesta máquina.',
  'No traffic source': 'Sem fonte de tráfego',
  'Less load': 'Menos carga',
  'More load': 'Mais carga',
  base: 'base',
  ', now': ', agora',
  'requests a second': 'requisições por segundo',
  'No traffic source on the canvas': 'Sem fonte de tráfego no canvas',
  'Add a client to send traffic.': 'Adicione um cliente para enviar tráfego.',
  'Set by the challenge you are in.': 'Definido pelo desafio em que você está.',
  'Nothing to measure yet. Add a component to get started.':
    'Nada para medir ainda. Adicione um componente para começar.',
  'no replies': 'sem respostas',
  Goodput: 'Goodput',
  Lost: 'Perdidas',
  'Simulation transport': 'Transporte da simulação',
  'Pause (Space)': 'Pausar (Espaço)',
  'Play (Space)': 'Rodar (Espaço)',
  'Step one tick (S)': 'Avançar um tick (S)',
  'Reset simulation': 'Reiniciar simulação',
  'Speed {speed}': 'Velocidade {speed}',
  Crashed: 'Derrubado',
  Crash: 'Derrubar',
  'Stops it completely until you press Fix. Work it was holding is lost.':
    'Para por completo até você apertar Consertar. O trabalho que estava com ele se perde.',
  'Down for': 'Fora do ar por',
  Restart: 'Reiniciar',
  'One instance down': 'Uma instância fora',
  'Crash one instance': 'Derrubar uma instância',
  'Stops one of its {instances} machines. The work on that machine is lost, and the other {n} keep serving with fewer slots between them.':
    'Para uma das {instances} máquinas. O trabalho dela se perde, e as outras {n} continuam atendendo com menos slots entre si.',
  'How much slower': 'Quanto mais lento',
  Slowed: 'Lento',
  Slow: 'Deixar lento',
  'Every request takes that many times longer to handle.':
    'Cada requisição demora esse tanto de vezes mais.',
  'It does no work of its own that takes time, so there is nothing here to slow down. Try it on a component that handles requests.':
    'Ele não faz trabalho próprio que leve tempo, então não há o que deixar lento aqui. Experimente em um componente que trata requisições.',
  'Stall for': 'Travar por',
  Stall: 'Travar',
  'It freezes for that long, then carries on by itself. A long garbage collection pause stalls a program the same way. It returns no errors itself, but callers that give up waiting fail or send the same request again.':
    'Congela por esse tempo e depois continua sozinho. Uma pausa longa de garbage collection trava um programa assim. Ele mesmo não devolve erros, mas chamadores que desistem de esperar falham ou mandam a mesma requisição de novo.',
  'Requests that fail': 'Requisições que falham',
  Glitching: 'Com erros',
  Glitch: 'Injetar erros',
  'It stays up, but that share of its answers are errors.':
    'Continua no ar, mas essa parcela das respostas é erro.',
  'Fault to try': 'Falha para testar',
  ', in force': ', em vigor',
  Fix: 'Consertar',
  Connections: 'Conexões',
  ', cut': ', cortada',
  'Crash one': 'Derrubar uma',
  'saved with this run. Reset plays': 'salvas com esta execução. Reiniciar as repete',
  'again at the same moments, and a replay link sends':
    'nos mesmos momentos, e um link de replay as leva',
  'along.': 'junto.',
  'Forget saved faults': 'Esquecer falhas salvas',
  'Cut connection{suffix}': 'Cortar conexão{suffix}',
  Cut: 'Cortar',
  'Cut connection': 'Cortar conexão',
  'Restore{suffix}': 'Restaurar{suffix}',
  Restore: 'Restaurar',
  'More for the connection {named}': 'Mais opções da conexão {named}',
  'Deliver once {named}': 'Entregar uma vez {named}',
  'Deliver once': 'Entregar uma vez',
  'Duplicate {DEFAULT_DUP_RATE} of requests {named}':
    'Duplicar {DEFAULT_DUP_RATE} das requisições {named}',
  'Let answers back {named}': 'Deixar respostas voltarem {named}',
  'Let answers back': 'Deixar respostas voltarem',
  'Cut answers only {named}': 'Cortar só as respostas {named}',
  'Cut answers': 'Cortar respostas',
  'Duplicate delivers': 'Duplicar entrega',
  'of its requests twice. Cut answers lets requests through but loses what comes back. Select the connection itself for more.':
    'das requisições duas vezes. Cortar respostas deixa as requisições passarem, mas perde o que volta. Selecione a conexão para mais opções.',
  'Requests get through.': 'As requisições passam.',
  'Connected.': 'Conectado.',
  'Cut. Nothing crosses this connection until you restore it.':
    'Cortada. Nada atravessa esta conexão até você restaurá-la.',
  'Cut because {cutBy} is cut off from its connections. Fix {cutBy2} to reconnect it.':
    'Cortada porque {cutBy} foi isolado das conexões dele. Conserte {cutBy2} para reconectar.',
  'Cut because a component at one end is cut off from its connections. Fix that component to reconnect it.':
    'Cortada porque um componente em uma ponta foi isolado das conexões. Conserte esse componente para reconectar.',
  'Requests delivered twice': 'Requisições entregues duas vezes',
  'The far end gets that share of requests a second time, the way a network that resends a packet can, and does the work again. Idempotency keys there spot the copy.':
    'O outro lado recebe essa parcela de requisições uma segunda vez, como uma rede que reenvia um pacote pode fazer, e faz o trabalho de novo. Chaves de idempotência lá identificam a cópia.',
  'Cut answers only': 'Cortar só as respostas',
  'Requests still get through and do their work, but the answers never come back.':
    'As requisições ainda passam e fazem o trabalho, mas as respostas nunca voltam.',
  ' The caller has no timeout, so every call that lost its answer stays stuck, even after you let answers back.':
    ' O chamador não tem timeout, então cada chamada que perdeu a resposta fica presa, mesmo depois de você liberar as respostas.',
  ' The caller waits until its timeout gives up, and with retries it does the work a second time.':
    ' O chamador espera até o timeout desistir, e com retries faz o trabalho uma segunda vez.',
  'Losing {lossRate} of the requests sent across it. A caller with retries sends a lost request again.':
    'Perdendo {lossRate} das requisições enviadas por ela. Um chamador com retries reenvia a requisição perdida.',
  'Delivers every request sent across it.': 'Entrega toda requisição enviada por ela.',
  'Requests lost on the way': 'Requisições perdidas no caminho',
  None: 'Nenhuma',
  'Set loss': 'Definir perda',
  'Saved with the design, so it stays after Reset. The component at the other end never sees a lost request.':
    'Salvo com o desenho, então permanece após reiniciar. O componente do outro lado nunca vê uma requisição perdida.',
  'Working normally.': 'Funcionando normalmente.',
  'Crashed at {since}. Every request sent to it fails until you fix it.':
    'Derrubado em {since}. Toda requisição enviada a ele falha até você consertar.',
  'Running {n} slower since {since}. Requests wait longer for it, and the line behind it grows.':
    'Rodando {n} mais lento desde {since}. As requisições esperam mais por ele, e a fila atrás cresce.',
  'Failing {n} of requests since {since}. It stays up, so callers keep sending it work.':
    'Falhando {n} das requisições desde {since}. Continua no ar, então os chamadores seguem mandando trabalho.',
  'Cut off from the network since {since}. Anything sent over its cut connections fails until you fix it, and the connections below show which ones.':
    'Isolado da rede desde {since}. Tudo que for enviado pelas conexões cortadas falha até você consertar; as conexões abaixo mostram quais.',
  'One instance crashed at {since}. The work it held was lost, and the others carry its share with fewer slots until you fix it. If it was the only one, nothing is serving.':
    'Uma instância caiu em {since}. O trabalho que ela tinha se perdeu, e as outras carregam a parte dela com menos slots até você consertar. Se era a única, nada está atendendo.',
  'Restarting since {since}. Every request sent to it fails until it is back at {back}.':
    'Reiniciando desde {since}. Toda requisição enviada a ele falha até ele voltar em {back}.',
  "Stalled since {since}, until {until}. It keeps its work but does none of it, and new requests wait at the door. Callers' timeouts keep running, so they may give up and send the same request again.":
    'Travado desde {since}, até {until}. Mantém o trabalho mas não faz nada dele, e requisições novas esperam na porta. Os timeouts dos chamadores continuam correndo, então eles podem desistir e reenviar a mesma requisição.',
  'Losing every answer back across it since {since}, {n} so far. Requests still get through and do their work.':
    'Perdendo toda resposta de volta por ela desde {since}, {n} até agora. As requisições ainda passam e fazem o trabalho.',
  '{head} The caller has no timeout, so it waits for good, and each request it is waiting on keeps a slot.':
    '{head} O chamador não tem timeout, então espera para sempre, e cada requisição esperada ocupa um slot.',
  '{head} The caller waits until its timeout gives up, and with retries it sends the request again.':
    '{head} O chamador espera até o timeout desistir, e com retries envia a requisição de novo.',
  'Answers get through again, but {calls} still waiting for answers it lost. The caller has no timeout, so they wait for good and each keeps a slot. Crash and fix the caller, or Reset, to free them.':
    'As respostas voltaram a passar, mas {calls} ainda esperando respostas que ela perdeu. O chamador não tem timeout, então essas esperam para sempre e cada uma ocupa um slot. Derrube e conserte o chamador, ou reinicie, para liberá-las.',
  'Delivering {rate} of requests twice since {since}, {n} so far. The second copy does the work again, and nobody hears its answer.':
    'Entregando {rate} das requisições duas vezes desde {since}, {n} até agora. A segunda cópia faz o trabalho de novo, e ninguém ouve a resposta dela.',
  'So are the writes it said were saved but had not written to disk yet.':
    'Também se foram as escritas que ele disse ter salvo mas ainda não tinha gravado em disco.',
  'So are the writes it was holding to save later.':
    'Também se foram as escritas que ele segurava para salvar depois.',
  'So are the jobs waiting in it.': 'Também se foram os jobs esperando nele.',
  'To {to}': 'Para {to}',
  'From {from}': 'De {from}',
};
