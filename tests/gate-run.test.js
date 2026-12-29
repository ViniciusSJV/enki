// Testa o portao inteiro num projeto fabricado. Uso: node tests/gate-run.test.js
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync, execFileSync } = require('child_process');
const R = path.join(__dirname, '../skills/enki/scripts/gate-run.js'), d = fs.mkdtempSync(path.join(os.tmpdir(), 'enki-gate-'));
const at = f => path.join(d, f), w = (f, x) => { fs.mkdirSync(path.dirname(at(f)), { recursive: true }); fs.writeFileSync(at(f), typeof x === 'string' ? x : JSON.stringify(x)); };
let n = 0, bad = 0;
const runs = () => fs.existsSync(at('runs.log')) ? fs.readFileSync(at('runs.log'), 'utf8').length : 0;
/** Roda e confere a saida, quantas medidas foram feitas e um texto. */
const is = (name, args, status, measures, text = '') => { n++; const b = runs(), r = spawnSync('node', [R, ...args], { cwd: d, encoding: 'utf8' }), out = r.stdout + r.stderr;
  if (r.status !== status || runs() - b !== measures || !out.includes(text)) { bad++; console.log('FALHA', name, { status: r.status, medidas: runs() - b }, out); } };
const check = (name, c) => { n++; if (!c) { bad++; console.log('FALHA', name); } };

// O "programa": dobra um numero. O medidor compara com a resposta certa.
w('src/f.js', 'module.exports = x => x * 2;\n');
w('cases.json', { a: [1, 2], b: [2, 4], c: [3, 7] });
w('data/orig.txt', 'original\n');
w('measure.js', `const fs=require('fs');fs.appendFileSync('runs.log','x');const f=require('./src/f.js'),o={};for(const [k,[i,e]] of Object.entries(JSON.parse(fs.readFileSync('cases.json','utf8')))){const r=f(i);o[k]=r===null?'nao_sei':r===e?'certa':'errada'}fs.writeFileSync('out.json',JSON.stringify(o));`);
w('.gitignore', 'out.json*\nruns.log\n');
const cfg = { measure: 'node measure.js', output: 'out.json', sources: ['src'], cases: ['cases.json', 'measure.js'], originals: ['data'], serious: ['errada'], right: ['certa'], baseline: 'base.json', report: 'gate.md' };
w('enki.json', { gate: cfg }); execFileSync('git', ['init', '-q'], { cwd: d });

is('gravar sem aprovador para antes de medir', ['--record'], 2, 0, '--approved-by');
is('previsao inexistente para antes de medir', ['--forecast', 'nada.json'], 2, 0);
is('opcao errada para antes de medir', ['--recrod'], 2, 0);
is('erro grave reprova e nao grava', ['--record', '--approved-by', 'J'], 1, 1, 'NAO foi gravada'); check('sem base', !fs.existsSync(at('base.json')));
w('cases.json', { a: [1, 2], b: [2, 4], c: [3, 6] });
is('mudou o caso: mede de novo; sem base nao e aprovado', [], 3, 1, 'SO MEDICAO');
is('grava da medida ja feita', ['--record', '--approved-by', 'J, hoje'], 0, 0, 'reaproveitada'); check('com base', fs.existsSync(at('base.json')));
is('contra a base nova, sem medir', [], 0, 0, 'APROVADO');
is('--again mede', ['--again'], 0, 1, 'feita agora');
w('out.json', { a: 'certa', b: 'certa', c: 'certa', x: 'certa' }); is('resultado mexido a mao nao serve', [], 0, 1, 'APROVADO');
w('src/f.js', 'module.exports = x => x === 2 ? null : x * 2;\n');
is('mudanca nao prevista reprova', [], 1, 1, 'b: certa -> nao_sei, fora da previsao');
w('p.json', { b: 'nao_sei' }); is('prevista passa', ['--forecast', 'p.json'], 0, 0, '(previsto)');
w('src/f.js', 'module.exports = x => x === 2 ? null : x * 2;\r\n'); is('fim de linha do Windows nao obriga a medir', ['--forecast', 'p.json'], 0, 0);
is('fontes erradas para antes de medir', ['--sources', 'zz'], 2, 0, 'e nao zz');
w('p2.json', { b: 'nao_sei', a: 'nao_sei' }); is('previsto que nao aconteceu', ['--forecast', 'p2.json'], 1, 0, 'a: previsto para');
w('src/f.js', 'module.exports = x => x === 2 ? 5 : x * 2;\n'); w('p3.json', { b: 'errada' }); is('grave previsto ainda reprova', ['--forecast', 'p3.json'], 1, 1, 'erro grave');
w('src/f.js', 'module.exports = x => x * 2;\n');
w('cases.json', { a: [1, 2], b: [2, 4] }); is('caso apagado reprova', [], 1, 1, 'c: certa -> ausente');
w('cases.json', { a: [1, 2], b: [2, 4], c: [3, 6] });
w('enki.json', { gate: { ...cfg, measure: 'node measure.js && node -e "require(\'fs\').appendFileSync(\'data/orig.txt\',\'x\')"' } }); is('medida que muda o original', [], 2, 1, 'dado original');
w('enki.json', { gate: { ...cfg, measure: 'node measure.js && exit 3' } }); is('medida que quebra nao e aprovado', [], 2, 1, 'NAO MEDIU'); is('nem na segunda vez', [], 2, 1);
w('enki.json', { gate: { ...cfg, compile: 'exit 1' } }); is('compilar que falha', [], 2, 0, 'NAO MEDIU'); check('o relatorio velho nao fica aprovado', fs.readFileSync(at('gate.md'), 'utf8').startsWith('# Portao: NAO MEDIU'));

// Os casos do revisor (Parada 1): medida velha que passava por boa.
const set = (extra = {}) => w('enki.json', { gate: { ...cfg, ...extra } }), med = fs.readFileSync(at('measure.js'), 'utf8');
set(); is('volta ao normal', [], 0, 1, 'APROVADO'); is('e reaproveita', [], 0, 0, 'reaproveitada');
set({ cases: undefined }); is('sem cases para antes de medir', [], 2, 0, 'gate.cases'); set({ cases: ['nada.json'] }); is('caso que nao existe', [], 2, 0, 'nada.json');
set({ cases: ['cases.json'] }); is('medidor fora de cases', [], 0, 1); w('measure.js', med.replace(/'certa'/g, "'errada'")); is('mudou o medidor: mede', [], 1, 1, 'REPROVADO'); w('measure.js', med);
set({ sources: ['src', 'lbi'] }); is('pasta de fontes que nao existe', [], 2, 0, 'lbi');
set(); is('volta', [], 0, 1); w('data/orig.txt', 'outro\n'); is('dado original mudou: mede', [], 0, 1); set({ right: ['certa', 'x'] }); is('configuracao mudou: mede', [], 0, 1); set();
w('src/nota.md', 'x'); is('.md fora do hash, e avisa', ['--again'], 0, 1, '1 .md'); set({ sources: ['src', 'src/nota.md'] }); is('.md pedido pelo nome entra', [], 0, 1); w('src/nota.md', 'y'); is('e muda a medida', [], 0, 1); set();
w('src/out.json.gen', 'x'); w('.gitignore', 'out.json*\nruns.log\n*.gen\n'); is('ignorado pelo Git: avisa', ['--again'], 0, 1, '1 ignorado');
set({ serious: ['errado'] }); is('categoria grave que nao aparece: avisa', [], 0, 1, 'AVISO  nenhum caso tem a categoria grave "errado"'); set();
is('aprovador vazio', ['--record', '--approved-by', ' '], 2, 0, '--approved-by'); is('--sources vazio', ['--sources', ''], 2, 0, '--sources');
set({ measure: 'node measure.js && node -e "require(\'fs\').appendFileSync(\'src/f.js\',\'//x\')"' }); is('codigo mudou durante a medicao', [], 2, 1, 'o codigo mudou');
set({ measure: 'node measure.js && node -e "require(\'fs\').appendFileSync(\'cases.json\',\' \')"' }); is('casos mudaram durante a medicao', [], 2, 1, 'os casos ou a configuracao');
fs.writeFileSync(at('enki.json'), '\ufeff' + JSON.stringify({ gate: cfg })); is('BOM do PowerShell 5.1', [], 0, 1, 'APROVADO');
{ // o proprio portao na chave: uma copia dele com um comentario a mais mede de novo
  const c = fs.mkdtempSync(path.join(os.tmpdir(), 'enki-portao-')), go = () => { const b = runs(); spawnSync('node', [path.join(c, 'gate-run.js')], { cwd: d }); return runs() - b; };
  for (const x of ['gate-run.js', 'gate.js']) fs.copyFileSync(path.join(path.dirname(R), x), path.join(c, x));
  check('copia igual reaproveita', go() === 0); for (const x of ['gate.js', 'gate-run.js']) { fs.appendFileSync(path.join(c, x), '// x\n'); check(`${x} mudou: mede`, go() === 1); } fs.rmSync(c, { recursive: true });
}
// Segunda passada: a saida e o que o Git ignora, citados no comando, nao sao regua.
const doCode = x => w('src/f.js', `module.exports = x => ${x};\n`);
for (const extra of [{ measure: 'node measure.js && node -e "" > nada.gen && node -e "" out.json' }, { compile: 'node build.js', measure: 'node measure.js dist.gen' }]) {
  w('build.js', "require('fs').writeFileSync('dist.gen', require('fs').readFileSync('src/f.js'))"); set({ cases: ['cases.json'], ...extra }); doCode('x * 2');
  is('comando que cita a saida', [], 0, 1); is('reaproveita na segunda', [], 0, 0, 'reaproveitada');
  doCode('x === 2 ? null : x * 2'); is('codigo mudou com previsao', ['--forecast', 'p.json'], 0, 1, 'APROVADO'); is('e reaproveita', ['--forecast', 'p.json'], 0, 0);
}
doCode('x * 2'); fs.mkdirSync(at('tools')); fs.writeFileSync(at('tools/m.js'), "process.chdir('..');require('../measure.js')");
set({ cases: ['cases.json'], measure: 'cd tools && node m.js' }); is('medidor que o portao nao enxerga: avisa', [], 0, 1, 'AVISO  nao achei o medidor'); set(); is('volta sem aviso', [], 0, 1, 'APROVADO');
// Revisor da Parada 3: a previsao e contra a base gravada, e gravar pede as mesmas opcoes.
doCode('x > 1 ? null : x * 2'); w('p4.json', { c: 'nao_sei' }); is('previsao so da segunda parada reprova', ['--forecast', 'p4.json'], 1, 1, 'b: certa -> nao_sei, fora da previsao');
w('p5.json', { b: 'nao_sei', c: 'nao_sei' }); is('somada com a da primeira passa', ['--forecast', 'p5.json'], 0, 0, 'APROVADO');
doCode('x === 2 ? 5 : x * 2'); is('erro conhecido', ['--forecast', 'p3.json', '--known-error', 'b'], 0, 1); const velha = fs.readFileSync(at('base.json'), 'utf8');
is('gravar sem repetir --known-error', ['--forecast', 'p3.json', '--record', '--approved-by', 'J'], 1, 0); check('nao gravou', fs.readFileSync(at('base.json'), 'utf8') === velha);
is('gravar repetindo', ['--forecast', 'p3.json', '--known-error', 'b', '--record', '--approved-by', 'J'], 0, 0); is('a base nova ja o conhece', [], 0, 0, 'APROVADO');
doCode('x * 2'); w('p6.json', { b: 'certa' }); is('volta ao codigo bom', ['--forecast', 'p6.json'], 0, 1, 'APROVADO');
fs.rmSync(at('base.json')); is('base sumida nao e aprovado', [], 3, 0, 'SO MEDICAO');
fs.rmSync(d, { recursive: true, force: true });
console.log(`${n} casos, ${bad} falhas`); process.exitCode = bad ? 1 : 0;
