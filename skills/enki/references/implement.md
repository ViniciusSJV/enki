# Implementar uma parada

Uma sessão nova por passo. Uma parada por vez.

## 1. Entrar

- Leia **só** o `CLAUDE.md`, o `docs/plan/status.md` e a spec do passo. Abra outro documento só na seção que a spec cita.
- Rode `git fetch`, `git status` e `git log -3`. Commit no remoto que a sessão não esperava: mostre à pessoa antes de seguir. Traga por fast-forward e não reescreva o histórico.
- Se houver decisões na caixa para este passo, transcreva primeiro.
- Confirme que a pessoa autorizou **esta** parada.
- A spec pede algo que o projeto chama de erro grave, ou se contradiz? Pare e pergunte antes de mudar o código.

## 2. Prever antes de rodar

Escreva a previsão antes de compilar ou rodar a mudança: "nenhuma resposta muda", ou a lista dos casos que mudam, de qual categoria para qual. No arquivo do portão, some o que as paradas anteriores do passo já mudaram ([gate.md](gate.md)).

Grave junto do relatório, um arquivo por parada, e ponha nele o hash: `node tools/enki/gate.js --hash forecast.json`, com o caminho do seu arquivo. Sem `tools/enki/` no projeto, use o script da pasta desta skill. **Depois do resultado, a previsão não se edita.** Se errou, o erro vai ao relatório com a explicação. É isso que separa entender a mudança de ajustar a história ao resultado.

## 3. Mudar

- Faça só o que a spec diz. O resto vai para "Para o fechamento" no relatório.
- Cada caso perigoso ganha um teste. Rode **todos** os testes a cada mudança, não só os novos.
- **Desligue a regra e rode os testes novos.** Os da regra têm de falhar. Os de guarda (que conferem que a regra não se aplica) continuam passando. Diga quantos falharam.
- **Teste antigo que quebra é parada.** Mostre à pessoa. A expectativa só muda com a aprovação dela, uma a uma.
- Trabalhe sobre cópia dos dados reais e confira no fim, por hash, que o original não mudou.

**Comentários no código.** Campo, regra ou limite que nasceu de uma decisão leva um comentário curto: o que é, o porquê e a origem.

```
// Step 3 (D-49): null means the file was not read, not "no calls". Absent before v0.4.
```

- Tem de fazer sentido sem abrir a decisão; só o número não serve. Diga o que a ausência significa e desde qual versão, quando houver.
- Não comente o que o código já diz. Decisão trocada: o comentário muda no mesmo commit.
- Use o idioma e o prefixo do projeto.

## 4. Comparar a resposta inteira

A ordem é: testes, comparação, revisor, correções, portão uma vez. Se a mudança altera regra, os testes não bastam, e a comparação vem **antes** do revisor, que recebe o resultado:

- **Projeto real e grande:** grave a resposta inteira antes e depois, junto do relatório ou com o caminho nele, e explique cada diferença, não só a contagem.
- **Projeto fabricado:** monte um pequeno com os casos difíceis da regra. A resposta certa vem de **executar** o projeto, não do que você acha.
- **Tempo,** se puder ter piorado: rodadas intercaladas (antiga, nova, antiga, nova) e a mediana.

## 5. Chamar o revisor

Escreva o relatório até aqui e passe ao subagente `stop-reviewer` (`enki:stop-reviewer`, se veio por plugin) só os caminhos: a spec, o relatório, a previsão, o diff e o resultado da comparação. Não passe a sua conclusão.

- **Achado vira teste antes de virar correção.** Veja o teste falhar, corrija, veja passar.
- Correção que altera regra refaz a comparação. A grande volta também ao revisor, só no que mudou; a pequena segue para o portão.
- Leve ao relatório o que ele achou, inclusive onde discorda de você. Sem subagente na sessão, diga que não houve revisão separada.

## 6. Rodar o portão, uma vez

Só quando o código parou de mudar: `node tools/enki/gate-run.js --forecast forecast.json`. Primeiro passo, sem linha de base, ou portão do projeto: veja [gate.md](gate.md). Mudou o código depois, a medida é de outro código e ele roda de novo.

Mudou algo fora da previsão, ou apareceu erro grave: **pare ali** e relate. Não conserte para o número bater. Se o portão reprovar e o código mudar, o que mudou volta ao revisor antes de o portão rodar de novo.

## 7. Parar

Complete o relatório pelo [modelo](../templates/stop-report.md), reabra cada `ARQUIVO:linha` citado e pare. Sem commit.

**Depois do "validado":** faça os ajustes de documento pedidos e mostre o que mudou; confira que o código é o que passou no portão; atualize a linha da parada no estado; faça o commit só dos arquivos listados e do estado. Push só se a pessoa pedir; depois dele, confira o CI ([close.md](close.md)).
