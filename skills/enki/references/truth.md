# Construir a verdade validada

A régua do portão vale o que vale a verdade dela. Esta fase cria ou amplia essa verdade. É uma sessão própria: quem escreve a regra não valida a verdade na mesma sessão. No projeto novo, vem depois da spec e antes da primeira parada, com `answer` e `tool` vazios.

## 1. Sortear

- Junte os casos num JSON: `[{"id": "C-1", "stratum": "raro", "where": "a.py:10", "answer": "x", "tool": "y", "must": true}]`. `answer` é a resposta do sistema; `tool`, a da ferramenta externa; `must`, opcional, obriga a abrir o fonte.
- Sorteie com semente, para dar o mesmo lote de novo:

```
node tools/enki/sample.js --pool pool.json --seed step-03 --quota "raro=5,comum=10" --out batch-1.md
```

- Por estratos: os casos raros e os perigosos entram de propósito.
- Só os casos que mudaram não bastam; eles escondem o erro antigo.
- Tamanho combinado com a pessoa. Prefira pouco e bem conferido.

## 2. Preparar os lotes

Uma parada por lote, em `docs/reports/step-NN/batch-N.md`. O `sample.js` monta a tabela, com **duas colunas que só a pessoa preenche**:

| Verdade | Como conferiu |
|---|---|
| <o que está certo> | `fonte` (abriu o código ou o dado, ou refez a conta à mão) ou `tabela` (leu só a ficha) |

**`fonte` é obrigatório** quando:
- o sistema e a ferramenta externa discordam;
- a ferramenta não dá resposta;
- o caso é de um estrato perigoso (`must`);
- os dois agentes discordam (abaixo).

**Antes da pessoa, dois agentes.** O primeiro escreve abaixo da tabela, em lista, a verdade que propõe para cada id e o motivo. O segundo, noutra sessão ou subagente, só leitura, responde sem ver a proposta. Onde discordam, os dois voltam ao fonte, e a coluna "Fonte obrigatoria" passa a `sim`. Mostre as duas respostas à pessoa. Nenhuma conta como selo dela. Sem segundo agente, diga que não houve.

## 3. Conferir o lote

- `node tools/enki/sample.js --check batch-1.md` acusa coluna vazia e caso obrigatório conferido só na tabela.
- Erro grave achado aqui é parada obrigatória: corrigir num passo próprio ou aceitar como erro conhecido, por escrito, **antes** de gravar a linha de base.

## 4. Gravar

- A verdade vira arquivo versionado. Texto validado não se reescreve: correção entra como nota datada ao fim.
- Caso que só existe por causa do recorte medido (artefato) fica no arquivo, marcado e com o motivo, e não conta.
- A verdade é o que acontece em execução, não o que o tipo ou o nome sugere.

## Projeto novo

Resultado bom num projeto não vale para outro. Ao entrar num projeto novo, sorteie uma amostra pequena e valide à mão antes de confiar. Procure a certeza falsa; "não sei" não é erro. Os resultados são um por projeto, sem soma.
