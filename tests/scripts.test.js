// Testa o gate.js e o ci-green.js. Uso: node tests/scripts.test.js
'use strict';
process.chdir(require('fs').mkdtempSync(require('path').join(require('os').tmpdir(),'enki-')));
const {spawnSync,spawn}=require('child_process'),fs=require('fs'),http=require('http');
const S=require('path').join(__dirname,'../skills/enki/scripts/');let bad=0,n=0;
const ok=(name,c,x='')=>{n++;if(!c){bad++;console.log('FALHA',name,x)}};
const w=(f,o)=>fs.writeFileSync(f,JSON.stringify(o));
const p=(...a)=>spawnSync('node',[S+'gate.js',...a],{encoding:'utf8'});const G=['--serious','errada','--right','certa'];
w('b.json',{a:'certa',b:'nao_sei',c:'certa'});w('n.json',{a:'certa',b:'certa',c:'certa'});w('p.json',{b:'certa'});
ok('previsto',p('--base','b.json','--new','n.json','--forecast','p.json',...G).status===0);
ok('sem previsao',p('--base','b.json','--new','n.json',...G).status===1);
ok('nao ocorreu',p('--base','b.json','--new','b.json','--forecast','p.json',...G).status===1);
w('e.json',{a:'certa',b:'errada',c:'certa'});w('pe.json',{b:'errada'});
fs.rmSync('g.json',{force:true});
ok('grave previsto reprova',p('--base','b.json','--new','e.json','--forecast','pe.json',...G,'--record','g.json','--approved-by','x').status===1&&!fs.existsSync('g.json'));
ok('sem aprovador',p('--base','b.json','--new','n.json','--forecast','p.json',...G,'--record','g.json').status===2&&!fs.existsSync('g.json'));
ok('grava',p('--base','b.json','--new','n.json','--forecast','p.json',...G,'--record','g.json','--approved-by','J').status===0&&fs.existsSync('g.json'));
ok('contra a nova',p('--base','g.json','--new','n.json',...G).status===0);
w('s.json',{a:'certa',b:'certa'});ok('sumiu',p('--base','g.json','--new','s.json',...G).status===1);w('ps.json',{c:'ausente'});ok('sumiu previsto',p('--base','g.json','--new','s.json','--forecast','ps.json',...G).status===0);
w('vz.json',{});ok('vazio',p('--new','vz.json',...G).status===2);
ok('conhecido',p('--new','e.json',...G,'--known-error','b','--record','k.json','--approved-by','J').status===0);ok('conhecido persiste',p('--base','k.json','--new','e.json',...G).status===0);
ok('opcao errada',p('--nov','x').status===2);ok('hash',/^[0-9a-f]{64}/.test(p('--hash','p.json').stdout));
const J=(name,conclusion,status='completed')=>({name,conclusion,status});
const cases={verde:[['success','completed'],[J('test (ubuntu-latest)','success'),J('test (windows-latest)','success')],0],falha:[['failure','completed'],[J('test (ubuntu-latest)','failure'),J('test (windows-latest)','cancelled')],1],rodando:[[null,'in_progress'],[J('test (ubuntu-latest)','success'),J('test (windows-latest)',null,'in_progress')],2],espera:[['action_required','completed'],[],2],falta:[['success','completed'],[J('test (ubuntu-latest)','success')],1],pulado:[['success','completed'],[J('test (ubuntu-latest)','success'),J('test (windows-latest)','skipped')],1],semrun:[null,[],2]};
let cur;const srv=http.createServer((q,r)=>{const c=cases[cur];r.end(JSON.stringify(q.url.includes('/jobs')?{jobs:c[1]}:{workflow_runs:c[0]?[{id:1,run_number:1,name:'CI',conclusion:c[0][0],status:c[0][1]}]:[]}))}).listen(0,async()=>{const api='http://127.0.0.1:'+srv.address().port;
for(cur of Object.keys(cases)){const code=await new Promise(d=>spawn('node',[S+'ci-green.js','--repo','a/b','--sha','a'.repeat(40),'--jobs','ubuntu-latest,windows-latest','--api',api]).on('close',d));ok('ci '+cur,code===cases[cur][2],code)}
srv.close();console.log(n+' casos, '+bad+' falhas');process.exitCode=bad?1:0});
