# Implementar uma parada

Uma sessão nova por passo. Uma parada por vez.

## 1. Entrar

- Leia **só** o `CLAUDE.md`, o `docs/plan/status.md` e a spec do passo. Abra outro documento só na seção que a spec cita.
- Rode `git fetch`, `git status` e `git log -3`. Commit no remoto que a sessão não esperava: mostre à pessoa antes de seguir. Traga por fast-forward e não reescreva o histórico.
- Se houver decisões na caixa para este passo, transcreva primeiro.
- Confirme que a pessoa autorizou **esta** parada.

## 2. Prever antes de rodar

Escreva a previsão antes de compilar ou rodar a mudança:
- "nenhuma resposta muda"; ou
- a lista dos casos que mudam, de qual categoria para qual.

Grave em arquivo, calcule o hash e ponha o hash no relatório (`node tools/enki/gate.js --hash forecast.json`). **Depois do resultado, a previsão não se edita.** Se errou, o erro vai ao relatório com a explicação. É isso que separa entender a mudança de ajustar a história ao resultado.

## 3. Mudar

- Faça só o que a spec diz. O resto vai para "Para o fechamento" no relatório.
- Cada caso perigoso ganha um teste.
- **Desligue a regra e rode os testes novos.** Os da regra têm de falhar. Os de guarda (que conferem que a regra não se aplica) continuam passando. Diga quantos falharam.
- Teste antigo que mudou de expectativa precisa da aprovação da pessoa, um a um.
- Trabalhe sobre cópia dos dados reais e confira no fim, por hash, que o original não mudou.

## 4. Medir

Meça o código que está na pasta: compile antes, e registre no relatório o hash das fontes medidas. Programa velho dá medida errada sem aviso. Se o código mudar depois, mesmo num comentário, a medida é de outro código.

- Os testes do projeto, com o comando exato, o código de saída, quantos passam, falham e são ignorados, e quantos avisos.
- O portão contra a linha de base, com a previsão.
- A **tabela de transição:** cada caso que mudou, antes, depois e por quê.
- A comparação no conjunto grande, se a mudança altera regra.
- O tempo, se puder ter piorado: rodadas intercaladas (antiga, nova, antiga, nova) e a mediana.

Mudou algo fora da previsão, ou apareceu erro grave: **pare ali** e relate. Não conserte para o número bater.

## 5. Chamar o revisor

No tamanho completo, passe ao subagente `stop-reviewer` (`enki:stop-reviewer`, se veio por plugin) só os caminhos: a spec, o relatório, a previsão e o diff. Não passe a sua conclusão. Leve ao relatório o que ele achou, inclusive onde discorda de você.

Se o subagente não existir na sessão, diga isso no relatório. Não escreva que houve revisão separada.

## 6. Parar

Escreva o relatório pelo [modelo](../templates/stop-report.md) e pare. Sem commit.

**Depois do "validado":**
1. faça os ajustes de documento que a pessoa pediu e mostre o que mudou desde a versão validada;
2. confira que o código é o mesmo que passou no portão (hash ou `git diff`); se mudou, o portão roda de novo;
3. faça o commit só dos arquivos listados;
4. push só se a pessoa pedir; depois dele, `node tools/enki/ci-green.js` ([close.md](close.md) explica as saídas).
