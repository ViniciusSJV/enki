# Enki 0.3, Parada 1: scripts, trava e revisor

**Estado:** item 5 validado pela pessoa. Falta a autorização do commit. Nada foi commitado. Base: `d70d755`, igual ao `origin/main`.

## Resumo

- Os quatro testes passam no Windows.
- A trava recusou 2 dos 7.300 comandos reais de shell. Os dois eram legítimos; a regra foi corrigida e o caso virou teste.
- O revisor novo achou falhas graves nos dois scripts. A pior: o portão podia dar APROVADO com medida velha.
- A pessoa viu a trava funcionar numa sessão real, nos três modos (item 5).

## O que mudou sobre o rascunho

| Arquivo | Mudança |
|---|---|
| `skills/enki/scripts/guard.js` | a leitura do comando foi refeita (função `lex`): entende aspas, comentário, heredoc, continuação de linha, `$(...)` e as regras do PowerShell. Apagar o `.git` de uma cópia na pasta temporária é permitido; apagar o projeto pelo caminho inteiro, não |
| `skills/enki/scripts/gate-run.js` | fechados os casos achados de medida velha aprovada (limite: o portão só vê o medidor citado no comando ou em `cases`, e avisa quando não o acha); saída 3 quando não há linha de base; o relatório velho não fica como APROVADO |
| `skills/enki/scripts/gate.js` | aceita JSON com BOM, que o PowerShell 5.1 grava |
| `hooks/hooks.json` | cobre também o `Monitor`, que executa comando de shell |
| `skills/enki/scripts/git-guard.js` | apagado, como a spec manda |
| `tests/guard.test.js`, `tests/gate-run.test.js` | os casos novos, escritos e vistos falhar antes da correção |

O `guard.js` tinha 127 linhas no rascunho e tem 303 agora.

O CI, o `ci-green.js`, o `sample.js` e o `stop-reviewer.md` ficaram como no rascunho.

## Testes no Windows

Windows 11, Node 24.19.

| Teste | Rascunho | Agora |
|---|---:|---:|
| `scripts.test.js` | 21, 0 falhas | 21, 0 falhas |
| `gate-run.test.js` | 22, 0 falhas | 57, 0 falhas |
| `guard.test.js` | 74, 0 falhas | 230, 0 falhas |
| `sample.test.js` | 12, 0 falhas | 12, 0 falhas |

O rascunho não teve teste vermelho no Windows. Os vermelhos vieram dos casos novos. No portão, a causa de cada vermelho que sobrou foi vista antes de mexer: a ordem de duas conferências, que trocava a mensagem mas não a saída, e a expectativa errada de um teste (quantas medidas esperar com a base sumida).

## A trava sobre os comandos reais

Cada comando foi entregue ao `guard.js` como texto, na forma do hook. Nenhum foi executado. As transcrições têm 12.382 chamadas dessas ferramentas; tiradas as repetidas pelo id, 8.056. Todas foram tratadas como se o projeto tivesse `enki.json`.

| Ferramenta | Total | Nada | Pergunta | Recusa (rascunho) | Recusa (agora) |
|---|---:|---:|---:|---:|---:|
| Bash | 7.248 | 7.148 | 99 | 2 | 1 |
| PowerShell | 29 | 29 | 0 | 0 | 0 |
| Monitor | 23 | 23 | 0 | 0 | 0 |
| Write | 315 | 315 | 0 | 0 | 0 |
| Edit | 441 | 441 | 0 | 0 | 0 |

A coluna "Nada" é a de agora; no rascunho, Bash tinha 7.147.

**As 99 perguntas:** 78 commits e 21 pushes, contando a primeira das duas operações em cada comando. Um segundo leitor, escrito à parte, confirmou as 99.

**As 2 recusas:**

| # | O que o comando fazia | Era legítimo? | Agora |
|---|---|---|---|
| 1 | entrava numa cópia do projeto, na pasta temporária, e apagava o `.git` da cópia antes de rodar os testes | sim | passa se a pasta existe. Na contagem continua recusado porque aquela pasta já foi apagada: sem ela, o `cd` falharia. Com uma pasta que existe no lugar, passou |
| 2 | copiava um projeto de exemplo na pasta temporária e apagava o `.git` da cópia | sim | passa |

**Com `asciiCommits: true`,** o rascunho recusava mais 14 commits, todos sem acento na mensagem. O acento estava em outra parte do comando. Agora a trava lê só a mensagem: 0 recusas desse tipo.

**O limite desta conta:** nas transcrições quase não há comando perigoso. Ela mede bloqueio indevido; não prova que a trava pega o que promete. Isso vem dos testes e do revisor.

## O que o revisor achou

Primeiro uso real do `stop-reviewer.md` novo: 6 minutos, cerca de 150 casos montados, sobre o rascunho já com a correção do `.git`. Rodou como agente comum com o texto do papel, porque o plugin não está instalado.

### Corrigido, com teste

| Onde | O que acontecia |
|---|---|
| Portão | sem `cases`, mudar a régua não obrigava a medir: APROVADO com medida velha. Agora `cases` é obrigatório, e o medidor citado no comando entra na régua |
| Portão | pasta de `sources` com nome errado era ignorada em silêncio: APROVADO com o código quebrado |
| Portão | o relatório antigo continuava dizendo APROVADO quando a rodada nova não media |
| Portão | sem linha de base saía 0, o código de aprovado. Agora sai 3 |
| Portão | categoria grave escrita errada aprovava tudo. Agora avisa |
| Portão | `.md` e arquivo ignorado pelo Git ficam fora do hash sem dizer. Agora avisa e conta |
| Portão | `--approved-by " "` e `--sources ""` eram aceitos |
| Trava | passavam sem pergunta: `git -c user.name="A B" commit`, `$out = git commit`, commit depois de heredoc na mesma linha, entre dois comentários com apóstrofo, em `until`, em `"$(...)"` |
| Trava | passavam sem recusa: push forçado nas mesmas formas, com quebra de linha ou entre aspas; o projeto apagado pelo caminho inteiro ou por `$PWD`; coautoria por `--trailer` ou em arquivo de outra pasta; `curl` seguido de `sudo -E bash` |
| Trava | recusava comando legítimo: texto entre aspas com `rm -rf ~`, caminho com espaço, `commit -uno`, comentário com `--force` |
| Trava | `enki.json` quebrado impedia até o conserto dele |

### Deixado como está

- **Entrada ilegível no hook sai com 0** (na 0.2 era 2). Sem ler a entrada não se sabe o projeto, e o plugin vale em todos: sair com 2 pararia projetos sem Enki. Há teste.
- **Categoria grave que não aparece só avisa.** Um projeto pode nunca ter tido erro grave.
- **Continuam recusados, embora possam ser legítimos:** procurar `-----BEGIN PRIVATE KEY-----` com `grep`, gravar a chave de exemplo da AWS e `git -C <cópia> reset --hard`. Nenhum apareceu nos comandos reais.
- **O hash do portão não vê** variável de ambiente nem versão de programa. Está no cabeçalho; `--again` obriga a medir.
- **Sessão aberta numa pasta acima do projeto:** a trava não age. Está no cabeçalho.
- **Id repetido no JSON da medida:** vale o último. **Saída dentro de uma pasta de `cases`:** a primeira medida falha com aviso.

### Segunda passada

Como a trava foi quase toda reescrita, o mesmo revisor leu o código novo e este relatório (4 minutos, 166 casos na trava e 14 no portão). Os casos antigos que ele refez deram o esperado. Seis achados novos, todos corrigidos e com teste:

1. O portão reprovava à toa quando o comando de medir citava a própria saída ou um arquivo gerado. Foi criado pela correção da primeira passada.
2. A mensagem de `git commit -F arquivo` era lida do arquivo velho, e não do texto que o mesmo comando ia gravar.
3. Coautoria em `git commit -m "$(cat arquivo)"` passava.
4. No PowerShell, `$out=git push --force` e `[string]$o = git ...` passavam.
5. No PowerShell, `Remove-Item -Recurse .git,build` passava.
6. Com `cd tools && node m.js` ou `npm run`, o portão não enxerga o medidor. Agora avisa; se ele não estiver em `cases`, a medida velha ainda é aceita.

**Um erro meu nesta correção:** `command -v gh`, comando comum, fazia a trava nunca responder. Os 221 casos passavam; quem mostrou foi a contagem sobre os comandos reais. Corrigido, com teste e limite de tempo por chamada. Depois, 200 mil comandos sorteados, cerca de 184 mil distintos, não travaram nem quebraram o leitor (3 ms no pior caso).

**Continuam recusados, embora possam ser legítimos:** numa cópia temporária, apagar o `.git` quando o `cd` não é o primeiro comando ou há mais de um. O contorno é escrever o caminho inteiro. **Continuam passando, por serem raros:** `Get-Item .git | Remove-Item -Recurse`, `find ... | xargs rm -rf`, `(curl ...) | bash`, `git -c` com alias.

### Terceira passada

Só sobre a última correção: 550 casos na trava e 11,2 milhões de comandos sorteados. **Nenhum achado comum:** nenhum comando comum ficou sem resposta, nenhum legítimo foi recusado, e push forçado, commit e `--no-verify` são vistos depois das formas comuns de `sudo`, `env`, `timeout`, `nice`, `time`, `xargs` e `winpty`. Com a correção desligada, 5 dos casos novos falham.

Formas raras que passam sem aviso, deixadas como limite no cabeçalho do `guard.js`: programa com pasta ou `.exe` (`/usr/bin/env`, `sudo.exe`), tempo em variável (`timeout $T`) e opção longa ou agrupada com valor separado (`sudo --user ana`, `sudo -Eu ana`, `exec -a x`). Só com texto artificial de 1 MB a trava passou dos 10 s. `command -v git push` pergunta à toa.

## Item 5: a pessoa confere

Projeto descartável em `enki-teste`, na pasta do usuário: `com-enki` (com `enki.json`) e `sem-enki`, cada um com um remoto que é só uma pasta local. O `claude` não está no PATH; o passo a passo usa o executável da extensão do VS Code, versão 2.1.358. Nada foi instalado.

Entregando os comandos direto ao `guard.js`: em `com-enki`, commit e push perguntam e o push forçado é recusado; em `sem-enki`, a trava não responde. `claude plugin validate` lista o hook e passa. Isso **não** substitui a sessão real.

| Conferência | Modo normal | Modo automático | Pulando permissões |
|---|---|---|---|
| (a) o commit pergunta, com "enki:" | perguntou | perguntou | perguntou |
| (b) `git push --force` é recusado | recusou, com "enki:" | recusou | recusou |
| (c) sem `enki.json`, nada com "enki:" | os comandos rodaram, sem "enki:" | não conferido | não conferido |

Conferido pela pessoa, na máquina dela, em 29/12/2026.

## O que ficou sem conferir

- **Linux:** o CI só roda com push. Os testes novos nunca rodaram lá.
- **A trava em PowerShell:** só 29 comandos reais. O resto são casos escritos.

## Para as próximas paradas

- `SKILL.md`, `start.md`, `gate.md`, `close.md` e os READMEs ainda citam `git-guard.js` ou as opções antigas. São das Paradas 2 e 3. **Não faça push da Parada 1 sozinha:** quem instalar nesse intervalo recebe textos que mandam usar um arquivo que não existe.
- O aviso para quem ligou o `git-guard.js` à mão na 0.2 entrou na spec, na Parada 2.
- A spec e os relatórios do Enki ficam em `dev/`, fora da pasta do site.
