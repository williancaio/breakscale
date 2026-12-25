export const INCIDENT_TEXT: Readonly<Record<string, string>> = {
  'S3 goes down in one region': 'O S3 cai em uma região',
  'One mistyped command takes storage offline':
    'Um comando digitado errado tira o armazenamento do ar',
  'The real outage lasted hours. Here S3 is down from 20s to 50s.':
    'A queda real durou horas. Aqui o S3 fica fora de 20s a 50s.',
  "An engineer ran a command from a standard playbook to remove a few servers used by S3's billing process.":
    'Um engenheiro rodou um comando de um procedimento padrão para remover alguns servidores usados pelo processo de cobrança do S3.',
  'One input was typed wrong, and far more servers were removed, including ones two core S3 systems depended on.':
    'Um parâmetro foi digitado errado, e muito mais servidores foram removidos, incluindo alguns de que dois sistemas centrais do S3 dependiam.',
  'Both had to restart fully, and S3 in the region could not serve requests until they did.':
    'Os dois precisaram reiniciar por completo, e o S3 na região não atendeu requisições até isso acontecer.',
  'The restart took longer than expected, partly because these systems had not been fully restarted in the bigger regions for years.':
    'O reinício demorou mais que o esperado, em parte porque esses sistemas não eram reiniciados por completo nas regiões maiores havia anos.',
  'Services built on S3 failed too, and AWS could not update its own status page because its console relied on S3.':
    'Serviços construídos sobre o S3 também falharam, e a AWS não conseguia atualizar a própria página de status porque o console dela dependia do S3.',
  'AWS changed the tool to remove capacity more slowly and never below a safe minimum, and moved the status console to run across several regions.':
    'A AWS mudou a ferramenta para remover capacidade mais devagar e nunca abaixo de um mínimo seguro, e fez o console de status rodar em várias regiões.',
  'A normal day. The apps and the status console both keep their data in S3.':
    'Um dia normal. Os apps e o console de status guardam dados no S3.',
  'The mistyped command removes the servers S3 needs, and S3 stops answering.':
    'O comando errado remove os servidores de que o S3 precisa, e o S3 para de responder.',
  'Everything that keeps data here fails, the status page included.':
    'Tudo que guarda dados aqui falha, inclusive a página de status.',
  'S3 is back. In the real outage, the restart took hours.':
    'O S3 voltou. Na queda real, o reinício levou horas.',
  'Keep the status page up': 'Mantenha a página de status no ar',
  'At 20s, S3 in this region goes down for 30 seconds. The apps that keep their data there will fail, and that is not yours to fix. The status page is how everyone finds out what is wrong, so it has to keep working. Lose no more than 15 in 100 status updates, and keep the slowest 1 in 100 within 500ms.':
    'Aos 20s, o S3 nesta região cai por 30 segundos. Os apps que guardam dados lá vão falhar, e consertar isso não é com você. A página de status é como todos descobrem o que há de errado, então precisa continuar funcionando. Perca no máximo 15 em 100 atualizações de status e mantenha a mais lenta em cada 100 em até 500ms.',
  'The status console failed for the same reason everything else did: it depended on the thing that was broken. A second region only helps if something switches to it, and switching takes a few seconds, which is where the lost updates came from. AWS made the same change after the real outage and moved its status console to run across several regions.':
    'O console de status falhou pelo mesmo motivo de todo o resto: dependia do que estava quebrado. Uma segunda região só ajuda se algo trocar para ela, e a troca leva alguns segundos, de onde vieram as atualizações perdidas. A AWS fez a mesma mudança depois da queda real e passou o console de status para várias regiões.',
  'A bigger S3 does not help when S3 is the part that is down.':
    'Um S3 maior não ajuda quando o S3 é a parte que caiu.',
  'The status console only knows one place to keep its data. While that place is down, where else could it go?':
    'O console de status só conhece um lugar para guardar os dados. Enquanto esse lugar está fora, para onde mais ele poderia ir?',
  'Look for a component that sends requests to another region when the first one stops answering.':
    'Procure um componente que mande as requisições para outra região quando a primeira para de responder.',
  'A firewall rule takes down the edge': 'Uma regra de firewall derruba a borda',
  'A bad rule reaches every server in seconds':
    'Uma regra ruim chega a todos os servidores em segundos',
  'The real outage lasted 27 minutes. Here the rule runs from 20s to 45s, and how much slower it makes each request is a number picked for the model.':
    'A queda real durou 27 minutos. Aqui a regra roda de 20s a 45s, e o quanto ela deixa cada requisição mais lenta é um número escolhido para o modelo.',
  'Cloudflare shipped a new firewall rule in a mode meant only to watch traffic, but the rule still ran on every request.':
    'A Cloudflare publicou uma regra nova de firewall em um modo feito só para observar o tráfego, mas a regra ainda rodava em toda requisição.',
  'Its regular expression could backtrack enormously, and it used up the processors on every core serving web traffic, worldwide, within seconds.':
    'A expressão regular dela podia fazer backtracking enorme, e esgotou os processadores de todos os núcleos que atendiam tráfego web, no mundo todo, em segundos.',
  'Visitors to every Cloudflare site got 502 errors, and customers could not reach the Dashboard or API, because those also go through the edge.':
    'Visitantes de todos os sites da Cloudflare receberam erros 502, e os clientes não conseguiam acessar o Dashboard nem a API, porque eles também passam pela borda.',
  'Engineers turned the firewall off everywhere, and traffic was back to normal two minutes later, 27 minutes after the outage began.':
    'Os engenheiros desligaram o firewall em todo lugar, e o tráfego voltou ao normal dois minutos depois, 27 minutos após o início da queda.',
  'Cloudflare restored a processor protection a refactor had removed and moved rule changes to staged rollouts.':
    'A Cloudflare restaurou uma proteção de processador que uma refatoração tinha removido e passou a publicar mudanças de regra em etapas.',
  'A normal day. Every request, the dashboard included, goes through the edge servers.':
    'Um dia normal. Toda requisição, inclusive as do painel, passa pelos servidores de borda.',
  'The new rule reaches every edge server at once. In this model each request now takes 50 times as long.':
    'A regra nova chega a todos os servidores de borda de uma vez. Neste modelo, cada requisição agora leva 50 vezes mais.',
  'The edge servers are full. Visitors and dashboard users all get errors.':
    'Os servidores de borda estão cheios. Visitantes e usuários do painel recebem erros.',
  'The firewall is turned off everywhere. The edge works through the line that built up.':
    'O firewall é desligado em todo lugar. A borda processa a fila que se formou.',
  'Back to normal.': 'De volta ao normal.',
  'Roll it out in stages': 'Publique em etapas',
  "At 20s, the bad rule lands on the Edge servers and makes each request there 50 times slower until 45s. Cloudflare's fix was to roll out rules in stages, so a bad one reaches only part of the network first. Here the rule lands only on the group called Edge servers, whatever else you add. Lose no more than 2 in 100 requests, and keep the slowest 1 in 100 within 400ms. You can add up to 24 slots.":
    'Aos 20s, a regra ruim cai nos servidores de Edge e deixa cada requisição lá 50 vezes mais lenta até 45s. A solução da Cloudflare foi publicar regras em etapas, para uma ruim atingir só parte da rede primeiro. Aqui a regra cai só no grupo chamado Edge servers, não importa o que você adicione. Perca no máximo 2 em 100 requisições e mantenha a mais lenta em cada 100 em até 400ms. Você pode adicionar até 24 slots.',
  'With the edge split into groups, the bad rule only reached the first one, and the traffic router sent requests to the groups that still had room. That is a staged rollout: a change goes to a small part first, so a bad one hurts some requests instead of all of them. The smaller the first stage, the less it can break.':
    'Com a borda dividida em grupos, a regra ruim só atingiu o primeiro, e o roteador de tráfego mandou as requisições para os grupos que ainda tinham espaço. Isso é uma publicação em etapas: a mudança vai primeiro para uma parte pequena, então uma ruim prejudica algumas requisições em vez de todas. Quanto menor a primeira etapa, menos ela consegue quebrar.',
  'Right now every request goes through the one group the rule lands on.':
    'Agora toda requisição passa pelo único grupo em que a regra cai.',
  'The traffic router can spread requests over more than one group of servers.':
    'O roteador de tráfego pode distribuir as requisições entre mais de um grupo de servidores.',
  'Look at the Edge servers. What if they were only the first stage, and the rest of the edge did not have the rule yet?':
    'Olhe os servidores de borda. E se eles fossem só a primeira etapa, e o resto da borda ainda não tivesse a regra?',
  'Retries keep a network down': 'Retries mantêm uma rede fora do ar',
  'Clients that did not back off': 'Clientes que não recuaram',
  "In the real event the trigger was a surge of connection activity. Here it is the devices slowing to half speed from 15s to 20s, and the numbers are the model's.":
    'No evento real o gatilho foi um surto de atividade de conexões. Aqui são os dispositivos caindo para metade da velocidade de 15s a 20s, e os números são do modelo.',
  "An automated job that adds capacity triggered a surge of connections inside AWS's network.":
    'Um job automático que aumenta capacidade disparou um surto de conexões dentro da rede da AWS.',
  "The devices linking AWS's internal network to its main one were overwhelmed, and calls through them slowed and failed.":
    'Os dispositivos que ligam a rede interna da AWS à principal ficaram sobrecarregados, e as chamadas por eles ficaram lentas e falharam.',
  'Clients answered with even more connection attempts and retries, which kept the devices congested for hours.':
    'Os clientes responderam com ainda mais tentativas de conexão e retries, o que manteve os dispositivos congestionados por horas.',
  'A latent bug meant those clients did not back off the way they were designed to.':
    'Um bug latente fazia esses clientes não recuarem como foram projetados para fazer.',
  'AWS turned off the scaling job and committed to fixing the clients so they back off properly.':
    'A AWS desligou o job de escala e se comprometeu a consertar os clientes para recuarem direito.',
  'A normal day. Services call through the network devices, and try again twice when a call takes over 250ms.':
    'Um dia normal. Os serviços chamam através dos dispositivos de rede e tentam mais duas vezes quando uma chamada passa de 250ms.',
  'A surge slows the devices to half speed. Calls start taking too long, and each one is tried again.':
    'Um surto deixa os dispositivos com metade da velocidade. As chamadas começam a demorar demais, e cada uma é repetida.',
  'The devices are back to full speed, but every call now arrives three times.':
    'Os dispositivos voltaram à velocidade normal, mas cada chamada agora chega três vezes.',
  'Still down. The trigger is gone, and the retries alone keep the devices full.':
    'Ainda fora. O gatilho sumiu, e só os retries mantêm os dispositivos cheios.',
  'Make it come back': 'Faça voltar',
  "At 15s, the network devices slow to half speed for 5 seconds. Calls will fail while they are slow, and that is fine. Last time, everything stayed down long after the devices recovered. Make sure it comes back: from 30 seconds in, lose no more than 1 in 100 requests, and keep the slowest 1 in 100 within 250ms. You can't add slots, and the lines stay the length they are.":
    'Aos 15s, os dispositivos de rede caem para metade da velocidade por 5 segundos. Chamadas vão falhar enquanto estão lentos, e tudo bem. Da última vez, tudo ficou fora muito depois de os dispositivos se recuperarem. Garanta que volte: a partir dos 30 segundos, perca no máximo 1 em 100 requisições e mantenha a mais lenta em cada 100 em até 250ms. Você não pode adicionar slots, e as filas mantêm o tamanho que têm.',
  'Each slow call was tried three times, so the load on the devices tripled the moment they slowed, and stayed that way after they recovered. Retrying less, or waiting longer than a slow answer takes, lets the devices catch up. The real fix was the same idea: clients that back off properly, so retries ease off instead of piling on.':
    'Cada chamada lenta era tentada três vezes, então a carga nos dispositivos triplicou quando ficaram lentos e continuou assim depois de se recuperarem. Repetir menos, ou esperar mais do que uma resposta lenta leva, deixa os dispositivos alcançarem. A solução real foi a mesma ideia: clientes que recuam direito, para os retries diminuírem em vez de se acumularem.',
  'The devices are back to full speed at 20s. Watch what the services making calls do after that.':
    'Os dispositivos voltam à velocidade normal aos 20s. Veja o que os serviços que chamam fazem depois disso.',
  'Compare how many requests a second the clients send with how many reach the devices.':
    'Compare quantas requisições por segundo os clientes enviam com quantas chegam aos dispositivos.',
  'Look at what the services making calls do when a call takes too long.':
    'Veja o que os serviços que chamam fazem quando uma chamada demora demais.',
  'An exchange loses its only zone': 'Uma exchange perde sua única zona',
  'No automatic way to fail over': 'Sem failover automático',
  'Here the five nodes are one box, and losing quorum is drawn as it stopping at 20s. Trading was halted from 7:48 PM to 3:49 AM. A separate Kafka problem that blocked quotes is left out.':
    'Aqui os cinco nós são uma caixa só, e a perda de quórum é desenhada como ela parando aos 20s. A negociação ficou parada das 19h48 às 3h49. Um problema separado no Kafka que bloqueou cotações ficou de fora.',
  'Several chiller units failed at once in one AWS data hall, and the servers there shut down to protect themselves.':
    'Várias unidades de refrigeração falharam de uma vez em um salão de um data center da AWS, e os servidores lá desligaram para se proteger.',
  "Coinbase's matching engine ran as a five-node cluster kept together in that one zone, on purpose, because its nodes could not afford the delay of talking across zones.":
    'O motor de ordens da Coinbase rodava como um cluster de cinco nós mantido junto nessa única zona, de propósito, porque os nós não podiam pagar o atraso de conversar entre zonas.',
  'Nearly all trading stopped. Then three of the five nodes went down, and the cluster lost quorum, so the two left could not carry on.':
    'Quase toda a negociação parou. Então três dos cinco nós caíram, e o cluster perdeu o quórum, de modo que os dois restantes não puderam continuar.',
  'There was no automated way to fail over to another zone, and restarting took an emergency code change, because the engine assumed at startup it could find all five nodes.':
    'Não havia failover automático para outra zona, e reiniciar exigiu uma mudança emergencial de código, porque o motor presumia na inicialização que encontraria os cinco nós.',
  'Markets reopened in stages, first only for cancelling orders, and full trading was back at 3:49 AM.':
    'Os mercados reabriram em etapas, primeiro só para cancelar ordens, e a negociação completa voltou às 3h49.',
  'Coinbase is improving warm standbys in other zones and will run failover exercises in production on a regular schedule.':
    'A Coinbase está melhorando warm standbys em outras zonas e vai fazer exercícios de failover em produção em um calendário regular.',
  'A normal day. Every order goes to one matching engine, in one zone.':
    'Um dia normal. Toda ordem vai para um único motor, em uma zona.',
  'The building loses cooling, and the engine stops.':
    'O prédio perde a refrigeração, e o motor para.',
  'Every order fails. Nothing sends them anywhere else.':
    'Toda ordem falha. Nada as manda para outro lugar.',
  'The model brings the engine back. The real one took hours.':
    'O modelo traz o motor de volta. O real levou horas.',
  'Fail over on its own': 'Faça o failover sozinho',
  'At 20s, the zone holding the matching engine goes dark, and this time it stays dark. Keep trading going without anyone stepping in. Lose no more than 15 in 100 orders, and keep the slowest 1 in 100 within 300ms. You can add up to 20 slots.':
    'Aos 20s, a zona do motor de ordens apaga, e desta vez não volta. Mantenha a negociação funcionando sem ninguém intervir. Perca no máximo 15 em 100 ordens e mantenha a mais lenta em cada 100 em até 300ms. Você pode adicionar até 20 slots.',
  'Orders reached the standby because something switched to it on its own, and it kept up because it was as big as the engine it replaced. A standby that is too small, or that someone has to start by hand, fails just when it is needed. The orders lost were the few seconds the switch takes. The only way to know a failover works is to cause the fault and watch, which is what this check did, and what Coinbase now plans to do in production on a regular schedule.':
    'As ordens chegaram ao standby porque algo trocou para ele sozinho, e ele deu conta porque era tão grande quanto o motor que substituiu. Um standby pequeno demais, ou que alguém precisa ligar na mão, falha justo quando é necessário. As ordens perdidas foram os poucos segundos da troca. A única forma de saber se um failover funciona é causar a falha e observar, que é o que esta verificação fez e o que a Coinbase agora planeja fazer em produção regularmente.',
  'A bigger engine, or more copies of it, does not help when the whole zone it runs in is dark.':
    'Um motor maior, ou mais cópias dele, não ajuda quando a zona inteira onde ele roda está apagada.',
  'Look for the component that sends requests to another region when the first one stops answering. A zone works the same way here.':
    'Procure o componente que manda requisições para outra região quando a primeira para de responder. Uma zona funciona do mesmo jeito aqui.',
  'When the switch happens, the standby takes every order the engine was taking. Is it big enough for that?':
    'Quando a troca acontece, o standby recebe todas as ordens que o motor recebia. Ele é grande o bastante para isso?',
  'Typing crowds out sign-in': 'A digitação expulsa o login',
  'Too little room, and nothing chose who got it':
    'Pouco espaço, e nada escolheu quem ficava com ele',
  "The real outage lasted about 50 minutes. Here one of the store's three nodes is down from 20s to 45s, and the failing disk is left out.":
    'A queda real durou cerca de 50 minutos. Aqui um dos três nós do banco fica fora de 20s a 45s, e o disco com falha ficou de fora.',
  'Discord kept information about user sessions in one database cluster, used to sign people in.':
    'O Discord guardava informações de sessões de usuários em um cluster de banco, usado para fazer login.',
  'During a routine upgrade, one zone of that cluster was taken offline, while a node in another zone had a failing disk.':
    'Durante uma atualização de rotina, uma zona desse cluster foi tirada do ar enquanto um nó em outra zona tinha um disco com falha.',
  "The cluster was too small to cope. Discord's availability fell to about 25%, and people could not log in, connect or send messages.":
    'O cluster era pequeno demais para aguentar. A disponibilidade do Discord caiu para cerca de 25%, e as pessoas não conseguiam entrar, conectar nem enviar mensagens.',
  'Failed sign-ins were retried, and the retries piled more load on the cluster.':
    'Os logins que falharam foram repetidos, e os retries empilharam mais carga no cluster.',
  'Thirteen minutes in, engineers turned off typing events and read markers to take load off the cluster, and about half of users could get back in.':
    'Treze minutos depois, os engenheiros desligaram os eventos de digitação e os marcadores de leitura para aliviar o cluster, e cerca de metade dos usuários conseguiu voltar.',
  'The cluster recovered at 11:43 AM, about 50 minutes after it began. Discord then doubled its size and rebuilt the node with the bad disk.':
    'O cluster se recuperou às 11h43, uns 50 minutos depois do início. O Discord então dobrou o tamanho dele e reconstruiu o nó com o disco ruim.',
  'A normal day. Sign-ins and typing events both go through auth to the session store.':
    'Um dia normal. Logins e eventos de digitação passam pelo auth até o banco de sessões.',
  "One of the store's three nodes goes offline. The two left are not enough.":
    'Um dos três nós do banco sai do ar. Os dois restantes não bastam.',
  'Sign-ins fail about as often as typing events. Nothing decides which matters more.':
    'Logins falham quase tanto quanto eventos de digitação. Nada decide o que importa mais.',
  'The node is back, and the store works through the line.':
    'O nó voltou, e o banco processa a fila.',
  'Choose who gets the room': 'Escolha quem fica com o espaço',
  "At 20s, one of the session store's three nodes goes offline until 45s. There is no time to grow the store in the middle of an outage, so you can't add slots. Signing in is what matters. Lose no more than 5 in 100 sign-ins, and keep the slowest 1 in 100 within 500ms. Typing events can wait.":
    'Aos 20s, um dos três nós do banco de sessões sai do ar até 45s. Não há tempo de aumentar o banco no meio de uma indisponibilidade, então você não pode adicionar slots. Fazer login é o que importa. Perca no máximo 5 em 100 logins e mantenha a mais lenta em cada 100 em até 500ms. Eventos de digitação podem esperar.',
  'With typing events held back, the store had room for sign-ins again. When there is not enough capacity for everything, choosing what gets it is part of the design, and choosing nothing means everything fails together. A limiter in front of everyone fails here, because it turns sign-ins away as readily as typing. Discord did the same in the real outage: turning off typing events and read markers brought about half of users back, and the cluster was doubled afterwards.':
    'Com os eventos de digitação segurados, o banco voltou a ter espaço para os logins. Quando não há capacidade para tudo, escolher o que fica com ela faz parte do desenho, e não escolher nada significa que tudo falha junto. Um limiter na frente de todos falha aqui, porque recusa logins tanto quanto digitação. O Discord fez o mesmo na queda real: desligar eventos de digitação e marcadores de leitura trouxe cerca de metade dos usuários de volta, e o cluster foi dobrado depois.',
  'Growing the store is not an option today. Look at what is asking it for work.':
    'Aumentar o banco não é opção hoje. Veja o que está pedindo trabalho a ele.',
  'Sign-ins and typing events share the auth service and the store. Which one could people live without for a while?':
    'Logins e eventos de digitação dividem o serviço de auth e o banco. De qual as pessoas poderiam abrir mão por um tempo?',
  'Look for a component that turns traffic away before it reaches auth, and put it on the typing path only.':
    'Procure um componente que recuse tráfego antes de chegar ao auth e coloque-o só no caminho da digitação.',
  'A cache reboot swamps its database': 'Um reboot de cache afoga o banco',
  'Sized for the misses, not for all of it':
    'Dimensionado para os misses, não para tudo',
  "The real outage lasted about five hours, because the cache could not refill. This model's cache cannot go cold, so here Memcached is out of reach from 20s to 30s, and everything recovers when it is back. Price lookup only uses its line to Redis while Memcached cannot be reached.":
    'A queda real durou cerca de cinco horas, porque o cache não conseguia se encher de novo. O cache deste modelo não esfria, então aqui o Memcached fica inacessível de 20s a 30s, e tudo se recupera quando ele volta. A consulta de preço só usa a ligação com o Redis enquanto o Memcached está inacessível.',
  'Coinbase kept the exchange rates it uses for currency conversions in Redis, and read them through Memcached.':
    'A Coinbase guardava no Redis as taxas de câmbio usadas nas conversões de moeda e as lia através do Memcached.',
  'A Memcached node rebooted, and for a moment many reads missed the cache and fell through to Redis.':
    'Um nó do Memcached reiniciou, e por um momento muitas leituras erraram o cache e caíram no Redis.',
  'Serving them took about 50 times as many Redis connections. Redis hit full CPU and stopped answering within its 1 second timeout, and about 90% of requests for price data failed.':
    'Atendê-las exigiu cerca de 50 vezes mais conexões ao Redis. O Redis chegou a 100% de CPU e parou de responder dentro do timeout de 1 segundo, e cerca de 90% das requisições de preço falharam.',
  'The timeouts kept Memcached from refilling, so the load on Redis never let up. For about five hours, buying, selling and trading in the app worked only some of the time.':
    'Os timeouts impediram o Memcached de se encher, então a carga no Redis nunca diminuiu. Por umas cinco horas, comprar, vender e negociar no app só funcionou de vez em quando.',
  'Coinbase brought up a new, much larger Redis cluster and pointed a fresh deployment at it.':
    'A Coinbase subiu um cluster Redis novo e bem maior e apontou um deploy novo para ele.',
  'The postmortem says the old cluster was underprovisioned and was not using read-only replicas, and Coinbase is looking at reading from replicas more widely.':
    'O postmortem diz que o cluster antigo estava subdimensionado e não usava réplicas somente leitura, e a Coinbase estuda ler de réplicas de forma mais ampla.',
  'A normal day. Reads go to Memcached, and only the few it misses reach Redis.':
    'Um dia normal. As leituras vão ao Memcached, e só as poucas que ele erra chegam ao Redis.',
  'A Memcached node reboots. Every read now falls through to Redis.':
    'Um nó do Memcached reinicia. Toda leitura agora cai no Redis.',
  'Redis cannot keep up. Reads pile up at the app servers, which start turning new ones away.':
    'O Redis não acompanha. As leituras se acumulam nos servidores do app, que começam a recusar novas.',
  'Memcached is back here, and Redis works through the line. In the real outage the cache could not refill, and it lasted hours.':
    'O Memcached volta aqui, e o Redis processa a fila. Na queda real o cache não conseguia se encher, e durou horas.',
  'Ready for an empty cache': 'Pronto para um cache vazio',
  'At 20s, a Memcached node reboots, and for 10 seconds every read goes straight to Redis. Keep the app working through it. Lose no more than 2 in 100 reads, and keep the slowest 1 in 100 within 300ms. You can add up to 16 slots.':
    'Aos 20s, um nó do Memcached reinicia, e por 10 segundos toda leitura vai direto ao Redis. Mantenha o app funcionando nesse período. Perca no máximo 2 em 100 leituras e mantenha a mais lenta em cada 100 em até 300ms. Você pode adicionar até 16 slots.',
  'Redis had room for the reads Memcached missed, not for all of them. When the cache went away, the full load landed on it at once. A bigger Redis, or copies that share the reads, gives it room for the moment the cache is not there. Coinbase replaced the cluster with a much larger one and is looking at reading from its replicas. In the real outage the timeouts also kept the cache from refilling, which is why it lasted hours, and this model does not show that part.':
    'O Redis tinha espaço para as leituras que o Memcached errava, não para todas. Quando o cache sumiu, a carga inteira caiu nele de uma vez. Um Redis maior, ou cópias que dividam as leituras, dá espaço para o momento em que o cache não está lá. A Coinbase trocou o cluster por um bem maior e estuda ler das réplicas. Na queda real os timeouts também impediram o cache de se encher, e por isso durou horas, e este modelo não mostra essa parte.',
  'A better hit rate does not help while Memcached is out of reach.':
    'Um hit rate melhor não ajuda enquanto o Memcached está inacessível.',
  'Compare how many reads a second reach Redis while Memcached is away with how many Redis can answer.':
    'Compare quantas leituras por segundo chegam ao Redis enquanto o Memcached está fora com quantas o Redis consegue responder.',
  'Look at Redis. How many reads can it work on at once, and could copies of it share them?':
    'Olhe o Redis. Em quantas leituras ele trabalha ao mesmo tempo, e cópias dele poderiam dividi-las?',
};
