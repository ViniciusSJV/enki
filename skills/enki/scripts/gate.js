#!/usr/bin/env node
// Compara duas medições {id: categoria}, cobra a previsão e só grava a linha de base se aprovar.
// Saída: 0 aprovado, 1 reprovado, 2 não conseguiu medir.
'use strict';
const fs = require('fs'), crypto = require('crypto');

const KNOWN = ['hash', 'base', 'novo', 'previsao', 'grave', 'certas', 'gravar-base', 'aprovado-por', 'erro-conhecido'];
const ABSENT = 'ausente';

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 2) {
    const k = argv[i].replace(/^--/, '');
    if (!argv[i].startsWith('--') || !KNOWN.includes(k)) throw new Error(`opção desconhecida: ${argv[i]}`);
    if (argv[i + 1] === undefined || argv[i + 1].startsWith('--')) throw new Error(`falta o valor de --${k}`);
    o[k] = argv[i + 1];
  }
  return o;
}
const list = s => (s ? s.split(',').map(x => x.trim()).filter(Boolean) : []);
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');

/** Aceita {id: categoria} ou a linha de base gravada, {meta, itens}. */
function read(file) {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const wrapped = raw && raw.meta && raw.itens;
  const items = wrapped ? raw.itens : raw;
  if (!items || typeof items !== 'object' || Array.isArray(items)) throw new Error(`${file}: esperava {id: categoria}`);
  for (const [id, c] of Object.entries(items)) if (typeof c !== 'string') throw new Error(`${file}: a categoria de ${id} não é texto`);
  return { items: new Map(Object.entries(items)), accepted: wrapped ? raw.meta.erros_conhecidos || [] : [] };
}

function main() {
  const o = args(process.argv.slice(2));
  if (o.hash) { console.log(`${sha(o.hash)}  ${o.hash}`); return 0; }
  if (!o.novo || !o.grave) throw new Error('uso: --novo <json> --grave <categorias> [--base <json>] [--previsao <json>] [--certas <categorias>] [--gravar-base <json> --aprovado-por <quem, data>]');

  const now = read(o.novo).items;
  if (!now.size) throw new Error('a medição nova está vazia');
  const old = o.base ? read(o.base) : { items: null, accepted: [] };
  if (o.previsao && !o.base) throw new Error('previsão sem --base: não há contra o que comparar');
  const forecast = o.previsao ? read(o.previsao).items : new Map();
  const grave = new Set(list(o.grave)), right = new Set(list(o.certas));
  const accepted = new Set([...old.accepted, ...list(o['erro-conhecido'])]);
  const fail = [], moved = [];

  for (const [id, c] of now) {
    if (!grave.has(c)) continue;
    if (accepted.has(id)) console.log(`AVISO  ${id}: erro grave conhecido (${c})`);
    else fail.push(`${id}: erro grave (${c}); parada obrigatória, mesmo se previsto`);
  }
  if (old.items) {
    for (const id of new Set([...old.items.keys(), ...now.keys()])) {
      const a = old.items.get(id) ?? ABSENT, b = now.get(id) ?? ABSENT;
      if (a === b) continue;
      moved.push(id);
      const want = forecast.get(id);
      console.log(`MUDOU  ${id}: ${a} -> ${b}${want === b ? ' (previsto)' : ''}`);
      if (want !== b) fail.push(`${id}: ${a} -> ${b}, fora da previsão${want ? ` (previsto: ${want})` : ''}${right.has(a) ? '; perdeu uma certa' : ''}`);
    }
    for (const [id, want] of forecast) if (!moved.includes(id)) fail.push(`${id}: previsto para ${want} e não mudou`);
  }

  const count = {};
  for (const c of now.values()) count[c] = (count[c] || 0) + 1;
  console.log(`Casos: ${now.size}  ${JSON.stringify(count)}`);
  if (o.previsao) console.log(`Previsão: sha256 ${sha(o.previsao)}`);
  for (const f of fail) console.log(`REPROVA  ${f}`);
  console.log(fail.length ? 'REPROVADO' : o.base ? 'APROVADO' : 'SÓ MEDIÇÃO (sem --base)');

  if (o['gravar-base']) {
    if (fail.length) { console.log('A linha de base NÃO foi gravada: o portão reprovou.'); return 1; }
    if (!o['aprovado-por']) throw new Error('--gravar-base pede --aprovado-por "<quem>, <data>"; a linha de base não foi gravada');
    const known = [...accepted].filter(id => grave.has(now.get(id)));
    const itens = Object.fromEntries([...now].sort(([a], [b]) => (a < b ? -1 : 1)));
    fs.writeFileSync(o['gravar-base'], JSON.stringify({ meta: { aprovado_por: o['aprovado-por'], erros_conhecidos: known }, itens }, null, 1) + '\n');
    console.log(`Linha de base gravada: sha256 ${sha(o['gravar-base'])}`);
  }
  return fail.length ? 1 : 0;
}
try { process.exitCode = main(); } catch (e) { console.error(`NÃO MEDIU  ${e.message}`); process.exitCode = 2; }
