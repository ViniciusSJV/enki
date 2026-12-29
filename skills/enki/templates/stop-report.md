# Passo NN, Parada N: <nome>

**Data:** AAAA-MM-DD. **Estado:** aguarda validação.
**Escopo:** só a PN da spec. O que não começou: <…>.

Legenda: **[verificado]** li ou executei nesta sessão; **[leitura]** interpretação minha; **[previsão]** escrito antes de medir.

## 1. Resumo
<Primeiro o que está errado ou arriscado. Depois os números: testes, portão, avisos.>

## 2. Ponto de partida
| O quê | Esperado | Achado |
|---|---|---|
| HEAD, `git status`, remoto | | |
| Linha de base (hash) | | |
| Dados originais (hash) | | |

## 3. O que mudou
| Módulo | O que mudou |
|---|---|

## 4. Previsão e resultado
- Previsão: <arquivo>, sha256 <…>, escrita às <hora>, antes de rodar.
- Portão: saída <0 a 3>, medida <nova | reaproveitada>. Avisos: <nenhum | lista>.
- Fora da previsão: <nada | lista>.

| Caso | Antes | Depois | Por quê |
|---|---|---|---|

## 5. Testes
- Comando e código de saída: <…>. Passam / falham / ignorados / avisos: <…>.
- Com a regra desligada falham: <quantos e quais>.
- Testes antigos que mudaram de expectativa: <nenhum | lista, com quem aprovou e quando>.
- Resposta inteira, antes e depois: <projeto real e fabricado; diferenças e explicação | não altera regra>.

## 6. Achados fora da spec
<Registrados, não resolvidos.>

## 7. Limites e o que o método não pega

## 8. Revisão separada
<Ou: "não houve, porque…".>

| Caso que o revisor montou | Esperado | Obtido | Virou o teste |
|---|---|---|---|

- **Suposições que ele não conseguiu quebrar:** <quais, e como tentou>
- **Onde ele discorda da sessão:** <…>
- **Corrigido depois dele:** <o quê; ele leu de novo?>

## 9. Decisões que dependem de você
### Decisão 1. <título>
- **O que é:**
- **Analogia:**
- **Opções e custo de cada uma:** (a) … (b) …
- **Recomendo:**

## 10. O que você valida
| Abra | O que deve aparecer | O que significa se bater |
|---|---|---|
| `arquivo:linha` | | |

**O que a sessão conferiu e você não precisa refazer:** <…>

## 11. Para o fechamento

## 12. Commit proposto
Arquivos: <lista>
```
<mensagem>
```
Espera o seu "validado". O push espera o seu pedido.

## 13. Commit, push e CI
<Preenchido depois: commit, run, cada job com estado e resultado.>
