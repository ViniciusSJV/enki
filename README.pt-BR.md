<img src="docs/img/logo.svg" alt="Enki" width="360">

# Enki

[English](README.md) · **Português** · [Site](https://viniciussjv.github.io/enki/pt-BR/)

**O agente propõe, mede e para. A pessoa valida. O repositório guarda o porquê.**

Enki é uma skill para o Claude Code que conduz um projeto por specs, passos e paradas, com validação humana, um portão contra regressão e CI verde para fechar.

![O fluxo do Enki](docs/img/flow.pt-BR.png)

## O que é

Enki é um método de trabalho empacotado como skill. Ele transforma "peça ao agente e torça" em um processo com começo, meio e fim: medir, decidir, escrever a spec, prever, mudar, conferir e fechar. O agente faz o trabalho pesado; as decisões, a verdade usada para medir e o "pode ir" são de uma pessoa. Tudo fica no repositório, então qualquer sessão nova retoma de onde a outra parou.

Serve para mudanças em que um erro custa caro ou demora a aparecer. Não é um agente autônomo, nem um substituto para testes ou revisão.

## Por que existe

Um agente escreve código mais rápido do que uma pessoa confere. Sem paradas, o erro aparece dez commits depois, e ninguém lembra por que aquilo foi feito.

- **Spec antes do código,** com o que não muda e os casos perigosos.
- **Previsão antes do resultado,** com hash, para não ajustar a história depois.
- **Uma parada por commit,** e nenhum commit sem o seu "validado".
- **Decisões registradas,** com as opções recusadas e o motivo.

## Instalar

Precisa do [Claude Code](https://code.claude.com/docs) e do Node 18 ou mais novo.

```bash
git clone https://github.com/ViniciusSJV/enki.git
mkdir -p ~/.claude/skills
cp -r enki/skills/enki ~/.claude/skills/
```

No Windows, rode no Git Bash. Para usar num projeto só, copie para `.claude/skills/` dentro dele. Depois, abra uma sessão nova.

## Usar

### 1. Comece o projeto

```
/enki start
```

O agente pergunta o objetivo, mapeia o código, classifica o que fica, muda, falta ou sai, e escreve a base. No fim, propõe instalar as travas e espera o seu sim.

### 2. Documente um passo

```
/enki document 01
```

Ele mede o problema e traz as decisões, uma por vez. Você decide, ele escreve a spec e para. Nada de código ainda.

### 3. Implemente, uma parada por vez

```
/enki implement 01 P1
```

Ele prevê, muda, testa, passa no portão, chama o revisor e entrega um relatório. Você recebe uma lista curta do que conferir. Se estiver certo, responda:

```
validado
```

Só então vem o commit. O push, só quando você pedir.

### 4. Feche o passo

```
/enki close 01
```

Ele mostra a linha de base candidata e espera o "pode gravar". O passo só fecha com o CI verde em todos os sistemas.

### Os comandos

| Comando | Para quê |
|---|---|
| `/enki start` | começar o método num projeto |
| `/enki document NN` | medir e escrever a spec do passo |
| `/enki implement NN PN` | fazer uma parada |
| `/enki review` | avaliar o relatório de uma parada, noutra sessão |
| `/enki close NN` | fechar o passo |
| `/enki truth` | construir, em lotes, a verdade que o portão usa |
| `/enki status` | saber onde paramos |

## O que ele cria no seu projeto

```
CLAUDE.md                     regras, vocabulário e comandos
docs/plan/status.md           onde estamos e o próximo trabalho
docs/plan/plan.md             os passos e a ordem
docs/plan/decisions.md        índice das decisões
docs/plan/spec-NN-name.md     o contrato de cada passo
docs/plan/inbox.md            decisões ainda não transcritas
docs/plan/handoff.md          onde a conversa parou
docs/reports/step-NN/         a evidência de cada parada
tools/enki/                   os scripts, se você aceitar as travas
```

Se o projeto já usa outros caminhos, o Enki segue os dele.

## Leve ou completo

- **Leve:** dá para desfazer com um revert e não muda o que o sistema responde. Uma parada.
- **Completo:** muda resposta, dado gravado, contrato, segurança ou dinheiro. Previsão, portão, revisor e linha de base.

O agente propõe o tamanho; você decide. Para uma correção pequena e isolada, não use o Enki.

## Os scripts

| Script | O que faz | Saída |
|---|---|---|
| `gate.js` | compara duas medições, cobra a previsão e não grava a linha de base se reprovar | 0 aprovado, 1 reprovado, 2 não mediu |
| `ci-green.js` | confere o CI de um commit, job a job | 0 verde, 1 vermelho, 2 ainda não |
| `git-guard.js` | recusa push forçado, `--no-verify` e coautoria | hook do Claude Code |

```bash
node tools/enki/gate.js --base base.json --novo new.json --previsao forecast.json --grave errada --certas certa
node tools/enki/ci-green.js --repo dono/nome --sha "$(git rev-parse HEAD)" --jobs ubuntu-latest,windows-latest --esperar 15
```

O medidor é do seu projeto: ele grava um JSON com a categoria de cada caso. O guia está em [gate.md](skills/enki/references/gate.md).

## Limites

- As travas evitam esquecimento, não má-fé: um comando dentro de um script ou de `sh -c` passa. Para garantia, proteja a branch no GitHub.
- O portão só vê o que a sua régua mede.
- O Enki não garante código certo. Ele deixa claro o que foi conferido, por quem, e o que ficou de fora.
- A skill está em português; os nomes de arquivos e comandos, em inglês.

## O nome

Em *Snow Crash*, de Neal Stephenson, os *me* são as regras que programavam a sociedade suméria. Enki sabia escrever novos *me*, e foi ele quem fez as pessoas pensarem por conta própria. É a ideia daqui: as regras conduzem o trabalho, mas quem decide é a pessoa.

O método nasceu na prática, no [Librarian](https://github.com/ViniciusSJV/librarian). A origem de cada regra está em [rules.md](skills/enki/references/rules.md).

## Desenvolver

```bash
node tests/scripts.test.js
```

## Licença

[Apache License 2.0](LICENSE).
