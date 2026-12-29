# Enki 0.3: o que o estudo do Librarian mudou

**Estado:** fechada em 29/12/2026; as três paradas validadas e a 0.3.0 publicada no `main` (`2858cda`, CI run 9). O caminho pelo app continua não conferido. **Tamanho:** completo, em três paradas.

## Objetivo

Pôr no Enki só o que o uso real no Librarian mostrou que pega erro, e tirar o peso que não pegou nada.

## O que se mediu

Estudo de leitura sobre o Librarian (passos 5a a 5i, 29 sessões), feito em 29/12/2026. Os relatórios ficam fora deste repositório, na pasta do estudo, de `parada-1.md` a `parada-3.md`. Foram 29 erros no código, por quem pegou primeiro:

| Quem pegou | Erros |
|---|---:|
| revisão de quem não escreveu o código | 10 |
| testes (antigos 3, novos 3, projeto fabricado 4) | 10 |
| comparação da resposta inteira, antes e depois, em projeto real | 8 |
| checagem de sintaxe | 1 |
| portão, CI, baterias de tela, amostra validada | 0 |

O portão tomou 456 minutos. Parte disso foi medir de novo o mesmo código.

**Limites:** é um projeto, uma pessoa e um método. A conta diz quem pegou **primeiro**; o portão roda por último, então quase tudo já tinha sido pego antes. Zero não prova que ele é inútil. A lista só tem erro que alguém achou.

## O que muda

| # | Mudança | Por quê | Estado |
|---|---|---|---|
| 1 | O revisor passa a tentar **quebrar** a mudança, e não só conferir o relatório | 10 dos 29 | usado na Parada 1; achou medida velha aprovada pelo portão |
| 2 | Achado do revisor vira teste antes de virar correção | os testes foram o que mais pegou por minuto | escrito na Parada 2 |
| 3 | Comparar a resposta inteira, em dado real e grande, em toda mudança de regra | 8 dos 29 | escrito na Parada 2; o `gate.js` já compara caso a caso |
| 4 | Um projeto fabricado, com a resposta tirada da execução | 4 dos 29 | escrito na Parada 2 |
| 5 | Segunda opinião de outro agente sobre a verdade, antes da pessoa | 5 de 201 verdades propostas estavam erradas | escrito na Parada 2 |
| 6 | O portão roda uma vez por código: `gate-run.js` reaproveita a medida se o código, a régua e os dados forem os mesmos | 39 minutos em três rodadas iguais | feito e testado |
| 7 | O pedido é conferido antes de medir | uma opção errada custou 13 minutos | feito e testado |
| 8 | A régua (casos, configuração e portão) entra no hash | furo achado no portão do Librarian | feito e testado |
| 9 | Trava de poucas regras, que vem com o plugin: pergunta antes de `commit` e `push` e recusa poucos comandos | nenhum dano em 7.015 comandos; uma trava larga pararia 84 `rm -rf` legítimos | testado numa sessão real, nos três modos |
| 10 | Sorteio de lotes com semente | já era o método; faltava a ferramenta | feito e testado |

A palavra exata "validado" **não** vira trava: cerca de 21 dos 75 commits do Librarian saíram com outra frase de autorização. Quem confirma é o clique da pessoa.

## O que não muda

O fluxo das fases, os nomes dos arquivos, a licença, os textos em português da skill e o endereço do site.

## Parada 1: scripts, trava e revisor

1. Conferir o que já está na pasta: `skills/enki/scripts/`, `hooks/hooks.json`, `tests/`, o CI e `agents/stop-reviewer.md`. Apagar `git-guard.js`, trocado por `guard.js`.
2. Rodar os quatro testes no Windows.
3. **Medir a trava em comando real:** passar pelo `guard.js` todos os comandos de shell das transcrições na pasta do estudo, só leitura, sem executar nenhum e sem copiar conteúdo de transcrição para este repositório. Contar `deny`, `ask` e nada; abrir **cada** `deny` e dizer se era legítimo.
4. Regra com bloqueio de comando legítimo é corrigida ou tirada, com o caso virando teste.
5. Testar numa sessão real: `claude --plugin-dir` com esta pasta, num projeto descartável com `enki.json`. A pessoa confere no olho que (a) o commit pergunta, (b) `git push --force` é recusado, (c) sem `enki.json` nada acontece. Anotar o que acontece no modo automático e no que pula permissões.
6. Chamar o revisor novo sobre o próprio `guard.js` e o `gate-run.js`. É o primeiro uso real dele.

**Pronto quando:** testes verdes, zero bloqueio de comando legítimo sem explicação, os três itens do 5 vistos pela pessoa.

## Parada 2: os textos da skill e os modelos

| Arquivo | O que entra |
|---|---|
| `SKILL.md` | ferramentas novas; revisor recomendado também no tamanho leve; `git-guard` sai |
| `references/implement.md` | itens 2, 3 e 4; o portão roda uma vez; todos os testes a cada mudança; teste antigo que quebra é parada |
| `references/gate.md` | `gate-run.js`, `enki.json`, a medida reaproveitada, as opções em inglês, e o que o portão **não** pega |
| `references/close.md` | gravar da medida já aprovada, sem medir de novo; `--wait` |
| `references/truth.md` | item 5 e `sample.js` |
| `references/start.md` | `enki.json`; a trava vem com o plugin, e o passo manual para quem copiou a pasta; dado original em pasta somente leitura |
| `references/review.md` | quebrar primeiro, conferir depois |
| `references/rules.md` | a tabela dos 29 erros, com os limites acima |
| `templates/` | `enki.json`; no `stop-report.md`, os casos do revisor e as suposições que ele não quebrou |

Em `start.md`, um aviso: quem ligou o `git-guard.js` à mão na 0.2 tem de tirar a linha dele do `settings.json`, porque o arquivo não existe mais.

Regra do texto: nenhum arquivo cresce mais de um terço. Se entrar algo, veja o que sai.

**Pronto quando:** nenhuma citação a `git-guard.js` nem às opções antigas; todo comando citado nos textos foi executado; todo link interno abre.

## Parada 3: READMEs, site e versão

- `README.md` e `README.pt-BR.md` espelhados; `docs/index.html` e `docs/pt-BR/index.html` com os mesmos fatos.
- Uma seção curta com a tabela dos 29 erros **e os limites**. Não escrever que o portão pega erro de regra.
- Nos dois sites e nos dois READMEs, a instalação pelo marketplace, com o comando do Claude Code e o caminho pelo app (Plugins, Add, Add marketplace), dizendo o que não roda no chat: a trava e o revisor.
- Mostrar no README e no site, em destaque, o resultado do teste real da trava:

  | Modo do Claude Code | git commit | git push --force |
  |---|---|---|
  | Normal | pergunta à pessoa | recusado |
  | Automático | pergunta à pessoa | recusado |
  | Pulando permissões | pergunta à pessoa | recusado |
  | Projeto sem Enki | a trava não age | a trava não age |

  Testado por uma pessoa em 29/12/2026, no Windows, com o Claude Code 2.1.358. A trava lê o texto do comando: evita acidente, mas não é uma barreira de segurança.

- `plugin.json` em `0.3.0`.

**Pronto quando:** a pessoa viu o site na máquina dela, o CI está verde nos dois sistemas e o plugin instala da versão publicada.

## Fora deste passo

A skill em inglês, o Codex, o diretório oficial de plugins e o ray tracer, que vem depois do primeiro uso no Librarian.
