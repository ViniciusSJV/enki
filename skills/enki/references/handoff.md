# Passagem de sessão

A sessão seguinte não viu a conversa. O que não estiver escrito se perde.

Há dois arquivos, com papéis diferentes:

| Arquivo | Guarda | Quem atualiza |
|---|---|---|
| `docs/plan/inbox.md` | decisões tomadas e ainda não transcritas, com o próximo número livre | quem ouviu a decisão, na hora |
| `docs/plan/handoff.md` | onde a conversa parou ([modelo](../templates/handoff.md)) | quem avalia, a cada parada |

Regras:

- **Um bloco só, o atual.** Ao atualizar, substitua. O que já aconteceu está nos relatórios e no Git; empilhar blocos "histórico" faz a próxima sessão ler o que não vale mais.
- Escreva o que está **pronto e sem commit**, o que está **commitado e sem push**, e o que o CI disse, com o hash.
- Diga de onde veio cada informação: conferida por quem escreve ou só relatada pela sessão.
- Commit que apareceu no remoto sem sessão (edição pelo site, outro agente): registre como esperado ou investigue. Nunca reescreva o histórico por isso.
- Conversa longa: avise a pessoa e proponha abrir outra, depois de atualizar a passagem.

Toda mensagem para outra sessão termina com:

```
Sessão: <nova | a mesma>.
Você me traz: <arquivos, e só esses>.
```
