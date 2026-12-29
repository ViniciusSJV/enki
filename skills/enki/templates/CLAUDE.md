# <Projeto>

**Comece por [docs/plan/status.md](docs/plan/status.md).** O plano é [plan.md](docs/plan/plan.md); as decisões, [decisions.md](docs/plan/decisions.md).

## O que é e o que não faz
<Duas frases.>

## Regras fixas
- O agente propõe; a pessoa valida. Sem "validado", não há commit. Push só a pedido, nunca forçado.
- O portão decide se um passo passa. Erro grave aqui é: <…>.
- A verdade validada (`<pasta>`) só muda em passo próprio.
- Afirmação sobre o código leva `ARQUIVO:linha` e diz se foi verificada.
- Commits em <idioma>, <com ou sem acentos>, sem coautoria.
- Um passo só fecha com o CI verde em <sistemas>.

## Como trabalha uma sessão
Lê só este arquivo, o estado e a spec do passo. Uma parada por vez. Relatório em `docs/reports/step-NN/`.

## Comandos
Só o de hoje. O resultado de rodadas antigas fica nos relatórios.

| Para quê | Comando | Último resultado |
|---|---|---|
| Testes | | |
| Portão | | |
| CI depois do push | `node tools/enki/ci-green.js --repo … --sha … --jobs …` | |

## Congelado
<…>

## Vocabulário
<Palavra: o que quer dizer neste projeto.>
