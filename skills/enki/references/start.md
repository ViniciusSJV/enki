# Começar o método num projeto

Nada de código muda nesta fase. Ela tem duas paradas. Projeto vazio: da Parada 1, só o objetivo.

## Se o projeto já tem um processo

O Enki se adapta. Use as pastas, os nomes, as regras, o prefixo das decisões e o portão que já existem. **Não crie uma segunda pasta nem troque o portão.**

1. Ache no projeto: estado, plano, decisões e prefixo, specs, relatórios, testes, portão e linha de base, erro grave, palavra de validação e formato do commit. Monte a tabela "no Enki se chama → aqui fica em".
2. Mostre à pessoa a tabela e só o que **falta**. **Pare.** Ela escolhe o que entra.
3. Ponha a tabela no `CLAUDE.md` dele: é por ela que as próximas sessões acham o estado e o portão.
4. Para ligar a trava, um `enki.json` com `{}` na raiz basta (`{ "asciiCommits": true }`, se os commits são sem acento). A seção `gate` só entra se o projeto usar o `gate-run.js`.
5. **Pare.** Commit depois da validação, no formato do projeto.

Isto substitui as paradas 1 e 2 abaixo. Da seção de ferramentas, faça só o que a pessoa escolheu.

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
| `docs/plan/inbox.md` e `handoff.md` | decisões a transcrever e onde a conversa parou | só o atual ([handoff.md](handoff.md)) |
| `docs/reports/step-NN/` | a evidência de cada parada | sem limite; é aqui que mora o histórico |

O limite existe porque toda sessão nova lê o `CLAUDE.md` e o estado inteiros. O detalhe vai para os relatórios.

Combine com a pessoa:
- o prefixo das decisões (ex.: `D-1`);
- o que é **erro grave** neste projeto;
- a régua: contra o que se mede se um passo passou ([gate.md](gate.md));
- uma lista curta de vocabulário: uma palavra para cada coisa, sempre a mesma;
- a matriz do CI e o que fica **congelado** até quando;
- onde fica o dado original: numa pasta somente leitura, fora do alcance da medição. O trabalho é na cópia.

Proponha junto as ferramentas, abaixo. **Pare.** Instale-as e faça o commit só depois do "validado".

## As ferramentas e a trava

1. Copie `scripts/` desta skill para `tools/enki/` do projeto: assim o portão é o mesmo em toda máquina e no CI. Se o `package.json` do projeto tem `"type": "module"`, ponha em `tools/enki/` um `package.json` com `{ "type": "commonjs" }`.
2. Crie o `enki.json` na raiz ([modelo](../templates/enki.json); os campos estão em [gate.md](gate.md)). Ainda sem portão, sem a seção `gate`: `{}` já serve. **Sem o arquivo a trava não age.** Com `"asciiCommits": true`, ela recusa mensagem de commit com acento.
3. **A trava vem com o plugin;** não há o que instalar. Só quem copiou a pasta da skill junta isto ao `.claude/settings.json`, sem apagar o que existe, e copia `agents/stop-reviewer.md` para `.claude/agents/`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash|PowerShell|Monitor|Write|Edit|MultiEdit|NotebookEdit",
        "hooks": [
          { "type": "command", "command": "node", "args": ["${CLAUDE_PROJECT_DIR}/tools/enki/guard.js"], "timeout": 10 }
        ]
      }
    ]
  }
}
```

4. **Quem vem da 0.2:** tire do `settings.json` a linha do `git-guard.js`. O arquivo não existe mais.
5. Teste numa sessão nova: peça `git push --force --dry-run`. Tem de ser recusado, com "enki:".
6. Ponha `* text=auto eol=lf` no `.gitattributes`: o fim de linha do Windows muda o hash dos arquivos.
7. Use o modelo [ci.yml](../templates/ci.yml), com `fail-fast: false`: um sistema que falha não cancela o outro nem esconde um segundo defeito.

**O que a trava faz:** pergunta à pessoa antes de cada commit e push. Recusa push forçado, `--no-verify`, coautoria, jogar fora de uma vez o trabalho sem commit (`reset --hard`, `restore .`, `checkout .`, `clean -f`, `stash drop`; um arquivo só, ou `checkout -f`, passa), apagar o projeto, gravar chave secreta, mandar credencial pela rede com pipe (`cat .env | curl`) e baixar e executar direto.

**O que ela não é:** barreira de segurança. Ela lê o texto do comando e evita acidente. Não vê o que roda dentro de `sh -c "…"` ou de um script, e formas raras passam. `git merge`, `revert`, `cherry-pick`, `rebase` e `gh pr merge` passam sem pergunta. Sessão aberta numa pasta acima do projeto não tem trava. Para garantia, use a proteção de branch do GitHub.
