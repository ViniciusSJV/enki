# Construir a verdade validada

A régua do portão vale o que vale a verdade dela. Esta fase cria ou amplia essa verdade. É uma sessão própria: quem escreve a regra não valida a verdade no mesmo passo.

## 1. Sortear

- Sorteio com semente escrita no relatório, pela posição ou id do caso, para dar o mesmo resultado de novo.
- Por estratos: os casos raros e os perigosos entram de propósito.
- Só os casos que mudaram não bastam; eles escondem o erro antigo.
- Tamanho combinado com a pessoa. Prefira pouco e bem conferido.

## 2. Preparar os lotes

Uma parada por lote, em `docs/reports/step-NN/batch-N.md`. Cada caso leva: id, `arquivo:linha`, a resposta do sistema, o que a ferramenta externa diz, a proposta do agente com o motivo, e **duas colunas que só a pessoa preenche**:

| Verdade | Como conferiu |
|---|---|
| <o que está certo> | `fonte` (abriu o código ou o dado) ou `tabela` (leu só a ficha) |

**`fonte` é obrigatório** quando:
- o sistema e a ferramenta externa discordam;
- a ferramenta não dá resposta;
- o caso é de um estrato perigoso.

Esses vêm primeiro no lote. O agente nunca preenche as duas colunas.

## 3. Conferir o lote

- Toda linha tem as duas colunas, e nenhuma obrigatória está como `tabela`?
- Segunda opinião: outra sessão, só leitura, sem ver a primeira. Onde discordar, volta ao fonte. A opinião dela não conta como selo de pessoa.
- Erro grave achado aqui é parada obrigatória: corrigir num passo próprio ou aceitar como erro conhecido, por escrito, **antes** de gravar a linha de base.

## 4. Gravar

- A verdade vira arquivo versionado. Texto validado não se reescreve: correção entra como nota datada ao fim.
- Caso que só existe por causa do recorte medido (artefato) fica no arquivo, marcado e com o motivo, e não conta.
- A verdade é o que acontece em execução, não o que o tipo ou o nome sugere.

## Projeto novo

Resultado bom num projeto não vale para outro. Ao entrar num projeto novo, sorteie uma amostra pequena e valide à mão antes de confiar. Procure a certeza falsa; "não sei" não é erro. Os resultados são um por projeto, sem soma.
