<img src="docs/img/logo.svg" alt="Enki" width="360">

# Enki

[English](README.md) · **Português** · [Site](https://viniciussjv.github.io/enki/pt-BR/)

**O agente propõe, mede e para. A pessoa valida. O repositório guarda o porquê.**

Enki é uma skill para o Claude Code que conduz um projeto por specs, passos e paradas, com validação humana, um portão contra regressão e CI verde para fechar.

## Inspiração

Em *Snow Crash*, de Neal Stephenson, os *me* são as regras que programavam a sociedade suméria. Enki sabia escrever novos *me*, e foi ele quem fez as pessoas pensarem por conta própria. É a ideia daqui: as regras conduzem o trabalho, mas quem decide é a pessoa.

O método nasceu na prática, no [Librarian](https://github.com/ViniciusSJV/librarian), um projeto do mesmo universo. A origem de cada regra está em [rules.md](skills/enki/references/rules.md).

## Propósito

Fazer o agente trabalhar em etapas e parar para uma pessoa validar, em vez de sair mudando tudo.

Enki é uma **skill**: uma pasta de instruções que o Claude Code lê e segue. Não é um agente autônomo nem um programa que roda sozinho. Pense no Claude Code como o pedreiro e no Enki como o manual da obra: em que ordem fazer, quando parar e o que o dono da casa precisa aprovar.

A pasta traz:

- **instruções:** as fases e as regras;
- **modelos:** spec, relatório, plano e decisões, prontos para preencher;
- **três scripts:** o portão, a conferência do CI e a trava do Git;
- **um subagente revisor:** confere a parada sem ter participado dela.

## Problema

Um agente escreve código mais rápido do que uma pessoa confere. Sem paradas:

- ele muda algo que ninguém pediu, e ninguém percebe;
- diz "pronto, testado", e não está;
- a sessão acaba, e a próxima não sabe o que foi decidido nem por quê;
- o erro aparece dez commits depois.

O Enki responde com:

- **spec antes do código,** com o que não muda e os casos perigosos;
- **previsão antes do resultado,** com hash, para não ajustar a história depois;
- **uma parada por commit,** e nenhum commit sem o seu "validado";
- **decisões registradas,** com as opções recusadas e o motivo;
- **tudo no repositório,** para qualquer sessão nova continuar de onde a outra parou.

Serve para mudanças em que um erro custa caro ou demora a aparecer. Não substitui testes nem revisão.

## Como funciona

![O fluxo do Enki](docs/img/flow.pt-BR.png)

## Instalar

Precisa do [Claude Code](https://code.claude.com/docs) e do Node 18 ou mais novo. Dentro de uma sessão:

```
/plugin install enki --marketplace ViniciusSJV/enki
```

Em versões do Claude Code antes da 2.1.275, são dois comandos: `/plugin marketplace add ViniciusSJV/enki` e `/plugin install enki@enki`.

Instalado assim, o comando leva o nome do plugin na frente: `/enki:enki start`. Os exemplos abaixo usam a forma curta, `/enki start`, da instalação à mão. Use só uma das duas instalações.

**À mão:**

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

## Desenvolver

```bash
node tests/scripts.test.js
```

## Licença

[Apache License 2.0](LICENSE).
