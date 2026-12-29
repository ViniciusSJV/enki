# Spec do passo NN: <nome>

**Estado:** rascunho | validada em AAAA-MM-DD | fechada em AAAA-MM-DD (commit, run do CI)
**Tamanho:** leve | completo, porque <motivo>

**Lê junto:** `CLAUDE.md`, `status.md` e <relatório da medição, seções N a M>.

## Objetivo
<Uma frase. E o que este passo não faz.>

## Decisões que cumpre
<D-n: resumo em meia linha.>

## Dependências
<Passo de que depende e passos que dependem deste.>

## O que muda
<Item a item, com ARQUIVO:linha de hoje.>

## O que não muda
<Contrato, formato gravado, dados, respostas. É o que o revisor confere primeiro.>

## Casos perigosos e testes
| Caso | O que o teste confere | Falha com a regra desligada? |
|---|---|---|
| <caso> | <resultado esperado> | sim / não (guarda) |

## Limites que ficam
<O que continua sem solução, quantos casos hoje e quando recontar.>

## Decisão → onde entrou
| Decisão | Item da spec | Teste |
|---|---|---|

## Paradas
- **P1, <nome>, num commit próprio.** Previsão: <nenhuma resposta muda | lista>. Conferências: <…>. **Pare.**
- **P2, <nome>, num commit próprio.** <…> **Pare.**
- **P3, o fechamento.** 3a: **pare antes de gravar a linha de base.** 3b: **pare antes do commit.** Push quando a pessoa pedir. CI verde em <sistemas>.

**Parada obrigatória:** <o erro grave deste projeto>, em qualquer parada.

## Critério de pronto
- <Cada critério se mede com um comando ou uma contagem.>

## O que o portão mede
<Régua, linha de base (hash) e o que o portão não enxerga neste passo.>

## Riscos
<O que pode dar errado e como aparece.>

## Conferências da pessoa
- P1: <…>
