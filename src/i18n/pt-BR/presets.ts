export const PRESET_TEXT: Readonly<Record<string, string>> = {
  'Single server': 'Um servidor',
  'Watch the database become the bottleneck': 'Veja o banco virar o gargalo',
  'One service in front of one database. Latency climbs sharply as the database fills up.':
    'Um serviço na frente de um banco de dados. A latência sobe de repente quando o banco enche.',
  'Load balanced': 'Com load balancer',
  'More servers, same database behind them':
    'Mais servidores, o mesmo banco atrás deles',
  'Three servers share the load, but they all still talk to the same database.':
    'Três servidores dividem a carga, mas todos ainda falam com o mesmo banco.',
  'Cache aside': 'Cache aside',
  'What happens when the hit rate falls': 'O que acontece quando o hit rate cai',
  'The cache absorbs most reads. Lower the hit rate and the database takes the whole load.':
    'O cache absorve a maioria das leituras. Baixe o hit rate e o banco recebe a carga inteira.',
  'Async workers': 'Workers assíncronos',
  'A backlog that grows faster than it drains':
    'Um acúmulo que cresce mais rápido do que esvazia',
  'Requests are acknowledged instantly and buffered. Watch the backlog grow when workers fall behind.':
    'As requisições são confirmadas na hora e guardadas num buffer. Veja o acúmulo crescer quando os workers ficam para trás.',
  'Retry storm': 'Retry storm',
  'Retries making an overload worse': 'Retries piorando uma sobrecarga',
  'A short timeout with retries in front of a small database. Retries multiply the load that caused them.':
    'Um timeout curto com retries na frente de um banco pequeno. Os retries multiplicam a carga que os causou.',
  'CDN and origin': 'CDN e origem',
  'How much traffic never reaches you': 'Quanto tráfego nunca chega até você',
  'The CDN answers most requests at the edge, so only a trickle reaches the origin. Drop the hit rate and watch the origin melt.':
    'A CDN responde a maioria das requisições na borda, então só um fio chega à origem. Baixe o hit rate e veja a origem derreter.',
  'Rate limited API': 'API com rate limit',
  'Turning excess away before it queues': 'Recusar o excesso antes que ele faça fila',
  'A limiter refuses excess traffic at the door. It serves slightly less, but what it does serve stays fast instead of queueing.':
    'Um limiter recusa o tráfego excedente na porta. Atende um pouco menos, mas o que atende continua rápido em vez de fazer fila.',
  'Circuit breaker': 'Circuit breaker',
  'Giving a failing dependency room to recover':
    'Dar espaço para uma dependência com falha se recuperar',
  'A breaker watches a failing dependency and stops calling it. Break the payments API and watch the circuit trip, then recover.':
    'Um breaker observa uma dependência com falha e para de chamá-la. Quebre a API de pagamentos e veja o circuito abrir e depois se recuperar.',
  'Reads that scale, and reads that go stale':
    'Leituras que escalam, e leituras que ficam velhas',
  'Replicas scale reads but not writes, and a read can arrive before the write it should have seen.':
    'Réplicas escalam leituras mas não escritas, e uma leitura pode chegar antes da escrita que deveria ter visto.',
  'Sharded database': 'Banco com sharding',
  'One hot key undoing all the partitions': 'Uma hot key desfazendo todas as partições',
  'Four partitions share the load evenly until one key gets hot, and then a single shard melts while the average still looks healthy.':
    'Quatro partições dividem a carga por igual até uma chave esquentar, e aí um único shard derrete enquanto a média ainda parece saudável.',
  'Autoscaling service': 'Serviço com autoscaling',
  'Capacity arriving after it was needed': 'Capacidade chegando depois da hora',
  'Capacity chases the load, but new servers take time to boot, so requests fail in the gap between the two.':
    'A capacidade corre atrás da carga, mas servidores novos levam tempo para iniciar, então requisições falham no intervalo entre os dois.',
  'Multi-region failover': 'Failover entre regiões',
  'What a failover actually costs you': 'Quanto um failover realmente custa',
  'Two regions, one serving. Crash the active one and every request fails until failover lands.':
    'Duas regiões, uma atendendo. Derrube a ativa e toda requisição falha até o failover acontecer.',
  'Full stack': 'Stack completa',
  'Every piece at once, under real load':
    'Todas as peças de uma vez, sob carga de verdade',
  'Every tier at once: edge cache, load balancer, services, cache, shards, and a queue of async work behind it all.':
    'Todas as camadas de uma vez: cache de borda, load balancer, serviços, cache, shards e uma fila de trabalho assíncrono por trás.',
  'The right store for each job, side by side':
    'O banco certo para cada trabalho, lado a lado',
  'Search, vectors, graph, blobs, metrics and an archive tier, each store built for one job. Watch which one saturates first, and which fails without a sound.':
    'Busca, vetores, grafo, blobs, métricas e uma camada de arquivo, cada banco feito para um trabalho. Veja qual satura primeiro e qual falha sem fazer barulho.',
  'Event-driven backend': 'Backend orientado a eventos',
  'Lag, fan-out, cold starts and a cron burst':
    'Lag, fan-out, cold starts e uma rajada de cron',
  'A stream with two consumer groups, a fan-out topic, a websocket tier, a sidecar, a lambda and a cron burst. Watch consumer lag grow, cold starts spike on the quarter-minute, and connections, not requests, run out.':
    'Um stream com dois consumer groups, um tópico de fan-out, uma camada de websocket, um sidecar, uma lambda e uma rajada de cron. Veja o consumer lag crescer, os cold starts subirem a cada quarto de minuto e acabarem as conexões, não as requisições.',
  'Resilient delivery': 'Entrega resiliente',
  'Choosing what fails, and where failures go':
    'Escolher o que falha, e para onde vão as falhas',
  'Failing on purpose: a shedder drops the traffic that matters least, a bulkhead contains a slow dependency, retried deliveries land on a dead letter shelf, and a write-behind buffer trades durability for speed.':
    'Falhar de propósito: um shedder descarta o tráfego que menos importa, um bulkhead isola uma dependência lenta, entregas repetidas vão para a prateleira de dead letter e um buffer write-behind troca durabilidade por velocidade.',
  'Checkout and payments': 'Checkout e pagamentos',
  'Fast, up, and charging some people twice':
    'Rápido, no ar e cobrando algumas pessoas duas vezes',
  'A checkout API calls Payments and an orders database. A slow answer makes the API try again while the first try is still charging, so the dashboards stay green while some customers pay twice.':
    'Uma API de checkout chama o Payments e um banco de pedidos. Uma resposta lenta faz a API tentar de novo enquanto a primeira tentativa ainda está cobrando, então os painéis ficam verdes enquanto alguns clientes pagam duas vezes.',
  'Discord: real-time chat': 'Discord: chat em tempo real',
  'Millions of sockets, and fan-out per message':
    'Milhões de sockets, e fan-out por mensagem',
  'A simplified reconstruction of Discord from their engineering blog; numbers are illustrative. The gateway runs out of connections, not requests; one message fans out to every gateway pod, and at 2x the push tier sheds deliveries the senders never see; make one channel hot and its store shard melts alone. Voice rides its own servers.':
    'Uma reconstrução simplificada do Discord a partir do blog de engenharia deles; os números são ilustrativos. O gateway fica sem conexões, não sem requisições; uma mensagem se espalha para todos os pods do gateway e, em 2x, a camada de push descarta entregas que quem enviou nunca vê; esquente um canal e o shard dele derrete sozinho. A voz roda em servidores próprios.',
  'Uber: ride dispatch': 'Uber: despacho de corridas',
  'Matching riders to drivers, city by city':
    'Unindo passageiros a motoristas, cidade por cidade',
  'A simplified reconstruction of Uber from their published architecture; numbers are illustrative. Driver pings outnumber rider requests 13 to 1 and ride a Kafka-style stream; at 4x the geo consumer lags and dispatch quietly matches on stale positions, while payments fills up and turns trip requests away. Crash the payment processor and the breaker contains it.':
    'Uma reconstrução simplificada da Uber a partir da arquitetura publicada; os números são ilustrativos. Os pings de motoristas superam os pedidos de passageiros em 13 para 1 e vão por um stream no estilo Kafka; em 4x o consumidor de geolocalização atrasa e o despacho passa a casar corridas com posições velhas em silêncio, enquanto o pagamento enche e recusa pedidos de viagem. Derrube o processador de pagamentos e o breaker contém o problema.',
  'Netflix: streaming at scale': 'Netflix: streaming em escala',
  'Almost everything served from the edge': 'Quase tudo servido pela borda',
  'A simplified reconstruction of Netflix from their tech blog; numbers are illustrative. Open Connect appliances inside ISPs serve ~96% of the bytes, so streaming barely touches the cloud; the control plane behind Zuul is where 4x hurts: licensing trips its Hystrix breaker, the recs bulkhead fills, Keystone quietly falls behind, and the encode farm backlog grows while viewers stream on.':
    'Uma reconstrução simplificada da Netflix a partir do blog técnico deles; os números são ilustrativos. Os aparelhos Open Connect dentro dos provedores servem ~96% dos bytes, então o streaming mal toca a nuvem; o plano de controle atrás do Zuul é onde 4x dói: o licenciamento abre o breaker do Hystrix, o bulkhead das recomendações enche, o Keystone fica para trás em silêncio e o acúmulo da fazenda de encoding cresce enquanto os espectadores continuam assistindo.',
  'Spotify: music and discovery': 'Spotify: música e descoberta',
  'A steady catalogue beside a heavy recommender':
    'Um catálogo estável ao lado de um recomendador pesado',
  'A simplified reconstruction of Spotify from their engineering blog; numbers are illustrative. Audio flows from object storage through a CDN, apart from the metadata path. Playlist writes all land on one primary while reads spread across its copies, the event firehose outruns the royalty consumer at 4x, and every 20s the Discover Weekly batch writes the same vector index the home feed reads, so the load on the index jumps on the batch clock.':
    'Uma reconstrução simplificada do Spotify a partir do blog de engenharia deles; os números são ilustrativos. O áudio flui do armazenamento de objetos por uma CDN, separado do caminho dos metadados. As escritas de playlist caem todas em um primary enquanto as leituras se espalham pelas cópias, a torrente de eventos ultrapassa o consumidor de royalties em 4x e, a cada 20s, o lote do Discover Weekly escreve no mesmo índice vetorial que o feed inicial lê, então a carga no índice salta no relógio do lote.',
  'Twitter/X: timeline fan-out': 'Twitter/X: fan-out da timeline',
  'One tweet becoming a hundred thousand writes': 'Um tweet virando cem mil escritas',
  'A simplified reconstruction of the Twitter timeline from Raffi Krikorian\'s "Timelines at Scale" talk; numbers are illustrative. Tweets fan out on write into precomputed timelines, so reads are one cache hit; every 20s a celebrity tweet dumps 200 fanout jobs on the firehose. Past 2x the fanout group never catches up again: reads stay green while timelines quietly go stale, and only the consumer lag tells the truth.':
    'Uma reconstrução simplificada da timeline do Twitter a partir da palestra "Timelines at Scale" de Raffi Krikorian; os números são ilustrativos. Os tweets se espalham na escrita em timelines pré-calculadas, então a leitura é um hit de cache; a cada 20s o tweet de uma celebridade despeja 200 jobs de fan-out. Acima de 2x o grupo de fan-out nunca mais alcança: as leituras ficam verdes enquanto as timelines envelhecem em silêncio, e só o consumer lag conta a verdade.',
  'Stripe: correctness over availability': 'Stripe: correção acima de disponibilidade',
  'Refusing work rather than charging twice':
    'Recusar trabalho em vez de cobrar duas vezes',
  'A simplified reconstruction of Stripe from their published posts on rate limiters, idempotency and the ledger; numbers are illustrative. Duplicate retries answer from the idempotency store, a breaker fails charges fast when the card networks brown out, webhooks redeliver onto a dead-letter shelf, and at 4x the gateway sheds excess charges at the door while dashboards throttle against their replicas. Crash the ledger: charges stop dead, dashboards keep reading, and that ordering is the design.':
    'Uma reconstrução simplificada da Stripe a partir dos textos publicados sobre rate limiters, idempotência e o ledger; os números são ilustrativos. Retries duplicados são respondidos pelo banco de idempotência, um breaker falha cobranças rápido quando as redes de cartão oscilam, webhooks são reentregues até uma prateleira de dead letter e, em 4x, o gateway descarta cobranças excedentes na porta enquanto os painéis são limitados contra as réplicas. Derrube o ledger: as cobranças param de vez, os painéis continuam lendo, e essa ordem é o desenho.',
  'WhatsApp: store and forward': 'WhatsApp: armazenar e encaminhar',
  'Messages that wait instead of failing': 'Mensagens que esperam em vez de falhar',
  "A simplified reconstruction of WhatsApp from Rick Reed's Erlang scaling talks; numbers are illustrative. The chat core is deliberately tiny and nearly idle: one routing hop, then online recipients get pushed and offline ones park in the Mnesia store until they reconnect, so senders essentially cannot fail. At 4x undelivered messages pile up by the hundreds per second with zero errors, and the gateway runs out of held connections, not requests. Watch the queue depth, not the error rate.":
    'Uma reconstrução simplificada do WhatsApp a partir das palestras de Rick Reed sobre escala com Erlang; os números são ilustrativos. O núcleo do chat é propositalmente minúsculo e quase ocioso: um salto de roteamento, e então os destinatários online recebem o push e os offline ficam guardados no Mnesia até reconectarem, então quem envia praticamente não tem como falhar. Em 4x as mensagens não entregues se acumulam às centenas por segundo sem nenhum erro, e o gateway fica sem conexões abertas, não sem requisições. Observe a profundidade da fila, não a taxa de erro.',
  'One server, one database. The database is the smaller of the two: 6 requests at a time at 30ms each, so it runs out near 200 a second. Drag the load past 200 a second and the wait builds there first, not at the API.':
    'Um servidor, um banco. O banco é o menor dos dois: 6 requisições por vez a 30ms cada, então ele se esgota perto de 200 por segundo. Arraste a carga além de 200 por segundo e a espera se forma ali primeiro, não na API.',
  'Three servers share one database. That triples the API capacity and does nothing for the database, which still tops out near 430 a second. Adding servers only helps when the servers were the problem.':
    'Três servidores dividem um banco. Isso triplica a capacidade da API e não faz nada pelo banco, que continua no teto de uns 430 por segundo. Adicionar servidores só ajuda quando os servidores eram o problema.',
  'The database only ever sees the misses. At an 85 percent hit rate it takes about 30 requests a second out of 200. Drag the hit rate down to 0.3 and it is instantly over its 133 a second ceiling, with no change in load at all.':
    'O banco só vê os misses. Com 85 por cento de hit rate ele recebe umas 30 requisições por segundo de 200. Baixe o hit rate para 0,3 e ele passa na hora do teto de 133 por segundo, sem nenhuma mudança na carga.',
  'The workers drain 200 a second. Push the load past that and the client still gets an instant yes, because the queue is absorbing the difference. Nothing looks wrong until the queue fills, so the graph to watch is the queue depth, not the error rate.':
    'Os workers esvaziam 200 por segundo. Passe disso e o cliente ainda recebe um sim na hora, porque a fila absorve a diferença. Nada parece errado até a fila encher, então o gráfico a observar é a profundidade da fila, não a taxa de erro.',
  'The database handles 100 a second. Once waiting passes the 250ms timeout on the API, every request starts trying three times, so the load triples onto a database that was already full. It is steady at 80 a second. Push to 85 and it can tip over and lose most of its traffic; by 95 almost none gets through.':
    'O banco aguenta 100 por segundo. Quando a espera passa do timeout de 250ms da API, cada requisição começa a tentar três vezes, então a carga triplica sobre um banco que já estava cheio. É estável a 80 por segundo. Vá a 85 e ele pode virar e perder a maior parte do tráfego; em 95 quase nada passa.',
  'The origin only ever sees what the cache misses. It handles 120 a second, and the cache is currently hiding 90 percent of the traffic from it. Drag the hit rate down and the origin gets a load nobody ever sized it for.':
    'A origem só vê o que o cache não acerta. Ela aguenta 120 por segundo, e o cache hoje esconde dela 90 por cento do tráfego. Baixe o hit rate e a origem recebe uma carga para a qual ninguém a dimensionou.',
  'The limiter does not add capacity. It refuses some requests quickly so the rest are answered quickly: at 600 offered it serves 200 at 36ms, where removing it serves 240 at 235ms. Saying no fast is what buys the predictable wait.':
    'O limiter não soma capacidade. Ele recusa algumas requisições rápido para as outras serem respondidas rápido: com 600 oferecidas ele atende 200 em 36ms, enquanto sem ele atende 240 em 235ms. Dizer não rápido é o que compra a espera previsível.',
  'Select the payments API and press Crash in the inspector. Once half the calls in a four second window fail, the breaker opens and the rest fail in microseconds instead of waiting out a timeout. After three seconds it lets a few test calls through, and closes again only if they succeed.':
    'Selecione a API de pagamentos e aperte Derrubar no inspector. Quando metade das chamadas em uma janela de quatro segundos falha, o breaker abre e o resto falha em microssegundos em vez de esperar o timeout. Depois de três segundos ele deixa passar algumas chamadas de teste e só fecha se derem certo.',
  'Copies give you read capacity and nothing else: 600 reads a second across three of them, but still only 200 writes against the one primary. Adding copies fixes one of those and does nothing at all for the other.':
    'Cópias dão capacidade de leitura e nada mais: 600 leituras por segundo entre três delas, mas ainda só 200 escritas no único primary. Adicionar cópias resolve uma coisa e não faz nada pela outra.',
  'Four shards carry 160 a second each. Push the hot key share to 0.8 and one shard alone is offered 320 against its own 160, so it pins and sheds while the utilisation meter, an average across all four, still looks comfortable.':
    'Quatro shards levam 160 por segundo cada. Leve a parcela da hot key a 0,8 e um shard sozinho recebe 320 contra os 160 dele, então trava no máximo e descarta enquanto o medidor de utilização, uma média dos quatro, ainda parece confortável.',
  'Raise the load and capacity does not follow. The controller waits out three seconds of cooldown, decides, and the new machines take four more to boot. Requests fail in that gap, and the gap is the point: an autoscaler lags, it does not shield.':
    'Aumente a carga e a capacidade não acompanha. O controlador espera três segundos de cooldown, decide, e as máquinas novas levam mais quatro para iniciar. Requisições falham nesse intervalo, e o intervalo é o ponto: um autoscaler chega atrasado, não protege.',
  'United States, taking traffic': 'Estados Unidos, recebendo tráfego',
  'Europe, idle until it is needed': 'Europa, parada até ser necessária',
  'Crash the US API. For five seconds every request fails while the router notices, then Europe picks it all up. Only one region takes traffic at a time, so this pair buys you survival, not extra capacity: at 4x the active region melts while the standby sits at zero.':
    'Derrube a API dos EUA. Por cinco segundos toda requisição falha enquanto o roteador percebe, depois a Europa assume tudo. Só uma região recebe tráfego por vez, então esse par compra sobrevivência, não capacidade extra: em 4x a região ativa derrete enquanto o standby fica em zero.',
  'Answered while you wait': 'Respondido enquanto você espera',
  'Answered later': 'Respondido depois',
  'Two thirds of the traffic never gets past the edge cache. Only the misses reach anything below, which is why everything behind it looks so lightly loaded at rest.':
    'Dois terços do tráfego nunca passam do cache de borda. Só os misses chegam ao que está abaixo, e por isso tudo atrás dele parece tão folgado em repouso.',
  "Take the load to 4x and watch the job queue. The workers fall behind and for a few seconds the queue swallows the excess, so the client is still told everything is fine. Then its 5000 places fill, and the errors the client sees come from there, while the sharded store's busiest partition is maxed out but turns almost nothing away.":
    'Leve a carga a 4x e observe a fila de jobs. Os workers ficam para trás e por alguns segundos a fila engole o excesso, então o cliente ainda ouve que está tudo bem. Então os 5000 lugares dela enchem, e os erros que o cliente vê vêm daí, enquanto a partição mais ocupada do banco com sharding está no máximo mas quase não recusa nada.',
  'A different store for each question': 'Um banco diferente para cada pergunta',
  'Moving old data somewhere cheaper':
    'Movendo dados antigos para um lugar mais barato',
  'One general purpose database would do all of this badly. A text index, a vector index and a graph each answer a question the others are slow at, and the price is four stores to run instead of one.':
    'Um único banco de uso geral faria tudo isso mal. Um índice de texto, um índice vetorial e um grafo respondem cada um uma pergunta em que os outros são lentos, e o preço é operar quatro bancos em vez de um.',
  'Take the load to 4x. The vector index saturates and the client sees the errors immediately. The archive path saturates too and says nothing: the batch client is still acked while cold storage turns restores away behind the queue.':
    'Leve a carga a 4x. O índice vetorial satura e o cliente vê os erros na hora. O caminho de arquivo também satura e não diz nada: o cliente em lote ainda recebe ack enquanto o armazenamento frio recusa restaurações atrás da fila.',
  'Cold storage is slow on purpose, seconds per restore, because almost nothing is ever read back. Paying for fast storage you never read is the mistake this avoids.':
    'O armazenamento frio é lento de propósito, segundos por restauração, porque quase nada é lido de volta. Pagar por armazenamento rápido que você nunca lê é o erro que isso evita.',
  'Everything on the left is a caller waiting for an answer. Everything on the right runs after that answer was already sent.':
    'Tudo à esquerda é alguém esperando uma resposta. Tudo à direita roda depois que a resposta já foi enviada.',
  'One event becomes five pieces of work here, each read by its own consumer. Turn the load up to 2x and watch the audit log and the search indexer: the audit log runs out of room and drops messages, and the indexer falls further behind the stream, while billing, push and metrics keep up. Nobody calling the API sees a thing.':
    'Um evento vira cinco trabalhos aqui, cada um lido pelo próprio consumidor. Suba a carga para 2x e observe o log de auditoria e o indexador de busca: o log fica sem espaço e descarta mensagens, e o indexador fica cada vez mais atrás do stream, enquanto cobrança, push e métricas acompanham. Ninguém que chama a API percebe nada.',
  'The report function starts cold. The first call after a quiet spell pays 350ms of startup, then stays warm for ten seconds. Watch the first burst after the timer fires.':
    'A função de relatório começa fria. A primeira chamada depois de um período calmo paga 350ms de inicialização e depois fica quente por dez segundos. Observe a primeira rajada depois que o timer dispara.',
  'Failing on purpose, not by surprise': 'Falhar de propósito, não de surpresa',
  'Work that can wait': 'Trabalho que pode esperar',
  'At 4x the shedder drops the traffic marked best effort first, to protect the rest. Choosing what to drop beats letting a queue choose for you.':
    'Em 4x o shedder descarta primeiro o tráfego marcado como best effort, para proteger o resto. Escolher o que descartar é melhor que deixar a fila escolher por você.',
  "Select recommendations and press Slow in the inspector. The bulkhead in front fills within one round trip, and after that the extra calls fail in microseconds instead of queueing. One slow feature stops being everyone else's problem.":
    'Selecione as recomendações e aperte Deixar lento no inspector. O bulkhead na frente enche em um ida e volta, e depois disso as chamadas extras falham em microssegundos em vez de fazer fila. Uma função lenta deixa de ser problema de todo mundo.',
  'The write cache acks in about a millisecond and flushes 200ms later, so roughly 50 rows are always acknowledged but not yet stored. Crash it and exactly that many writes are gone.':
    'O cache de escrita confirma em cerca de um milissegundo e grava 200ms depois, então umas 50 linhas estão sempre confirmadas mas ainda não armazenadas. Derrube-o e exatamente essas escritas se vão.',
  'The transcoders drain about 3.3 jobs a second against 3 arriving, so they are already 90 percent busy at rest. Turn the load up and the backlog grows about 9 jobs every second and never drains on its own. Raise the number of instances to fix it.':
    'Os transcoders esvaziam uns 3,3 jobs por segundo contra 3 chegando, então já estão 90 por cento ocupados em repouso. Suba a carga e o acúmulo cresce uns 9 jobs por segundo e nunca esvazia sozinho. Aumente o número de instâncias para resolver.',
  'Every call that finishes at Payments charges a card. The API gives Payments 300ms, then tries again while the first try is still running, and that one charges too. Open Can you break it? and ask that nobody pays twice. Push the load to 3x and it is broken with no faults at all, while the error chart barely moves.':
    'Toda chamada que termina no Payments cobra um cartão. A API dá 300ms ao Payments e tenta de novo enquanto a primeira tentativa ainda roda, e essa também cobra. Abra "Consegue quebrar?" e peça que ninguém pague duas vezes. Suba a carga para 3x e está quebrado sem nenhuma falha, enquanto o gráfico de erros mal se mexe.',
  'Holding the sockets open': 'Segurando os sockets abertos',
  'Writing a message': 'Escrevendo uma mensagem',
  'Pushing it out': 'Enviando para todos',
  'Indexed later, off to the side': 'Indexado depois, ao lado',
  Attachments: 'Anexos',
  'Voice, on its own hardware': 'Voz, em hardware próprio',
  'The gateway counts open connections, not requests. 30 new a second, each held for 40 seconds, is 1200 sockets against a ceiling of 1600. Double the load and it starts refusing connections outright.':
    'O gateway conta conexões abertas, não requisições. 30 novas por segundo, cada uma aberta por 40 segundos, são 1200 sockets contra um teto de 1600. Dobre a carga e ele começa a recusar conexões.',
  'Drag the message rate up and watch the push servers. One message becomes one delivery per pod, and each pod can only do about 130 a second. Past that, members stop seeing messages while the senders see no errors at all. That silence is what makes fan-out hard.':
    'Aumente a taxa de mensagens e observe os servidores de push. Uma mensagem vira uma entrega por pod, e cada pod faz só uns 130 por segundo. Passando disso, os membros deixam de ver mensagens enquanto quem envia não vê erro nenhum. Esse silêncio é o que torna o fan-out difícil.',
  'Messages are split across six channel shards. Give the message store a hot key and one busy channel takes far more than its share, so that shard melts while the average still looks healthy.':
    'As mensagens são divididas em seis shards de canal. Dê uma hot key ao banco de mensagens e um canal movimentado recebe muito mais que a parte dele, então aquele shard derrete enquanto a média ainda parece saudável.',
  'Voice runs on its own servers and never touches the text path, so chat can be on fire while calls stay up.':
    'A voz roda em servidores próprios e nunca toca o caminho do texto, então o chat pode estar pegando fogo enquanto as chamadas continuam no ar.',
  'Finding a driver': 'Encontrando um motorista',
  'The trip, and getting paid': 'A viagem, e o pagamento',
  'Where the drivers are, updated constantly':
    'Onde estão os motoristas, atualizado o tempo todo',
  'One rider request touches four services before an offer comes back. The slowest of them sets the wait, so a match happens at the speed of the weakest link here.':
    'Um pedido de passageiro passa por quatro serviços antes de voltar uma oferta. O mais lento define a espera, então a combinação acontece na velocidade do elo mais fraco.',
  'Drag the load to 4x and watch payments. Each charge takes 200ms and only four run at once, so it tops out near 20 a second and the extra trip requests are turned away. The breaker in front opens once half its calls fail. At 4x about a third do, so it trips only now and then. Crash payments to watch it open and fail fast.':
    'Arraste a carga para 4x e observe o pagamento. Cada cobrança leva 200ms e só quatro rodam de uma vez, então o teto é perto de 20 por segundo e os pedidos de viagem extras são recusados. O breaker na frente abre quando metade das chamadas falha. Em 4x cerca de um terço falha, então ele abre só de vez em quando. Derrube o pagamento para vê-lo abrir e falhar rápido.',
  'The location index is split by map cell. Give it a hot key and the whole city crowds into one cell, so that one shard saturates while the rest sit idle.':
    'O índice de localização é dividido por célula do mapa. Dê a ele uma hot key e a cidade inteira se amontoa numa célula, então aquele shard satura enquanto os outros ficam parados.',
  '400 driver pings a second go onto one stream, and three readers consume it on their own clocks. If the map updater falls behind, dispatch quietly matches on stale positions and nothing on the rider path shows an error.':
    '400 pings de motoristas por segundo vão para um stream, e três leitores o consomem cada um no seu ritmo. Se o atualizador do mapa ficar para trás, o despacho passa a usar posições velhas em silêncio, e nada no caminho do passageiro mostra erro.',
  'Moving the video': 'Movendo o vídeo',
  'Where API calls arrive': 'Onde chegam as chamadas de API',
  'Starting a stream': 'Começando um stream',
  'Browsing, kept separate': 'Navegação, mantida separada',
  '1500 requests a second of video, and 240 of everything else. The video almost never reaches Netflix: the edge cache answers 96 percent of it from inside your ISP.':
    '1500 requisições de vídeo por segundo e 240 de todo o resto. O vídeo quase nunca chega à Netflix: o cache de borda responde 96 por cento de dentro do seu provedor.',
  'Encoding is slow and that is fine. Jobs wait in a queue and nobody is watching a spinner, so seconds here cost nothing.':
    'O encoding é lento e tudo bem. Os jobs esperam numa fila e ninguém está olhando um spinner, então segundos aqui não custam nada.',
  'The bottleneck is the licence service, not the video. It has 5 slots at 18ms, so it runs out at about 280 requests a second. Raise the load and watch it fill before anything else does.':
    'O gargalo é o serviço de licença, não o vídeo. Ele tem 5 slots a 18ms, então se esgota em cerca de 280 requisições por segundo. Aumente a carga e veja-o encher antes de qualquer outra coisa.',
  'The breaker in front of it is what stops one slow service from holding every request open. Trip it and playback fails fast instead of hanging.':
    'O breaker na frente dele é o que impede um serviço lento de segurar todas as requisições. Abra-o e a reprodução falha rápido em vez de travar.',
  'Recommendations sit behind a bulkhead, so if they get slow the play path is untouched. Browsing breaking is survivable; playback breaking is not.':
    'As recomendações ficam atrás de um bulkhead, então se ficarem lentas o caminho do play não é afetado. Navegação quebrada dá para sobreviver; reprodução quebrada, não.',
  'Playing the music': 'Tocando a música',
  'Everything else the app asks for': 'Todo o resto que o app pede',
  'Recomputing recommendations offline': 'Recalculando recomendações offline',
  'What was played, counted twice': 'O que foi tocado, contado duas vezes',
  'Audio and everything else are separate systems. 1100 song fetches a second go to a cache near the listener, but a music catalogue has a long tail, so nearly one in five still reaches storage.':
    'Áudio e todo o resto são sistemas separados. 1100 buscas de música por segundo vão para um cache perto do ouvinte, mas um catálogo de música tem cauda longa, então quase uma em cinco ainda chega ao armazenamento.',
  'Adding a song is a write, and writes only go to the one main copy of the playlist store. It manages about 100 a second, and its three read copies only help reads. Reads also run up to 150ms behind, so a song you just added can be missing when the playlist loads back.':
    'Adicionar uma música é uma escrita, e escritas vão só para a cópia principal do banco de playlists. Ele faz umas 100 por segundo, e as três cópias de leitura só ajudam leituras. As leituras também ficam até 150ms atrás, então uma música recém-adicionada pode faltar quando a playlist recarrega.',
  'Watch the taste vectors. Every 20 seconds the recommendation batch writes into the same index the home feed reads from, and the index jumps from about 15 to nearly 90 percent busy for a second. There is room to spare, so the slowest requests on the feed barely move.':
    'Observe os vetores de gosto. A cada 20 segundos o lote de recomendação escreve no mesmo índice que o feed inicial lê, e o índice salta de uns 15 para quase 90 por cento de ocupação por um segundo. Há folga, então as requisições mais lentas do feed mal se mexem.',
  'Two readers share one event stream. Turn the load up and the royalty job cannot keep up while the analytics store beside it does fine. Royalty falls behind silently, and eventually the oldest events expire before it reaches them.':
    'Dois leitores dividem um stream de eventos. Suba a carga e o job de royalties não acompanha enquanto o banco de analytics ao lado vai bem. O royalties fica para trás em silêncio, e os eventos mais antigos acabam expirando antes de ele chegar neles.',
  'Reading a timeline': 'Lendo uma timeline',
  'Writing one, which costs far more': 'Escrevendo uma, o que custa muito mais',
  'Reading a timeline is cheap because the answer was written in advance. 300 reads a second are almost all served straight from cache; only a miss goes back to look up who you follow and rebuild it.':
    'Ler uma timeline é barato porque a resposta foi escrita antes. Quase todas as 300 leituras por segundo saem direto do cache; só um miss volta para ver quem você segue e reconstruir.',
  'Turn the load up to 2x and watch the fan-out workers. One tweet means one insert into every follower timeline, about 120ms each, and only eight run at once. They fall behind and never catch up, so timelines go stale while every read still comes back fast and green.':
    'Suba a carga para 2x e observe os workers de fan-out. Um tweet significa uma inserção na timeline de cada seguidor, uns 120ms cada, e só oito rodam de uma vez. Eles ficam para trás e nunca alcançam, então as timelines envelhecem enquanto toda leitura volta rápida e verde.',
  'Every 20 seconds a famous account tweets, and that one tweet becomes 200 fan-out jobs at once. This is why very large accounts get handled differently from everyone else.':
    'A cada 20 segundos uma conta famosa tuíta, e esse único tweet vira 200 jobs de fan-out de uma vez. É por isso que contas muito grandes são tratadas de forma diferente.',
  'Taking one payment': 'Recebendo um pagamento',
  'What happens after the money moves': 'O que acontece depois que o dinheiro se move',
  'Reading the money back out': 'Lendo o dinheiro de volta',
  'A payment is the one thing you must never do twice. Each charge carries a key, and a retry of a charge already made gets the stored answer back instead of a second charge.':
    'Um pagamento é a única coisa que você nunca deve fazer duas vezes. Cada cobrança leva uma chave, e o retry de uma cobrança já feita recebe a resposta guardada em vez de uma segunda cobrança.',
  'Select the card networks and press Glitch in the inspector. The breaker beside them opens, and charges start failing immediately instead of hanging. A payment that fails cleanly can be retried; one left in the air while a slow network times out is the one nobody can account for.':
    'Selecione as redes de cartão e aperte Injetar erros no inspector. O breaker ao lado abre, e as cobranças passam a falhar na hora em vez de travar. Um pagamento que falha limpo pode ser repetido; o que fica no ar enquanto uma rede lenta dá timeout é o que ninguém consegue explicar.',
  'Dashboards read copies of the ledger, behind their own limit. Someone loading a big report can never make a payment wait, because the two never share a queue.':
    'Os painéis leem cópias do ledger, atrás de um limite próprio. Alguém carregando um relatório grande nunca faz um pagamento esperar, porque os dois nunca dividem uma fila.',
  'Keeping phones connected': 'Mantendo os celulares conectados',
  'Sending a message, or parking it': 'Enviando uma mensagem, ou guardando',
  'Photos and video, on their own path': 'Fotos e vídeos, em caminho próprio',
  'What runs out here is open connections, not requests. 45 phones connect a second and each holds on for 30 seconds, filling 1350 of the 1800 slots. This box is run deliberately hot, because connections were the entire cost of the system.':
    'O que acaba aqui são as conexões abertas, não as requisições. 45 celulares conectam por segundo e cada um fica 30 segundos, ocupando 1350 dos 1800 slots. Essa caixa roda quente de propósito, porque as conexões eram todo o custo do sistema.',
  'The router does almost nothing per message: it cannot even read them. At 400 a second it is about one percent busy. Simple and small beat big here, and that was the point.':
    'O roteador quase não faz nada por mensagem: nem consegue lê-las. A 400 por segundo ele está cerca de um por cento ocupado. Simples e pequeno venceu grande aqui, e essa era a ideia.',
  'Turn the load up to 4x and watch the offline store, not the error rate. A message to a phone that is not online parks here until it reconnects, so senders keep succeeding while undelivered messages pile up by the hundreds a second.':
    'Suba a carga para 4x e observe o banco offline, não a taxa de erro. Uma mensagem para um celular que não está online fica guardada até ele reconectar, então quem envia continua tendo sucesso enquanto as não entregues se acumulam às centenas por segundo.',
  'Photos and video ride a separate path and never touch the chat core, so a media outage leaves messaging alone.':
    'Fotos e vídeos vão por um caminho separado e nunca tocam o núcleo do chat, então uma queda de mídia deixa as mensagens em paz.',
};
