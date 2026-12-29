<img src="docs/img/logo.svg" alt="Enki" width="360">

# Enki

**English** · [Português](README.pt-BR.md) · [Site](https://viniciussjv.github.io/enki/)

**The agent says what will change. Another tries to break it. You decide.**

Enki is a Claude Code skill that runs a project through specs, steps and stops, with human validation, a reviewer that tries to break each change, a regression gate, and a green CI to close.

## Inspiration

In Neal Stephenson's *Snow Crash*, the *me* are the rules that programmed Sumerian society. Enki could write new *me*, and he was the one who made people think for themselves. That is the idea here: the rules drive the work, but a person decides.

The method was born in practice, in [Librarian](https://github.com/ViniciusSJV/librarian), a project from the same universe. The origin of each rule is in [rules.md](skills/enki/references/rules.md).

## Purpose

Make the agent work in stages and stop for a person to validate, instead of changing everything at once.

Enki is a **skill**: a folder of instructions that Claude Code reads and follows. It is not an autonomous agent, nor a program that runs by itself. Think of Claude Code as the builder and Enki as the site manual: what order to work in, when to stop, and what the owner of the house must approve.

The folder brings:

- **instructions:** the phases and the rules;
- **templates:** spec, report, plan and decisions, ready to fill in;
- **scripts:** the gate, the batch sampler and the CI check;
- **a guard:** asks you before each `git commit` and `git push`, and refuses a few commands;
- **a reviewer subagent:** tries to break the change without having taken part in it.

## Problem

An agent writes code faster than a person can check it. Without stops:

- it changes something nobody asked for, and nobody notices;
- it says "done, tested", and it is not;
- the session ends, and the next one does not know what was decided or why;
- the mistake shows up ten commits later.

Enki answers with:

- **spec before code,** with what does not change and the dangerous cases;
- **forecast before the result,** with a hash, so the story is not adjusted afterwards;
- **a second agent that tries to break the change,** and every finding becomes a test before it becomes a fix;
- **one stop per commit,** and no commit without your "validado" ("validated");
- **recorded decisions,** with the rejected options and the reason;
- **everything in the repository,** so any new session picks up where the last one stopped.

It suits changes where a mistake is expensive or slow to show. It does not replace tests or review.

## How it works

![The Enki flow](docs/img/flow.png)

Inside a stop the order is: tests, comparison of the whole answer before and after, reviewer, fixes, gate once.

## The guard, tested in a real session

| Claude Code mode | git commit | git push --force |
|---|---|---|
| Normal | asks the person | refused |
| Auto | asks the person | refused |
| Skipping permissions | asks the person | refused |
| Project without Enki | the guard does not act | the guard does not act |

Tested by a person on 2026-12-29, on Windows, with Claude Code 2.1.358. The guard reads the text of the command: it prevents accidents, but it is not a security barrier. The project without Enki was checked in normal mode.

## What caught the errors

We looked at 29 code errors from real use in Librarian and noted who caught each one **first**:

| Who caught it | Errors |
|---|---:|
| review by someone who did not write the code | 10 |
| tests | 10 |
| comparison of the whole answer, before and after, in a real project | 8 |
| syntax check | 1 |
| gate, CI, screen checks, validated sample | 0 |

The gate comes after the reviewer for another reason: before it, each fix forced a new measurement.

**The limits of this count:** it is one project, one person and one method. The gate runs last, so almost everything had already been caught; zero does not prove it useless. The list only has errors that someone found.

## Install

You need [Claude Code](https://code.claude.com/docs) and Node 18 or newer. Inside a session:

```
/plugin install enki --marketplace ViniciusSJV/enki
```

On Claude Code before 2.1.275 it takes two commands: `/plugin marketplace add ViniciusSJV/enki` and `/plugin install enki@enki`.

**In the Claude app:** Plugins, Add, Add marketplace, and enter `ViniciusSJV/enki`. In regular chat, the guard and the reviewer do not run: for those, use Claude Code.

> The skill and its messages are in Portuguese for now; English comes in 1.0.

Installed as a plugin, the command carries the plugin name in front: `/enki:enki start`. The examples below use the short form, `/enki start`, from the manual install. Use only one of the two.

**By hand:**

```bash
git clone https://github.com/ViniciusSJV/enki.git
mkdir -p ~/.claude/skills
cp -r enki/skills/enki ~/.claude/skills/
```

On Windows, run it in Git Bash. To use it in a single project, copy it to `.claude/skills/` inside that project. Then open a new session. The guard and the reviewer come ready only with the plugin; by hand, [start.md](skills/enki/references/start.md) shows how to turn them on.

## Use

### 1. Start the project

```
/enki start
```

The agent asks for the goal, maps the code, classifies what stays, changes, is missing or goes, and writes the base documents. At the end it proposes copying the scripts and creating `enki.json`, the file that turns the guard on, and waits for your yes.

### 2. Document a step

```
/enki document 01
```

It measures the problem and brings you the decisions, one at a time. You decide, it writes the spec and stops. No code yet.

### 3. Implement, one stop at a time

```
/enki implement 01 P1
```

It forecasts, changes and tests. If a rule changed, it compares the whole answer before and after. Then a reviewer tries to break the change, the gate runs once, and you get a report. It comes with a short list of what to check. If it is right, answer:

```
validado
```

Only then comes the commit. The push happens only when you ask.

### 4. Close the step

```
/enki close 01
```

It shows the candidate baseline and waits for your permission to record it. The step closes only with a green CI on every system.

### Commands

| Command | What for |
|---|---|
| `/enki start` | start the method in a project |
| `/enki document NN` | measure and write the spec of the step |
| `/enki implement NN PN` | do one stop |
| `/enki review` | assess the report of a stop, in another session |
| `/enki close NN` | close the step |
| `/enki truth` | build, in batches, the truth the gate uses |
| `/enki status` | find out where we stopped |

## What it creates in your project

```
CLAUDE.md                     rules, vocabulary and commands
docs/plan/status.md           where we are and the next work
docs/plan/plan.md             the steps and their order
docs/plan/decisions.md        index of the decisions
docs/plan/spec-NN-name.md     the contract of each step
docs/plan/inbox.md            decisions not transcribed yet
docs/plan/handoff.md          where the conversation stopped
docs/reports/step-NN/         the evidence of each stop
enki.json                     turns the guard on and tells the gate how to measure
tools/enki/                   the scripts, after your yes
```

If the project already uses other paths, Enki follows them.

## Light or full

- **Light:** a revert undoes it and it does not change what the system answers. One stop; the reviewer is recommended.
- **Full:** it changes answers, stored data, a contract, security or money. Forecast, reviewer, gate and baseline.

The agent proposes the size; you decide. For a small, isolated fix, do not use Enki.

## The scripts

| Script | What it does | Exit code |
|---|---|---|
| `gate-run.js` | the whole gate in one command, from what `enki.json` says; reuses the measurement if code, yardstick and data are the same | 0 approved, 1 rejected, 2 not measured, 3 only measured (no baseline yet) |
| `gate.js` | compares two measurements, enforces the forecast and does not record the baseline if it rejects | 0 approved, or only measured (without `--base`), 1 rejected, 2 not measured |
| `sample.js` | draws batches with a seed for a person to validate, and checks the filled batch | 0 complete, 1 incomplete, 2 failed |
| `ci-green.js` | checks the CI of a commit, job by job | 0 green, 1 red, 2 not yet |
| `guard.js` | asks before commit and push; refuses forced push, `--no-verify`, co-authorship, throwing away all uncommitted work at once (`reset --hard`, `restore .`, `checkout .`, `clean -f`, `stash drop`), deleting the project, writing secret keys, piping credentials to the network and downloading straight into a shell | Claude Code hook |

```bash
node tools/enki/gate-run.js --forecast forecast.json
node tools/enki/gate.js --base base.json --new new.json --forecast forecast.json --serious wrong --right right
node tools/enki/ci-green.js --repo owner/name --sha "$(git rev-parse HEAD)" --jobs ubuntu-latest,windows-latest --wait 15
```

The measuring tool is your project's: it writes a JSON with the category of each case. The guide is in [gate.md](skills/enki/references/gate.md).

## Limits

- The guard acts only in a project with `enki.json`. A command inside a script or `sh -c` gets through, and so do some rare forms. `git merge`, `revert`, `cherry-pick`, `rebase` and `gh pr merge` run without a question. For a guarantee, protect the branch on GitHub.
- The gate sees only the cases in your yardstick. A wrong rule in a case nobody put there gets through.
- Enki does not guarantee correct code. It makes clear what was checked, by whom, and what was left out.
- The skill is written in Portuguese; file names and commands are in English.

## Develop

```bash
node tests/scripts.test.js
node tests/gate-run.test.js
node tests/guard.test.js
node tests/sample.test.js
```

## License

[Apache License 2.0](LICENSE).
