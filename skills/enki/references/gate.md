# O portão: contra o que se mede

"Os testes passam" diz que o que você lembrou de testar continua igual. O portão responde outra pergunta: **o que mais mudou, e era para mudar?**

## Escolha a régua

| Tipo de projeto | Régua possível | Erro grave típico |
|---|---|---|
| Análise de código, busca, extração | amostra sorteada, com a verdade validada por pessoa | resposta errada dada como certa |
| API ou serviço | respostas gravadas de um conjunto de pedidos | contrato quebrado, dado de outro cliente |
| Cálculo, preço, rota | casos com resultado conferido à mão ou por outra implementação | valor errado sem aviso |
| Renderização, tela | imagens de referência com tolerância | elemento que some |
| IA, agentes | conjunto de perguntas com resposta e fonte validadas | afirmação sem evidência |

- A verdade é da pessoa. O agente propõe a ficha; ela confere no fonte. O passo a passo está em [truth.md](truth.md).
- Sorteie com semente e por estratos, para os casos raros entrarem.
- Ferramenta externa serve de régua, não de fonte.
- A verdade validada só muda em passo próprio. Nunca para um passo passar.
- Separe "errado com certeza" de "não sei". Um "não sei" honesto não é erro grave.

## O formato

O medidor do projeto grava um JSON com a categoria de cada caso:

```json
{ "PL-001": "certa", "PL-002": "nao_sei", "PL-003": "errada" }
```

A previsão tem só o que muda: `{ "PL-002": "certa" }`. Caso que sai da medição é previsto como `"ausente"`.

Os scripts ficam em `tools/enki/` do projeto. Sem as travas instaladas, use os da pasta `scripts/` desta skill.

**A primeira linha de base,** quando ainda não há com o que comparar:

```
node tools/enki/gate.js --novo new.json --grave errada --certas certa --gravar-base base.json --aprovado-por "Nome, 2026-01-31"
```

**Nas paradas:**

```
node tools/enki/gate.js --hash forecast.json
node tools/enki/gate.js --base base.json --novo new.json --previsao forecast.json --grave errada --certas certa
node tools/enki/gate.js --base base.json --novo new.json --previsao forecast.json --grave errada --certas certa \
  --gravar-base base.json --aprovado-por "Nome, 2026-01-31"
```

Reprova quando:
- um caso entra numa categoria grave, **mesmo previsto**;
- um caso muda fora da previsão, ou o previsto não acontece;
- uma categoria certa perde caso fora da previsão;
- um caso some ou aparece sem estar previsto.

Saídas: 0 aprovado, 1 reprovado, 2 não conseguiu medir. "Não mediu" nunca conta como aprovado.

A linha de base **não é gravada se o portão reprovou**. Erro grave que a pessoa aceitou entra com `--erro-conhecido PL-003` e fica escrito na spec e no estado; sem isso, a linha de base transforma o erro em normal.

O `--aprovado-por` é um registro, não uma prova. Só escreva nele o que a pessoa disse na conversa.

## O que vai para o CI

Portão que só roda na máquina de alguém depende de alguém lembrar. Ponha no CI a parte que não precisa de dado privado (casos sintéticos, amostra pública). O que ficar de fora vai escrito na spec, como conferência local.
