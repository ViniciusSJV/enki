# Fechar um passo

O fechamento é uma parada própria, em duas partes.

**No tamanho leve,** não há 3a nem 3b: a linha de base não muda. Preencha o critério de pronto, atualize o `status.md` no mesmo commit da parada e vá para "Depois do validado". Se a linha de base precisar mudar, o passo não era leve.

## 3a: até antes de gravar a linha de base

1. Transcreva as decisões que ainda estão na caixa.
2. Resolva o que as paradas deixaram em "Para o fechamento". Nada pode sumir: cada item sai como feito, limite escrito ou "para acompanhar".
3. Se isso mexer no código, siga a ordem do [implement.md](implement.md) antes do portão.
4. Escreva a previsão do fechamento, com hash.
5. Rode os testes e o portão contra a linha de base atual, com a previsão. Se é a primeira base, siga [gate.md](gate.md).
6. Monte a **linha de base candidata** e explique todas as diferenças contra a atual. Diferença sem explicação impede a gravação. Se o portão do projeto só sabe sobrescrever a base, gere a candidata numa cópia.

**Pare.** Espere a pessoa dizer "pode gravar".

## 3b: depois do "pode gravar"

1. Grave a linha de base com a mesma previsão e as mesmas opções da 3a, inclusive `--known-error` (primeira base: sem `--forecast`). O portão usa a medida já aprovada, sem medir de novo; se ele medir, algo mudou: pare e mostre.

```
node tools/enki/gate-run.js --forecast forecast.json --record --approved-by "Nome, 2026-01-31"
node tools/enki/gate-run.js
```

   A segunda compara com a base nova, sem previsão. Nenhuma mudança pode aparecer. **Portão do projeto:** grave com o comando dele e rode de novo; medir outra vez é normal.
2. Rode as verificações demoradas (tela, integração, desempenho), se o projeto tiver.
3. Preencha a tabela do **critério de pronto** da spec: cada critério, a situação e a seção que comprova.
4. Atualize a spec (estado, limites, o que mudou durante o passo), o `plan.md`, o `CLAUDE.md` e o `status.md`. No `CLAUDE.md`, **substitua** os números antigos, não acrescente. No estado, o passo vira uma linha com link.
5. README público: pergunte antes. Se houver mais de um idioma, mudam juntos.
6. Liste as pastas temporárias com o tamanho. Não apague ainda.

**Pare.** Espere o "validado".

## Depois do "validado"

1. Commit. Push quando a pessoa pedir.
2. Confira o CI:

```
node tools/enki/ci-green.js --repo dono/nome --sha "$(git rev-parse HEAD)" --jobs ubuntu-latest,windows-latest --wait 15
```

| Saída | O que é | O que fazer |
|---|---|---|
| 0 | todos os jobs `completed`/`success` | registrar o run e fechar o passo |
| 1 | algum job falhou ou foi cancelado, ou um job pedido em `--jobs` foi pulado ou não existe | o passo **não** está fechado; peça o log, corrija numa parada própria |
| 2 | sem run, rodando ou à espera de aprovação | não é verde; diga o que falta |

- O CI roda na ponta do push. Se foram três commits, diga que os do meio não têm run próprio.
- Os avisos do compilador não aparecem na API. Se o critério inclui zero avisos, a pessoa olha o log.
3. Com o CI verde, peça a confirmação para limpar as pastas temporárias. Antes de apagar, confira por hash que nada único está lá.
4. O registro do run no relatório vai no próximo commit de documentos.

Projeto sem remoto ou sem CI: diga isso à pessoa e pergunte o que vale no lugar.

O passo está fechado quando: critério de pronto cumprido, linha de base aprovada, CI verde, caixa vazia e estado apontando o próximo trabalho.
