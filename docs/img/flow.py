"""Gera flow.svg e flow.pt-BR.svg. PNG: rsvg-convert -z 2 flow.svg -o flow.png"""
import os
from html import escape
D = os.path.dirname(os.path.abspath(__file__))
ROW = 86  # de uma linha de caixas a outra; com menos de 80 a ponta da seta encosta na linha horizontal
T = {
 'flow.pt-BR.svg': ('Enki: o agente propõe, a pessoa valida', 'Agente trabalha', 'Só a pessoa decide',
  [('Documentar o passo', '', [('Medir o problema','Casos reais e perigosos',0),('Decidir, uma por vez','Vai para a caixa',1),('Escrever a spec','Paradas e critério de pronto',0),('Validar a spec','E autorizar a parada',1)]),
   ('Cada parada', '↻ repete até a última', [('Prever, com hash','Antes de rodar',0),('Mudar, testar, comparar','A resposta inteira, antes e depois',0),('Revisor tenta quebrar','Achado vira teste',0),('Passar no portão, uma vez','Erro grave: para tudo',0),('Escrever "validado"','Ou pedir ajustes',1),('Commit da parada','Um assunto por commit',0)]),
   ('Fechar o passo', '', [('Linha de base candidata','Toda diferença explicada',0),('Dizer "pode gravar"','Depois, "validado" e push',1),('Conferir o CI','Cancelado não é verde',0),('Passo fechado','O estado aponta o próximo',0)])]),
 'flow.svg': ('Enki: the agent proposes, a person validates', 'Agent works', 'Only a person decides',
  [('Document the step', '', [('Measure the problem','Real and dangerous cases',0),('Decide, one at a time','Goes to the inbox',1),('Write the spec','Stops and done criteria',0),('Validate the spec','And authorize the stop',1)]),
   ('Each stop', '↻ repeats until the last one', [('Forecast, with a hash','Before running',0),('Change, test, compare','The whole answer, before and after',0),('Reviewer tries to break it','A finding becomes a test',0),('Pass the gate, once','Serious error: stop',0),('Write "validado"','Or ask for changes',1),('Commit the stop','One subject per commit',0)]),
   ('Close the step', '', [('Candidate baseline','Every difference explained',0),('Allow the recording','Then "validado" and push',1),('Check the CI','Cancelled is not green',0),('Step closed','Status points to the next',0)])]),
}
def draw(title, agent, person, groups):
    o = []; y = 112
    def text(x, y, s, size=14, w=400, c='#26262b', a='start'):
        o.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{c}" text-anchor="{a}">{escape(s)}</text>')
    text(40, 48, title, 22, 600)
    for x, c, s, l in ((40,'#f0f0f2','#8b8b94',agent),(230,'#e9e5fd','#6d56d6',person)):
        o.append(f'<rect x="{x}" y="68" width="14" height="14" rx="3" fill="{c}" stroke="{s}"/>'); text(x+22, 80, l, 13, c='#55555e')
    prev = None
    for name, note, boxes in groups:
        h = 118 + ROW * ((len(boxes)+1)//2 - 1)
        o.append(f'<rect x="40" y="{y}" width="720" height="{h}" rx="10" fill="none" stroke="#b9b9c2" stroke-dasharray="5 5"/>')
        text(400, y+26, name, 15, 600, a='middle')
        if note: text(742, y+26, note, 12, c='#55555e', a='end')
        for i, (t, sub, p) in enumerate(boxes):
            x, by = (62, 418)[i % 2], y + 40 + ROW*(i//2)
            if i % 2: o.append(f'<path d="M382 {by+28}H412" class="a"/>')
            elif prev:
                mid = prev + 9 if i else y - 12
                o.append(f'<path d="M578 {prev}V{mid}H222V{by-6}" class="a"/>')
            o.append(f'<rect x="{x}" y="{by}" width="320" height="56" rx="8" fill="{"#e9e5fd" if p else "#f0f0f2"}" stroke="{"#6d56d6" if p else "#8b8b94"}"/>')
            text(x+160, by+24, t, 15, 600, '#35208f' if p else '#26262b', 'middle'); text(x+160, by+43, sub, 12.5, c='#5a45bd' if p else '#55555e', a='middle')
            prev = by + 56
        y += h + 26
    H = y + 6
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 {H}" width="800" height="{H}" font-family="Inter, 'Segoe UI', Helvetica, Arial, sans-serif" role="img"><title>{escape(title)}</title>
<defs><marker id="m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1L8 5L1 9" fill="none" stroke="#6b6b75" stroke-width="1.6"/></marker></defs>
<style>.a{{fill:none;stroke:#6b6b75;stroke-width:1.4;marker-end:url(#m)}}</style>
<rect width="800" height="{H}" rx="14" fill="#fff"/>
''' + '\n'.join(o) + '\n</svg>\n'
for f, a in T.items():
    open(os.path.join(D, f), 'w', encoding='utf-8').write(draw(*a))
