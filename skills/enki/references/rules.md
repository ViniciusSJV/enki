# As regras e de onde vieram

O método nasceu na reestruturação do [Librarian](https://github.com/ViniciusSJV/librarian). As RD são as decisões em `docs/plano/decisoes.md` daquele repositório.

| Regra | Por quê | Origem |
|---|---|---|
| O agente propõe, a pessoa valida | selo de pessoa em fato que um agente aprovou | DEC-22, RD-155 |
| O portão decide se o passo passa | uma resposta certa a menos, ou errada a mais, reprova; exceção só caso a caso, com aprovação | DEC-34 |
| CI verde em todos os sistemas para fechar | um passo dado por fechado com o Ubuntu quebrado; o job cancelado escondia outro defeito, só do Windows | RD-120 |
| Medir no conjunto grande, não só no recorte | uma regra medida só no recorte rebaixava 17 respostas certas no inteiro | RD-221 |
| O teste falha com a regra desligada | teste que passa dos dois jeitos não testa nada | RD-224 |
| Erro grave é parada obrigatória | a linha de base congelaria o erro como normal | RD-232 |
| O motivo de um "não sei" também tem de ser verdade | lacuna que dizia "não existe" quando o arquivo não tinha sido lido | RD-227 |
| A verdade é o que roda | a ferramenta de tipos apontava uma classe que não existe em execução | RD-233 |
| A verdade validada não muda junto com a regra | ela é a régua; ajuste, só em passo próprio e validado | RD-21, RD-57 |
| Congelar o que não é do passo | trabalho paralelo muda o que se está medindo | RD-27 |
| Na dúvida, o código fica sem uso, não apagado | peças que uma fase futura pode reaproveitar | RD-23 |
| Verdade em lotes, com "como conferiu" | separar o que a pessoa abriu do que só leu na ficha | RD-231 |
| Sorteio com semente e estratos | a mesma amostra de novo; casos raros dentro | RD-119, RD-207 |
| Medir antes de decidir uma troca grande | número antes de reabrir o plano | RD-237, RD-308 |
| Só o conjunto exato de falhas conhecidas | aceitar qualquer falha esconderia uma quebra futura | RD-68 |
| Nova tentativa só para causa externa | repetir tudo esconde defeito | RD-73 |
| Dividir sem renumerar | as decisões citam os números antigos | RD-147, RD-193 |
| Defeito antigo em commit próprio | não misturar correção com regra nova | RD-292, RD-294 |
| Limite com contagem e hora de recontar | limite sem gatilho é esquecido | RD-301, RD-316 |
| Dado original só depois do ensaio | cópia, hash previsto, backup, original | RD-154 |
| Texto validado ganha nota, não reescrita | a validação valia para o texto antigo | RD-248 |
| Limpeza só depois do CI verde e do sim | apagar cedo tira a prova | RD-235, RD-276 |
| Projeto novo começa por uma amostra | o resultado de um projeto não vale para outro | RD-133 |
| Fim de linha fixo | o mesmo arquivo tinha hash diferente no Windows | RD-157 |
| Passagem de sessão | a sessão nova não vê a conversa | prática do projeto |
| Caixa de entrada de decisões | decisões tomadas em conversas se perderam | prática do projeto |

## Quem pegou os erros

Estudo de 29/12/2026 sobre os passos 5a a 5i do Librarian: 29 erros no código, por quem pegou **primeiro**.

| Quem pegou | Erros |
|---|---:|
| revisão de quem não escreveu o código | 10 |
| testes (antigos 3, novos 3, projeto fabricado 4) | 10 |
| comparação da resposta inteira, antes e depois, em projeto real | 8 |
| checagem de sintaxe | 1 |
| portão, CI, baterias de tela, amostra validada | 0 |

**Limites:** um projeto, uma pessoa, um método. O portão roda por último, quando quase tudo já foi pego: zero não prova que ele é inútil. A lista só tem erro que alguém achou.

## Ajustes desta skill em relação ao original

Estes não existem no Librarian. São correções propostas para problemas vistos nele:

| Ajuste | Problema |
|---|---|
| Limite de 150 linhas no `CLAUDE.md` e no estado; histórico só nos relatórios | o "estado em uma página" chegou a 325 linhas e 92 KB, lidos em toda sessão |
| `decisions.md` como índice, texto por passo | um arquivo só, com 425 KB |
| Tamanho leve ou completo por passo | o mesmo processo para limpeza e para regra nova |
| O portão recusa gravar a linha de base se reprovou | o original grava sempre; só a disciplina impede |
| `fail-fast: false` no CI | um sistema que falha cancela o outro |
| Parte do portão no CI | o CI roda só os testes |
| Passagem com um bloco só | a do original empilhou dezenas de blocos "histórico" |
| Trava no Claude Code para commit e push | a regra existia só como texto |
