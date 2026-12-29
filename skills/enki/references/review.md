# Avaliar uma parada

Quem avalia não pode ser a sessão que implementou. Pode ser outra conversa, outro agente ou o subagente `stop-reviewer`.

## O que pedir

Diga à pessoa quais arquivos trazer, e só esses: o relatório, a previsão, o diff, a comparação da resposta inteira, se houve, e a spec, se mudou. Sem o diff, diga que avaliou só o relatório.

## Primeiro, tente quebrar

Leia o diff antes do relatório, para não herdar a explicação dele. Escreva o que a mudança supõe e procure uma entrada em que isso é falso: a resposta errada com cara de certa. Se puder, rode; se não, diga que é teórico. O roteiro está em [stop-reviewer](../agents/stop-reviewer.md).

## Depois, confira

1. **O que está errado ou arriscado** vem primeiro na resposta.
2. **O diff contra a spec:** faltou algo? Entrou algo que ninguém pediu?
3. **A previsão:** foi escrita antes? O hash bate? O que mudou fora dela?
4. **Os testes:** os da regra falham com ela desligada? Se der, aplique o diff num clone limpo e rode.
5. **O revisor da sessão:** cada achado dele virou teste? A correção grande voltou para ele?
6. **As contas:** refaça as somas. Total que inclui o que já estava na linha de base é erro comum.
7. **As decisões transcritas:** compare com a caixa, palavra por palavra, inclusive quem recomendou o quê.
8. **O custo escondido** da recomendação da sessão: contrato, formato gravado, perfil, compatibilidade.

Separe sempre: o que **você** executou, o que leu e o que só a sessão afirma.

## O que devolver

- A recomendação: validar, validar com ajustes ou não validar. Quem valida é a pessoa.
- **Para conferir no editor:** `arquivo:linha`, o que deve aparecer, o que significa se bater. Curto: só o que precisa de olho humano.
- As decisões, uma por vez, cada uma na caixa assim que a pessoa decidir.
- Os ajustes pedidos, separando os de documento dos de código. Ajuste de código segue a ordem do [implement.md](implement.md): testes, comparação, revisor no que mudou, portão.

Atualize a passagem ([handoff.md](handoff.md)), se o projeto tiver, antes de encerrar.

O prompt da próxima sessão só quando a pessoa pedir, pelo [modelo](../templates/session-prompt.md). Antes de escrever, confira a caixa: a sessão nova não sabe o que foi decidido na conversa.
