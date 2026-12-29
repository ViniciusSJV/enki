# O portão: contra o que se mede

"Os testes passam" diz que o que você lembrou de testar continua igual. O portão responde outra pergunta: **o que mais mudou, e era para mudar?**

**Se o projeto já tem um portão, use o dele.** Daqui valem só as regras: previsão antes, reprovado não grava, erro grave para. Se ele não aceita previsão, compare a lista de mudanças dele com a sua: igual e sem erro grave, fora o que a pessoa aceitou por escrito, conta como aprovado. Diga no relatório a saída real e como comparou.

## Escolha a régua

| Tipo de projeto | Régua possível | Erro grave típico |
|---|---|---|
| Análise de código, busca, extração | amostra sorteada, com a verdade validada por pessoa | resposta errada dada como certa |
| API ou serviço | respostas gravadas de um conjunto de pedidos | contrato quebrado, dado de outro cliente |
| Cálculo, preço, rota | casos com resultado conferido à mão ou por outra implementação | valor errado sem aviso |
| Renderização, tela | imagens de referência com tolerância | elemento que some |
| IA, agentes | conjunto de perguntas com resposta e fonte validadas | afirmação sem evidência |

- A verdade é da pessoa, e só muda em passo próprio, nunca para um passo passar ([truth.md](truth.md)).
- Ferramenta externa serve de régua, não de fonte.
- Separe "errado com certeza" de "não sei". Um "não sei" honesto não é erro grave.

## O `enki.json`

O medidor é um programa do projeto. Ele grava a categoria de cada caso: `{ "PL-001": "certa", "PL-002": "nao_sei" }`. O `enki.json`, na raiz ([modelo](../templates/enki.json)), diz como medir:

| Campo de `gate` | O que é |
|---|---|
| `measure`, `compile` | os comandos; `compile` é opcional |
| `output` | o JSON que o medidor grava, ignorado pelo Git |
| `sources` | as pastas do código medido |
| `cases` | **obrigatório:** os casos, a verdade e o medidor. Mudou um deles, mede de novo |
| `originals` | opcional: dados que a medição não pode mudar |
| `serious`, `right` | as categorias de erro grave e as certas |
| `baseline`, `report` | a linha de base, no Git, e o relatório, fora de `sources` e `cases` |

## Rodar

```
node tools/enki/gate-run.js --forecast forecast.json
```

A previsão tem só o que muda: `{ "PL-002": "certa" }`; caso que sai é previsto como `"ausente"`. Ela é contra a linha de base **gravada**, que só muda no fechamento: da segunda parada em diante, inclua também o que as paradas anteriores do passo já mudaram.

| Saída | O que é |
|---|---|
| 0 | aprovado |
| 1 | reprovado: caso em categoria grave, **mesmo previsto**; mudança fora da previsão; previsto que não aconteceu; caso que some ou aparece |
| 2 | não mediu, ou o pedido está errado; nunca conta como aprovado |
| 3 | só mediu: não há linha de base |

**Primeiro passo, ainda sem linha de base:** `--forecast` dá saída 2. Rode sem ele (saída 3; 1, se houver erro grave), confira a previsão à mão e diga no relatório que o portão só mediu. A primeira base é gravada na 3b, depois do "pode gravar":

```
node tools/enki/gate-run.js --record --approved-by "Nome, 2026-01-31"
```

- **Mesmo código, régua e dados:** ele reaproveita a medida e diz isso. `--again` obriga a medir.
- **Leia os `AVISO`** e leve ao relatório: categoria grave que não aparece em nenhum caso (confira o nome uma vez; sem erros, é o esperado), arquivos fora do hash, medidor não encontrado.
- **O hash não vê:** variável de ambiente, versão de programa, `.md` e arquivo ignorado pelo Git em `sources`, nem medidor chamado por `npm run` ou depois de um `cd`, se não estiver em `cases`. Na dúvida, `--again`.
- Reprovado, a linha de base **não é gravada**. Erro grave que a pessoa aceitou entra com `--known-error PL-003` e fica escrito na spec e no estado.
- `--approved-by` é um registro, não uma prova: só o que a pessoa disse na conversa.

Medida feita por outro caminho: `gate.js --base base.json --new new.json --serious errada --right certa` compara dois JSON.

## O que o portão não pega

Ele só vê os casos da régua. Regra errada em caso que ninguém pôs lá passa. Quem pega isso é o revisor, os testes e a comparação da resposta inteira ([implement.md](implement.md)).

## O que vai para o CI

Ponha no CI a parte que não precisa de dado privado (casos sintéticos, amostra pública). O que ficar de fora vai escrito na spec, como conferência local.
