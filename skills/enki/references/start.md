# Começar o método num projeto

Nada de código muda nesta fase. Ela tem duas paradas.

## Parada 1: mapear

1. **Pergunte o objetivo** em uma frase: o que o projeto deve ser e o que ele **não** faz. Escreva com as palavras da pessoa.
2. **Mapeie pelo fluxo,** a partir de um ponto de entrada, e não pasta por pasta. A fonte é o código. Documento antigo é "diz ser" até o código confirmar.
3. **Grave o mapa** em `docs/reports/mapping/NN-subject.md`, uma parte por sessão, com `ARQUIVO:linha`.
4. **Classifique cada peça:** fica, muda (onde), falta, sai. Na dúvida, fica congelada, sem uso e sem melhora.
5. "Sem uso" achado por busca de texto diz também o que a busca não pega (reflexão, macro, nome montado em execução).

**Pare.** A pessoa valida o mapa e a classificação.

## Parada 2: escrever a base

Use os modelos de `templates/`:

| Arquivo | O que guarda | Limite |
|---|---|---|
| `CLAUDE.md` | regras fixas, vocabulário e comandos | 150 linhas; só o estado de hoje, sem histórico |
| `docs/plan/status.md` | onde estamos, próximo trabalho, congelado, para acompanhar | 150 linhas; passo fechado vira uma linha |
| `docs/plan/plan.md` | os passos, a ordem, o objetivo de cada um e de que dependem | uma linha por passo na tabela |
| `docs/plan/decisions.md` | índice: uma linha por decisão, com link | o texto fica em `docs/plan/decisions/step-NN.md` |
| `docs/plan/spec-NN-name.md` | o contrato do passo | escrita na fase `document` |
| `docs/reports/step-NN/` | a evidência de cada parada | sem limite; é aqui que mora o histórico |

O limite existe porque toda sessão nova lê o `CLAUDE.md` e o estado inteiros. O detalhe vai para os relatórios.

Combine com a pessoa:
- o prefixo das decisões (ex.: `D-1`);
- o que é **erro grave** neste projeto;
- a régua: contra o que se mede se um passo passou ([gate.md](gate.md));
- a matriz do CI e o que fica **congelado** até quando.

**Pare.** Commit só depois do "validado".

## As travas

Texto pode ser esquecido no meio de uma sessão longa. As travas não. Proponha a instalação e espere o sim:

1. Copie `scripts/` para `tools/enki/` do projeto e `agents/stop-reviewer.md` para `.claude/agents/`.
2. Junte isto ao `.claude/settings.json`, sem apagar o que já existe:

```json
{
  "permissions": {
    "ask": ["Bash(git commit *)", "Bash(git push *)"]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node",
            "args": ["${CLAUDE_PROJECT_DIR}/tools/enki/git-guard.js"]
          }
        ]
      }
    ]
  }
}
```

- O `ask` faz o Claude Code perguntar antes de cada commit e de cada push, também no modo automático.
- O hook recusa push forçado, `--no-verify`, coautoria e as formas que o `ask` não reconhece (`git -C pasta push`). Com `--ascii` no fim dos `args`, recusa também mensagem de commit com acento.
- **O que isso não pega:** um comando escondido em `sh -c "…"`, dentro de um script ou por outro programa. É uma trava contra esquecimento, não contra má-fé. Para garantia, use a proteção de branch do GitHub.

3. Teste as travas numa sessão nova: peça um `git push --force --dry-run`. Ele tem de ser recusado.
4. Use o modelo [ci.yml](../templates/ci.yml), com `fail-fast: false`: assim um sistema que falha não cancela o outro e não esconde um segundo defeito.
