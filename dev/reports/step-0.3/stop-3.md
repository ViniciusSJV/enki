# Enki 0.3, Parada 3: READMEs, site e versão

**Estado:** validada pela pessoa em 29/12/2026 e publicada no `main` (`2858cda`). Passo 0.3 fechado; veja "Fechamento".
**Base:** `83a9859`, no branch `enki-0.3`. O `main` estava no `d70d755`.

## Resumo

- **O revisor achou uma falha da Parada 2, já commitada:** nenhum texto dizia que a previsão é contra a linha de base gravada. Quem seguisse os textos teria a segunda parada de um passo reprovada à toa. Corrigido, com teste.
- Os três critérios de pronto foram cumpridos; a prova de cada um está em "Fechamento".
- READMEs, site, desenho, `sample.js` e versão 0.3.0 estão prontos, e os quatro testes passam no Windows.

## CI da Parada 2

Commit `83a9859`, só no `enki-0.3`. Run 7 (id 52473305487): `ubuntu-latest` e `windows-latest`, os dois `completed/success`. Com isso a Parada 2 rodou no Linux, o que faltava no `stop-2.md`.

## O que mudou

| Arquivo | Mudança |
|---|---|
| `README.md`, `README.pt-BR.md` | ordem nova, `gate-run.js`, `sample.js`, `guard.js`, opções em inglês, revisor que tenta quebrar, as duas tabelas, instalação pelo app |
| `docs/index.html`, `docs/pt-BR/index.html` | os mesmos fatos; as mensagens da trava com o "enki:" que ela escreve hoje |
| `README.md`, `docs/index.html` | o aviso "The skill and its messages are in Portuguese for now; English comes in 1.0.", na instalação |
| `docs/img/flow*` | de uma linha de caixas a outra: 74 para 86. Textos, cores e ordem iguais. A imagem passou de 846 para 894 de altura |
| `sample.js` e o teste | `fonte` agora inclui "ou refez a conta a mao". O teste foi visto falhar antes |
| `plugin.json` | `0.3.0`; a descrição cita quem tenta quebrar e a trava |
| Textos da skill e modelos | os achados do revisor, abaixo |

O CSS do site ganhou regras de tabela, com as cores, fontes e linhas que já existiam.

## Testes no Windows

| Teste | Casos | Falhas |
|---|---:|---:|
| `scripts.test.js` | 21 | 0 |
| `gate-run.test.js` | 65 (eram 57) | 0 |
| `guard.test.js` | 238 | 0 |
| `sample.test.js` | 13 (eram 12) | 0 |

Houve um vermelho no caminho, no `gate-run.test.js`. A causa era o caso novo, que deixava o projeto fabricado com erro grave para o teste seguinte. O caso novo foi corrigido; nenhuma expectativa antiga mudou.

## Outras conferências

- **Links internos** dos READMEs e do site: 35, 0 quebrados.
- **Comandos dos READMEs:** `gate-run.js`, `gate.js` e `ci-green.js` executados com as opções escritas. `claude plugin validate` passa.
- **Grep, em arquivos e mensagens de commit:** nenhuma citação ao outro projeto, nenhum caminho com nome de usuário real. Os testes da trava têm caminhos com nomes inventados.
- **`git-guard.js`:** só no aviso do `start.md` e nos documentos de `dev/`.
- **Desenho:** sem Python nesta máquina, os SVG saíram de uma cópia da lógica do `flow.py` em Node. Com o espaço antigo, ela gerou os SVG antigos sem diferença.
- **Telas:** as quatro (dois idiomas, 1440 e 390 de largura) foram olhadas no Edge antes dos últimos ajustes de frase.
- **Instalação pelo app e o que não roda no chat:** conferidos na documentação da Anthropic, não no app.

## O que o revisor achou

Ele releu os oito arquivos da Parada 2 que ninguém tinha relido e conferiu READMEs e site frase por frase.

### Nos textos da Parada 2

| Onde | Problema | Correção |
|---|---|---|
| `gate.md`, `implement.md` | **grave:** a previsão só da segunda parada reprova | a previsão soma o que as paradas anteriores do passo já mudaram; teste novo |
| `close.md` | gravar sem repetir `--known-error` reprova | "as mesmas opções da 3a"; teste novo |
| `close.md` | saída 1 do CI também é job que não existe ou foi pulado; o hash tem de ser inteiro | escrito; o comando usa `git rev-parse HEAD` |
| `flow.md` | correção pequena de regra tinha dois caminhos | segue o `implement.md`: compara de novo e vai ao portão |
| `stop-reviewer.md` | cobrava uma conferência que só o portão faz | diz o que ver antes e o que fica para o portão |
| `review.md` | mandava conferir a previsão sem pedir o arquivo | pede a previsão e a comparação |
| `stop-report.md`, `status.md` | aprovação de teste antigo depois da mudança; hash de um commit que ainda não existe | corrigidos |

### Nos READMEs, no site e no `start.md`

| Problema | Correção |
|---|---|
| "recusa jogar fora trabalho sem commit" era demais: `git restore a.js` passa | "de uma vez"; a lista ganhou as duas recusas que faltavam |
| "Projeto sem Enki" só foi conferido no modo normal | uma frase a mais depois da nota pedida |
| `gate.js` sem `--base` sai com 0 sem aprovar nada | escrito na tabela |
| os exemplos do site são trechos, não a saída inteira | escrito |

Antes dele, achei um erro meu: README e site diziam que o portão vem por último por causa da tabela dos 29 erros. O motivo aprovado é outro: não medir de novo a cada correção.

### Segunda leitura

O mesmo revisor releu as correções: nada impede. Apontou que a lista do que a trava recusa ainda prometia demais: `curl -d @.env` e `git checkout -f` passam. A lista agora cita os comandos recusados e diz "com pipe". Só essa última frase não voltou a ele; os comandos citados eu rodei. O desenho Mermaid do `flow.md` foi só lido, sem renderizar.

## O que ficou sem conferir

- **O caminho pelo app:** não conferido; ninguém clicou nele.
- **O `flow.py`** não foi executado.

## Fechamento

| Critério da spec | Situação |
|---|---|
| a pessoa viu o site na máquina dela | a pessoa validou a parada e a frase de abertura em 29/12/2026, depois de receber como abrir o site e o que olhar |
| CI verde nos dois sistemas | run 9 (id 52475268152), no `main`, commit `2858cda`: `ubuntu-latest` e `windows-latest`, os dois `completed/success` |
| o plugin instala da versão publicada | conferido pela pessoa em 29/12/2026: instalou a 0.3.0 pelo marketplace |

**A pergunta dupla da trava, numa sessão real:** conferida pela pessoa em 29/12/2026. `git commit && git push` fez a pergunta citando os dois; com "não", nada rodou.

**Publicação:** `d70d755` para `2858cda` por fast-forward, sem commit de merge. O site publicado mostra a frase nova nos dois idiomas.

## Decisões da pessoa

As duas são da pessoa, de 29/12/2026:

1. **A frase de abertura nova fica,** e o título da aba acompanha, nos dois idiomas. O desenho e o `marketplace.json` ficam como estão. A frase antiga era "O agente propõe. A pessoa valida." / "The agent proposes. A person validates."; no README, "O agente propõe, mede e para. A pessoa valida. O repositório guarda o porquê."
2. **A pasta `dev/` fica no repositório.**

O título que aparece ao compartilhar o link (`og:title`) era igual ao da aba e mudou junto.

## Para a 1.0

- A skill e as mensagens em inglês.
- `gate.js` sair com 3 quando não há linha de base, como o `gate-run.js`.
- Explicar no README o aviso do instalador ("A hook may approve or rewrite every call"): a trava só pergunta ou recusa.
- A trava ver `curl -d @.env`, `git checkout -f` e `git switch --discard-changes`.
- `sample.js` deixar de fora os casos já sorteados em lotes anteriores.

## Commits propostos

1. `skills/enki/references`, `skills/enki/agents`, `skills/enki/templates` e `tests/gate-run.test.js`:

```
Textos da skill: correcoes da releitura da parada 2

- a previsao e contra a linha de base gravada: da segunda parada em
  diante, soma o que as anteriores ja mudaram
- gravar a linha de base pede as mesmas opcoes, inclusive --known-error
- flow, review, stop-reviewer e modelos de acordo com a ordem nova
```

2. O resto, com este relatório:

```
Enki 0.3, parada 3: READMEs, site e versao

- o que o Enki e hoje: ordem nova, gate-run.js, guard.js e o revisor
  que tenta quebrar
- o teste real da trava e quem pegou cada erro, com os limites
- instalacao pelo app, e o que nao roda no chat
- desenho do fluxo com espaco para as setas
- lote do sample.js: fonte tambem e refazer a conta a mao
- plugin.json em 0.3.0
```
