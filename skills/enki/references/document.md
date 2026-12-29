# Documentar um passo: medir e depois escrever a spec

Uma sessão só para isso, sem mudar o código do produto. Os relatórios vão para `docs/reports/documentation-NN/`.

## Parada 1: medir e propor

1. **Ponto de partida:** commit, `git status`, resultado dos testes e hash da linha de base. Diga o esperado e o achado.
2. **Meça o problema** nos dados reais: quantos casos, onde, com exemplos em `ARQUIVO:linha`. Meça também no conjunto grande, não só na amostra.
3. **Se precisar de protótipo,** faça fora do repositório. O resultado dele é **[previsão]**, não prova.
4. **Procure os casos perigosos:** o que faria a mudança dar uma resposta errada com cara de certa? Liste cada um, com a contagem. "0 casos hoje" não elimina o caso: ele vira teste ou limite escrito.
5. **Diga o que o método de medição não pega.**
6. **Esboce a spec** e liste as decisões.

**Pare.** Apresente as decisões uma por vez. Para cada uma: o que é, uma analogia, as opções, o custo de cada opção, a recomendação. Procure o custo que falta antes de recomendar.

Cada decisão tomada vai na hora para a caixa de entrada (`docs/plan/inbox.md`, ou o lugar combinado). O registro diz quem propôs, quem recomendou o quê e as opções recusadas.

## Parada 2: escrever

1. Transcreva as decisões da caixa, sem reinterpretar, e esvazie a caixa.
2. Escreva a spec pelo [modelo](../templates/spec.md).
3. Preencha a tabela **decisão → onde entrou**. Decisão sem linha na tabela está perdida.
4. Atualize a linha do passo no `plan.md` e o "Próximo trabalho" no `status.md`.

**Antes de parar, releia a spec procurando:**
- dois trechos que se contradizem;
- caso perigoso sem teste e sem limite escrito;
- parada sem critério, ou critério que não dá para medir;
- número da medição sem relatório que o sustente;
- citação `ARQUIVO:linha` que não bate mais.

**Pare.** Commit só depois do "validado". A spec validada é o contrato do passo. Se falta verdade para o portão medir, a fase seguinte é [truth](truth.md).

## Se faltar número para decidir

Não chute: proponha um passo só de medição ([exceptions.md](exceptions.md)).

## Como dividir em paradas

- Uma parada por commit. Limpeza, correção e regra nova nunca vão no mesmo commit.
- A ordem é: limpeza (nada muda), correção do que já estava errado, regra nova, fechamento.
- Se uma parada passa do que a pessoa consegue conferir de uma vez, divida (P2, P2b).
- Um achado sem caso real vira limite escrito, não uma parada nova. Isso evita o passo que nunca fecha.
