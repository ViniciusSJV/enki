# Enki 0.3, Parada 2: os textos da skill e os modelos

**Estado:** validada pela pessoa em 29/12/2026, com os textos no tamanho atual.
**Base:** `2f0d514`, no branch `enki-0.3`. O `main` continua no `d70d755`.

## Resumo

- Por linhas, nenhum arquivo cresceu mais de um terço. **Por palavras, três passaram:** `gate.md` (46%), `implement.md` (43%) e `start.md` (36%): as linhas ficaram mais cheias.
- Duas sessões limpas seguiram os textos, uma num projeto vazio e outra num que já tem processo. Acharam sete falhas graves, corrigidas.
- A trava agora cita commit e push quando o comando faz os dois. Nos comandos reais, era o caso de 47 das 99 perguntas.
- As últimas correções de texto não foram relidas por ninguém além desta sessão.

## Parada 1: commit e CI

Commit `2f0d514`, push só para `enki-0.3`. Run 6 (id 52471479090): `ubuntu-latest` e `windows-latest`, os dois `completed/success`.

## O que mudou

| Arquivo | O que entrou |
|---|---|
| `SKILL.md` | ferramentas novas; revisor recomendado no tamanho leve; o estado é o que o `CLAUDE.md` do projeto indica; vale a palavra de validação do projeto; gravar a primeira linha de base também espera a pessoa |
| `implement.md` | comentários no código; achado vira teste; comparação da resposta inteira; projeto fabricado; portão uma vez; teste antigo que quebra é parada; correção grande volta ao revisor |
| `gate.md` | `enki.json`, `gate-run.js`, `cases` obrigatório, saída 3, avisos, o que o hash não vê, o que o portão não pega; primeiro passo sem linha de base; portão do projeto |
| `close.md` | gravar da medida aprovada; `--wait`; primeira base; portão do projeto; projeto sem CI |
| `truth.md` | `sample.js`; dois agentes antes da pessoa; quando a fase entra num projeto novo |
| `start.md` | projeto que já tem processo; `enki.json`; a trava vem com o plugin, e o passo manual; o que ela não é; aviso do `git-guard.js`; dado original somente leitura |
| `review.md`, `rules.md`, `flow.md` | quebrar primeiro; a tabela dos 29 erros com os limites; a ordem nova |
| `stop-reviewer.md` | confere os comentários e a decisão citada; recebe a comparação |
| Modelos | `enki.json` novo; casos do revisor, suposições e comparação no `stop-report.md`; comentários e portão no `CLAUDE.md` |
| `docs/img/flow*` | os desenhos mostravam o portão antes do revisor |
| `guard.js` e o teste dele | a pergunta dupla e os limites no cabeçalho |

## A ordem dentro da parada

Testes, comparação da resposta inteira, revisor com o resultado dela, correções, portão uma vez. Se o portão reprovar e o código mudar, o que mudou volta ao revisor.

**Proposta pela sessão; aprovada pela pessoa em 29/12/2026,** com a condição de a comparação vir antes do revisor. O motivo: com o portão antes, cada correção do revisor obrigava a medir de novo.

## Tamanho dos arquivos

| Arquivo | Linhas antes | Linhas agora | Palavras antes | Palavras agora | Crescimento |
|---|---:|---:|---:|---:|---:|
| `SKILL.md` | 82 | 84 | 927 | 1017 | 9% |
| `agents/stop-reviewer.md` | 43 | 44 | 450 | 494 | 9% |
| `references/close.md` | 49 | 58 | 477 | 576 | 20% |
| `references/document.md` | 43 | 43 | 408 | 419 | 2% |
| `references/flow.md` | 30 | 33 | 158 | 192 | 21% |
| `references/gate.md` | 62 | 70 | 502 | 734 | 46% |
| `references/implement.md` | 54 | 63 | 534 | 766 | 43% |
| `references/review.md` | 31 | 35 | 302 | 366 | 21% |
| `references/rules.md` | 47 | 61 | 735 | 853 | 16% |
| `references/start.md` | 79 | 81 | 647 | 886 | 36% |
| `references/truth.md` | 41 | 47 | 370 | 453 | 22% |
| `templates/CLAUDE.md` | 32 | 35 | 181 | 241 | 33% |
| `templates/plan.md` | 19 | 19 | 86 | 90 | 4% |
| `templates/session-prompt.md` | 18 | 20 | 123 | 132 | 7% |
| `templates/stop-report.md` | 66 | 75 | 316 | 383 | 21% |

`templates/enki.json` é novo, com 15 linhas. O `guard.js` foi de 303 para 305.

## Testes no Windows

| Teste | Casos | Falhas |
|---|---:|---:|
| `scripts.test.js` | 21 | 0 |
| `gate-run.test.js` | 57 | 0 |
| `guard.test.js` | 238 | 0 |
| `sample.test.js` | 12 | 0 |

A pergunta dupla foi escrita como teste antes: 4 falhas, depois 0. A contagem sobre os 8.056 comandos reais manteve 99 perguntas e 1 recusa. As perguntas agora são 47 de commit e push, 31 só de commit e 21 só de push.

Rodei à mão `git merge`, `revert`, `cherry-pick`, `rebase` e `gh pr merge`: os cinco passam sem pergunta, como diz o limite.

## Os critérios da spec

| Critério | Situação |
|---|---|
| nenhuma citação a `git-guard.js` nem às opções antigas | cumprido na skill, com uma exceção pedida: o aviso do `start.md`. Os READMEs são da Parada 3 |
| todo comando citado nos textos foi executado | cumprido num projeto descartável, inclusive com `"type": "module"`. O `ci-green.js` rodou contra o commit da Parada 1. A trava no `settings.json` manual foi chamada pela linha de comando, não numa sessão |
| todo link interno abre | 38 links, 0 quebrados |

## O que as duas sessões acharam

Cada uma recebeu só a skill, o projeto e as respostas da pessoa. Depois das correções, leram de novo o que mudou.

### Projeto vazio

| Falha | Correção |
|---|---|
| **Grave:** no primeiro passo não há linha de base, e os comandos com `--forecast` falham com saída 2 | o caminho do primeiro passo está em `gate.md` e `close.md`. Executado: 3, depois 0 ao gravar, depois aprovado |
| **Grave:** nada dizia quando construir a verdade num projeto novo | depois da spec e antes da primeira parada |
| O comando do portão no `CLAUDE.md` envelhecia com a previsão | a previsão saiu do comando fixo |
| `fonte` não servia para cálculo; `flow.md` mandava medir de novo e `close.md` não | corrigidos |

### Projeto que já tem processo

Não criou pasta paralela, não trocou o portão e não mudou prefixo nem formato de commit.

| Falha | Correção |
|---|---|
| **Grave:** a skill só aceitava "validado"; o projeto usa "de acordo" | vale a palavra do projeto |
| **Grave:** portão que não aceita previsão reprova a mudança prevista | comparar a lista dele com a previsão e dizer a saída real |
| **Grave:** a spec do projeto pedia algo que ele chama de erro grave | parar e perguntar antes de mudar o código; o que a pessoa aceitou por escrito conta |
| **Grave:** o fechamento supunha o portão do Enki | candidata numa cópia, gravar com o comando do projeto |
| **Grave:** o estado ficava velho entre as paradas | a linha da parada muda no mesmo commit |

Na segunda leitura, as duas apontaram que a correção pequena voltava ao revisor no desenho e não no texto, que a comparação podia ficar velha e que ela não tinha lugar no relatório. Corrigido.

## O que ficou sem conferir

- **As correções da segunda leitura:** não voltaram às sessões. São oito arquivos, com trechos curtos.
- **O papel do revisor na skill:** as sessões seguiram os textos sem poder chamar um segundo agente. O `stop-reviewer.md` com a lista nova não foi usado.
- **A verdade e as validações** nos projetos descartáveis foram simuladas pelas sessões.
- **A pergunta dupla numa sessão real:** só testes. O teste da pessoa na Parada 1 foi com a pergunta antiga.
- **Linux:** o código desta parada ainda não rodou no CI.

## Para a Parada 3

- READMEs com `git-guard.js`, as opções antigas e a ordem antiga (portão antes do revisor).
- O lote que o `sample.js` gera ainda explica `fonte` só como "abriu o codigo ou o dado", sem a conta refeita à mão.
- Os PNG do fluxo foram gerados com o Edge, porque não há Python nem `rsvg-convert` nesta máquina. Os SVG e o `flow.py` têm os mesmos textos.

## Commits propostos

1. `guard.js` e `tests/guard.test.js`:

```
Trava: a pergunta cita commit e push quando o comando faz os dois

Em 47 das 99 perguntas sobre comandos reais o push saia sem ser citado.
Limites no cabecalho: merge, revert, cherry-pick, rebase e gh pr merge
passam sem pergunta.
```

2. Os textos, os modelos, os desenhos e este relatório:

```
Enki 0.3, parada 2: textos da skill e modelos

- ordem da parada: testes, comparacao da resposta inteira, revisor,
  correcoes, portao uma vez
- achado do revisor vira teste antes de virar correcao
- comentario no codigo para o que nasceu de uma decisao
- gate-run.js, enki.json e sample.js nos textos; saidas e limites
- projeto que ja tem processo: o Enki usa as pastas e o portao dele
- a trava vem com o plugin; o que ela nao e

Seguido por duas sessoes limpas, num projeto vazio e num ja existente.
```
