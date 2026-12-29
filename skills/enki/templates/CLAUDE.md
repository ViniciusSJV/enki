# <Projeto>

**Comece por [docs/plan/status.md](docs/plan/status.md).** O plano é [plan.md](docs/plan/plan.md); as decisões, [decisions.md](docs/plan/decisions.md).

## O que é e o que não faz
<Duas frases.>

## Regras fixas
- O agente propõe; a pessoa valida. Sem "validado", não há commit. Push só a pedido, nunca forçado.
- O portão decide se um passo passa. Erro grave aqui é: <…>.
- A verdade validada (`<pasta>`) só muda em passo próprio.
- Afirmação sobre o código leva `ARQUIVO:linha` e diz se foi verificada.
- Campo, regra ou limite que nasceu de uma decisão leva no código um comentário curto, em <idioma>: o que é, o porquê e a origem (`<Step 3 (D-49): ...>`). Decisão trocada, comentário trocado no mesmo commit.
- Commits em <idioma>, <com ou sem acentos>, sem coautoria.
- Um passo só fecha com o CI verde em <sistemas>.

## Como trabalha uma sessão
Lê só este arquivo, o estado e a spec do passo. Uma parada por vez. Relatório em `docs/reports/step-NN/`.

## Comandos
Só o de hoje. O resultado de rodadas antigas fica nos relatórios.

| Para quê | Comando | Último resultado |
|---|---|---|
| Testes | | |
| Portão | `node tools/enki/gate-run.js` (na parada, com `--forecast <previsão>`) | |
| CI depois do push | `node tools/enki/ci-green.js --repo … --sha … --jobs …` | |

<Se o projeto já tinha um processo: a tabela "no Enki se chama → aqui fica em".>

## Congelado
<…>

## Vocabulário
<Palavra: o que quer dizer neste projeto.>
