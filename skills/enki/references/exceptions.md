# Quando o caminho não é reto

Leia quando a situação aparecer. Em todas: registre, mostre o número e deixe a pessoa decidir.

## Não dá para decidir sem número
Abra um **passo só de medição**: sem mudar o produto, com perguntas escritas antes. O número volta como decisão. Medir não muda o plano sozinho.

## Apareceu um defeito antigo
Não corrija junto. Conte os casos reais e confirme se a mudança de agora cria novos.
- Caso real de erro grave: pare.
- Zero casos: a pessoa escolhe entre uma parada pequena com commit próprio, o próximo passo ou limite escrito.

## O passo cresceu
Divida em `5a`, `5b`, `5c`, cada um com sessão, commit e CI próprios. Parada extra vira `P2b`. **Não renumere:** as decisões já citam os números antigos. Diga até onde vai a parada extra, para ela não puxar outra.

## A decisão pode sair cara
Registre a condição de volta: "vale (c); se mudar alguma resposta ou passar de tal tamanho, a sessão para e vale (b)".

## Limite aceito
Todo limite tem: a frase exata do que o sistema não sabe, quantos casos hoje, o que a contagem não cobre e **quando recontar** (projeto novo, próxima medição). Separe dúvida real, que fica, de limite a corrigir, que tem gatilho.

## Teste que falha por motivo conhecido
Aceite só o **conjunto exato** de falhas conhecidas, cada uma com o seu motivo. Falha nova, falha que sumiu ou motivo diferente reprova. "Falhou, mas sempre falha" esconde a próxima.

## Teste ou portão instável
- Ache a causa antes. Tempo de espera maior não é causa.
- Nova tentativa só para uma causa externa identificada (rede, CDN), com número máximo, e **escrita na saída**. Com qualquer outra falha junto, pare.
- Diga no relatório quantas rodadas foram e por que as outras não valeram.

## Mudar dado original
Ensaie na cópia. Grave o hash previsto. Faça o backup. Só então aplique na original, com autorização, e confira que o hash bateu. O script recusa repetição e quantidade diferente da pedida.

## Máquina no limite
Combine o teto de threads e memória. Uma coisa pesada por vez: compilação, portão e testes de tela não rodam juntos.

## O que se pode afirmar em público
Só o que foi medido, com o alcance: em que projeto, em que amostra, em que data. Mantenha uma lista do que **não** se pode afirmar ainda.
