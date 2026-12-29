// Testa o sorteio e a conferencia do lote. Uso: node tests/sample.test.js
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), { spawnSync } = require('child_process');
const S = path.join(__dirname, '../skills/enki/scripts/sample.js'), d = fs.mkdtempSync(path.join(os.tmpdir(), 'enki-sample-'));
let n = 0, bad = 0; const ok = (name, c, x = '') => { n++; if (!c) { bad++; console.log('FALHA', name, x); } };
const run = (...a) => spawnSync('node', [S, ...a], { cwd: d, encoding: 'utf8' }), read = f => fs.readFileSync(path.join(d, f), 'utf8');
const pool = Array.from({ length: 30 }, (_, i) => ({ id: `C-${i}`, stratum: i < 4 ? 'raro' : 'comum', where: `a.py:${i}`, answer: 'x|y', tool: i % 2 ? 'x|y' : 'z' }));
fs.writeFileSync(path.join(d, 'pool.json'), JSON.stringify(pool));
const go = (seed, out, quota = 'raro=3,comum=5') => run('--pool', 'pool.json', '--seed', seed, '--quota', quota, '--out', out);
ok('sorteia', go('s1', 'a.md').status === 0); go('s1', 'b.md'); ok('mesma semente, mesmo lote', read('a.md') === read('b.md')); go('s2', 'c.md'); ok('outra semente, outro lote', read('a.md') !== read('c.md'));
const rows = read('a.md').split('\n').filter(l => l.startsWith('| C-')); ok('oito casos', rows.length === 8); ok('tres raros', rows.filter(l => l.includes('| raro |')).length === 3);
ok('nao sobrescreve', go('s1', 'a.md').status === 2); ok('estrato que nao existe', go('s1', 'e.md', 'nada=1').status === 2); ok('cota invalida', go('s1', 'e.md', 'raro=x').status === 2); ok('avisa estrato de fora', go('s1', 'f.md', 'raro=1').stdout.includes('fora do sorteio: comum'));
ok('explica fonte e tabela', read('a.md').includes('`fonte` (abriu o codigo ou o dado, ou refez a conta a mao) ou `tabela` (leu so esta linha)'));
ok('lote vazio incompleto', run('--check', 'a.md').status === 1);
const fill = how => fs.writeFileSync(path.join(d, 'g.md'), read('a.md').replace(/\| {2}\| {2}\|$/gm, `| certa | ${how} |`));
fill('fonte'); ok('completo', run('--check', 'g.md').status === 0, run('--check', 'g.md').stdout); fill('tabela'); ok('fonte obrigatoria', run('--check', 'g.md').status === 1);
fs.rmSync(d, { recursive: true }); console.log(`${n} casos, ${bad} falhas`); process.exitCode = bad ? 1 : 0;
