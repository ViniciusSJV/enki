#!/usr/bin/env node
// Hook PreToolUse do Claude Code. Recusa o que o metodo proibe em git commit e git push.
// Quem pergunta antes de cada commit e push e a regra "ask" do settings.json; este hook so recusa.
// Limite: le o texto do comando. Nao ve o que roda dentro de sh -c "...", de um script ou de um alias.
'use strict';
const fs = require('fs'), path = require('path');
const ASCII = process.argv.includes('--ascii');
const VALUE = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--exec-path', '--config-env']);

/** Tira heredocs e textos entre aspas: "git push" dentro de uma mensagem nao e um comando. */
const bare = s => s
  .replace(/<<-?\s*(['"]?)(\w+)\1[\s\S]*?\n[ \t]*\2(?=\s|$)/g, ' ')
  .replace(/"(?:\\[\s\S]|[^"\\])*"|'[^']*'/g, ' Q ');

/** Cada chamada ao git: {sub, rest, direct}; direct e a forma que a regra "ask" reconhece. */
function calls(cmd) {
  const out = [];
  for (const part of bare(cmd).split(/&&|\|\||[;|&\n()`{}]/)) {
    const t = part.trim().split(/\s+/);
    while (/^\w+=/.test(t[0] || '') || ['command', 'time', 'nohup', 'then', 'do', 'else', 'if', '!', '$'].includes(t[0])) t.shift();
    if (!/(^|[\\/])git(\.exe)?$/i.test(t[0] || '')) continue;
    let i = 1;
    while ((t[i] || '').startsWith('-')) i += VALUE.has(t[i]) ? 2 : 1;
    if (t[i]) out.push({ sub: t[i], rest: t.slice(i + 1), direct: t[0] === 'git' && i === 1 });
  }
  return out;
}
function reason(cmd, cwd) {
  for (const { sub, rest, direct } of calls(cmd)) {
    if (sub !== 'commit' && sub !== 'push') continue;
    if (!direct) return `Escreva "git ${sub}" direto, sem opcoes antes, para a pessoa poder autorizar.`;
    if (rest.includes('--no-verify') || (sub === 'commit' && rest.some(a => /^-(?:(?![mFCct])[A-Za-z])*n/.test(a)))) return 'Pular as verificacoes (--no-verify) nao e permitido.';
    if (sub === 'push' && rest.some(a => /^--force/.test(a) || /^-[a-z]*f/.test(a) || a === '--mirror' || /^\+/.test(a))) return 'Push forcado nao e permitido: ele reescreve o historico.';
    if (sub === 'commit') {
      let text = cmd;
      const f = cmd.match(/(?:\s-F\s*|--file[= ])\s*(?:"([^"]+)"|'([^']+)'|(\S+))/);
      if (f) try { text += fs.readFileSync(path.resolve(cwd, f[1] || f[2] || f[3]), 'utf8'); } catch { /* o git vai reclamar */ }
      if (/co-authored-by:/i.test(text)) return 'Commit sem coautoria: tire a linha Co-Authored-By.';
      if (ASCII && /[^\x00-\x7f]/.test(text)) return 'Mensagem de commit sem acentos nem simbolos especiais.';
    }
  }
  return null;
}
try {
  const input = JSON.parse(fs.readFileSync(0, 'utf8'));
  const why = reason(String(input.tool_input?.command || ''), input.cwd || process.cwd());
  if (why) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'deny', permissionDecisionReason: why } }));
} catch (e) {
  console.error(`git-guard: nao entendi a entrada (${e.message}); comando recusado por cautela.`);
  process.exitCode = 2;
}
