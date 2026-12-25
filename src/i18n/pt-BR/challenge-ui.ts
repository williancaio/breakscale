export const CHALLENGE_UI: Readonly<Record<string, string>> = {
  'Slowest 1 in 100 requests (p99)': 'A mais lenta em cada 100 requisições (p99)',
  'Slowest 1 in 20 requests (p95)': 'A mais lenta em cada 20 requisições (p95)',
  'Requests lost': 'Requisições perdidas',
  'Saves that never reached the database': 'Gravações que nunca chegaram ao banco',
  'Accepted jobs that failed later': 'Jobs aceitos que falharam depois',
  'Jobs still waiting in the queue': 'Jobs ainda esperando na fila',
  'Payments charged more than once': 'Pagamentos cobrados mais de uma vez',
  'Saved writes that never reached storage':
    'Escritas salvas que nunca chegaram ao armazenamento',
  'Reads that missed their own saved write':
    'Leituras que não viram a própria escrita salva',
  'Reads that missed a confirmed write':
    'Leituras que não viram uma escrita confirmada',
  'and the goal is {goal}.': 'e a meta é {goal}.',
  'The slowest 1 in 100 {requests} took {a}, {end}':
    'A mais lenta em cada 100 {requests} levou {a}, {end}',
  'The slowest 1 in 20 {requests} took {a}, {end}':
    'A mais lenta em cada 20 {requests} levou {a}, {end}',
  '{a} of {requests} were lost, {end}': '{a} das {requests} se perderam, {end}',
  'turned away because every slot was taken and the line was full':
    'recusadas porque todos os slots estavam tomados e a fila estava cheia',
  'given up on because the caller stopped waiting':
    'abandonadas porque quem chamou parou de esperar',
  'lost when a component crashed': 'perdidas quando um componente caiu',
  'sent somewhere with nothing connected to take them':
    'enviadas para onde não havia nada conectado para recebê-las',
  'refused by a rate limiter': 'recusadas por um rate limiter',
  'stopped by a cut connection': 'barradas por uma conexão cortada',
  'dropped by a connection losing packets':
    'descartadas por uma conexão perdendo pacotes',
  'dropped after waiting too long for a bulkhead slot':
    'descartadas após esperar demais por um slot do bulkhead',
  'dropped to make room for more important traffic':
    'descartadas para abrir espaço a tráfego mais importante',
  'Every lost request was {phrase}.': 'Toda requisição perdida foi {phrase}.',
  'Most lost requests ({share}) were {phrase}.':
    'A maioria das requisições perdidas ({share}) foram {phrase}.',
  'The largest share of lost requests ({share}) were {phrase}.':
    'A maior parte das requisições perdidas ({share}) foram {phrase}.',
  Passed: 'Passou',
  'Your design met every goal in all {length} test runs.':
    'Seu desenho cumpriu todas as metas nas {length} execuções de teste.',
  'Not yet': 'Ainda não',
  'A goal was missed.': 'Uma meta não foi cumprida.',
  'No request got an answer at all.': 'Nenhuma requisição teve resposta.',
  'Only {keptUp} of the requests sent got an answer by the end, and the rest were still waiting.':
    'Só {keptUp} das requisições enviadas tiveram resposta até o fim, e o resto ainda esperava.',
  'Over budget': 'Acima do orçamento',
  'Cannot check yet': 'Não dá para verificar ainda',
  'As it starts': 'Como começa',
  'There is no client left to send traffic. Put one back.':
    'Não sobrou cliente para enviar tráfego. Coloque um de volta.',
  'The brief breaks {target} on purpose, and this design no longer has one it can break that way. Put it back.':
    'O desafio quebra {target} de propósito, e este desenho não tem mais um que ele possa quebrar assim. Coloque de volta.',
  'This design has a client the brief does not. Take the new one out.':
    'Este desenho tem um cliente que o desafio não tem. Remova o novo.',
  'Requests no longer reach every {v} the brief started with. Put it back or connect it again.':
    'As requisições não chegam mais a todo {v} com que o desafio começou. Coloque de volta ou conecte de novo.',
  'Requests no longer get from {from} to {to}. Connect them again; you can put new parts in between.':
    'As requisições não vão mais de {from} até {to}. Conecte de novo; você pode pôr componentes novos no meio.',
  '{from} now sends requests straight to {to}, which skips part of the system. Take that connection out.':
    '{from} agora manda requisições direto para {to}, pulando parte do sistema. Remova essa conexão.',
  'This brief allows one new {v}, and this design adds more. A row of them hides the problem instead of fixing it, so take the extra ones out.':
    'Este desafio permite um {v} novo, e este desenho adiciona mais. Uma fileira deles esconde o problema em vez de resolver, então remova os extras.',
  'A new {v} would answer requests before the work behind it is done, and this brief does not allow one. Take it out.':
    'Um {v} novo responderia as requisições antes de o trabalho por trás estar feito, e este desafio não permite. Remova.',
  '{nodeId} answers requests without passing them on, so they never reach the rest of the system. Connect it onward or take it out.':
    '{nodeId} responde requisições sem repassá-las, então elas nunca chegam ao resto do sistema. Conecte adiante ou remova.',
  '{regionId} serves from {activeId} from the start, so its requests skip {nodeId} and the fault in the brief never touches them. Have {regionId2} serve from {nodeId2} first.':
    '{regionId} atende por {activeId} desde o começo, então as requisições pulam {nodeId} e a falha do desafio nunca as atinge. Faça {regionId2} atender por {nodeId2} primeiro.',
  Changed: 'Alterado',
  'Not checked yet': 'Ainda não verificado',
  Checking: 'Verificando',
  'Falling behind': 'Ficando para trás',
  'Goal:': 'Meta:',
  Met: 'Cumprida',
  'Not met': 'Não cumprida',
  'Next challenge': 'Próximo desafio',
  'Show the brief': 'Mostrar o enunciado',
  'Hide the brief': 'Ocultar o enunciado',
  'Handed in from a link. The check runs here, on this machine. Change anything and the design becomes your own attempt.':
    'Entregue por um link. A verificação roda aqui, nesta máquina. Mude qualquer coisa e o desenho vira sua própria tentativa.',
  'In the': 'Nas',
  'test runs (': 'execuções de teste (',
  's to': 's até',
  'Live numbers still include requests from before your change.':
    'Os números ao vivo ainda incluem requisições de antes da sua mudança.',
  'Live numbers move with the run on screen. The test runs decide the pass.':
    'Os números ao vivo acompanham a execução na tela. As execuções de teste decidem a aprovação.',
  'Checking…': 'Verificando…',
  'You changed the design. It gets checked again a second after you stop.':
    'Você mudou o desenho. Ele é verificado de novo um segundo depois de você parar.',
  'Your design gets checked a second after it stops changing.':
    'Seu desenho é verificado um segundo depois de parar de mudar.',
  in: 'em',
  'You cannot add any slots here.': 'Você não pode adicionar slots aqui.',
  'Used:': 'Usados:',
  'What you learned': 'O que você aprendeu',
  'Give me a hint': 'Me dê uma dica',
  'Another hint': 'Outra dica',
  Details: 'Detalhes',
  'Right now on screen': 'Agora na tela',
  'Nothing is getting through right now.': 'Nada está passando agora.',
  'These numbers move with the run on screen. Only the check decides a pass.':
    'Estes números acompanham a execução na tela. Só a verificação decide a aprovação.',
  'The check': 'A verificação',
  'The check plays your design': 'A verificação roda seu desenho',
  'times, each with slightly different random traffic. It counts from':
    'vezes, cada uma com tráfego aleatório um pouco diferente. Ela conta de',
  's of each run.': 's de cada execução.',
  ' Then it plays {n}s more, so a try still running can finish before it checks the data.':
    ' Depois roda mais {n}s, para uma tentativa ainda em andamento terminar antes de conferir os dados.',
  'Checking your design': 'Verificando seu desenho',
  'Checking run': 'Verificando execução',
  'Closest call': 'Chegou mais perto',
  'Decided by': 'Decidido por',
  ', with': ', com',
  'requests counted.': 'requisições contadas.',
  'A slot is one request a component can work on at once. Take some away and it gets checked.':
    'Um slot é uma requisição em que o componente trabalha de cada vez. Tire alguns e ele é verificado.',
  Watch: 'Assistir',
  'Check again': 'Verificar de novo',
  'Back to my design': 'Voltar ao meu desenho',
  'Start over': 'Recomeçar',
  'In progress': 'Em andamento',
  'A system that does not meet its requirement. Work out why, and fix it.':
    'Um sistema que não cumpre o requisito. Descubra por quê e conserte.',
  Level: 'Nível',
};
