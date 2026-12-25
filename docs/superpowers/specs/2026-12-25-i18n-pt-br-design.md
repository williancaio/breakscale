# Idiomas no Breakscale: PT-BR e EN

## Objetivo

Usar o simulador em português para treinar system design, sem perder a
capacidade de puxar as atualizações do projeto original (`upstream`).

## O que muda para quem usa

- Botão PT/EN na interface; a escolha fica salva.
- Na primeira visita: português se o navegador estiver em `pt`, senão inglês.
- Trocar de idioma não reinicia a simulação nem altera o desenho.

## O que é traduzido

Interface, desafios, incidentes, exemplos, cursos guiados e glossário,
incluindo as explicações de por que um desenho falhou.

## O que fica em inglês

- Mensagens de erro técnicas (exceções, console, erros de arquivo/link).
- Nomes de falhas e termos usuais: timeout, 503, retry, cache, load balancer,
  throughput, p99 etc.
- Nomes de produtos (AWS, Azure, GCP).
- Páginas estáticas (/glossary, /privacy), site de documentação, extensão do
  VS Code e servidor MCP.

## Abordagens

|                   | Como                                            | Troca                                           |
| ----------------- | ----------------------------------------------- | ----------------------------------------------- |
| A                 | Trocar o inglês no código                       | Rápido; conflita com o upstream e quebra testes |
| B                 | Português só nos conteúdos, em arquivos à parte | Pouco intrusivo; sem botão de idioma            |
| **C (escolhida)** | Sistema de idiomas com botão PT/EN              | Organizado e reversível; toca mais arquivos     |

## Como funciona

Sem dependência nova. O inglês continua no código e é a origem.

- `src/i18n/`: idioma atual, função `t()` e os arquivos `pt-BR`.
- **Interface:** `t('Run')`, `t('Set it to {n}', { n })`. A chave é o próprio
  texto em inglês; sem tradução, aparece o inglês. Plural usa duas chaves.
- **Conteúdo** (desafios, cursos, glossário etc.): o mesmo `t()`, chamado ao
  exibir, com o texto em inglês como chave. Se o original mudar, a frase volta
  a aparecer em inglês e o teste aponta a tradução órfã. (Ajustado no plano:
  substitui a ligação por `id`.)
- **Escolha do idioma:** campo novo em `src/content/preferences.ts`.
- **Números:** formatados conforme o idioma.

## Regras

- Só a exibição muda. Nunca traduzir `id`, dados salvos, links compartilhados
  ou `label` de componente dentro do desenho (`src/share/wire.ts` compara com o
  padrão em inglês). Rótulo padrão é traduzido ao desenhar; rótulo digitado
  pela pessoa fica como está.
- Não alterar a lógica do motor em `src/sim`.
- `t()` é chamado ao renderizar, não em constantes criadas na importação.
- Buracos como `{name}` são preservados na tradução.
- Seguir o `AGENTS.md` do projeto.

## Como saber que funcionou

- Os testes atuais passam sem mudança, rodando em inglês.
- Testes novos: buracos iguais nos dois idiomas; nenhuma tradução órfã ou
  desatualizada; lista do que falta traduzir.
- Conferência visual em PT, inclusive em tela de celular, porque o texto em
  português é mais longo.

## Etapas

1. Estrutura, botão, interface e desafios/incidentes/exemplos.
2. Cursos guiados.
3. Glossário e demais conteúdos.

## Deixado para quem implementar

Organização dos arquivos em `src/i18n/`, posição do botão e formato da marca de
desatualização.

## Fora do escopo

Outros idiomas, desafios novos "desenhe do zero", AWS e conteúdo do livro.
