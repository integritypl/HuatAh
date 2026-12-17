// 1.6: online play with room codes, two phones in one process over a fake transport
const fs=require('fs');const {Window}=require('happy-dom');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const html=fs.readFileSync(__dirname+'/../dist/index.html','utf8');
const rooms={};
function pair(){const A={h:{}},B={h:{}};let shut=false;
 const mk=(me,other)=>({send:m=>{if(shut)return;const raw=JSON.stringify(m);setTimeout(()=>{if(!shut)(other.h.data||[]).forEach(f=>f(JSON.parse(raw)))},3)},on:(ev,f)=>{(me.h[ev]=me.h[ev]||[]).push(f)},close:()=>{if(shut)return;shut=true;setTimeout(()=>{[me,other].forEach(x=>(x.h.close||[]).forEach(f=>f()))},3)}});
 return [mk(A,B),mk(B,A)];}
const fake={host:async(code,onConn)=>{rooms[code]=onConn;return{close(){delete rooms[code]}}},join:async(code)=>{if(!rooms[code])throw{type:'peer-unavailable'};const[h,g]=pair();rooms[code](h);return g;}};
async function boot(name){const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
 const errs=[];win.addEventListener('error',e=>errs.push(String(e.error&&e.error.stack||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
 win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:4,tut:1,len:10,ballot:true,tips:false,auctions:true,powers:true}));
 win.document.write(html);await win.happyDOM.waitUntilComplete();win.__huatNet=fake;return{win,d:win.document,K:win.__huat,errs,name};}
const $=(d,q)=>d.querySelector(q);
function type(win,el,v){el.value=v;el.dispatchEvent(new win.Event('input'));}
let stat={acts:0,trades:0,deals:0,auc:0};
async function step(p,step,opt={}){
 const {d,K}=p;const m=$(d,'#modal.show');
 if(m){const id=s=>m.querySelector(s);
  if(id('#aout')){(step%3===0&&id('#a1')&&!id('#a1').disabled?id('#a1'):id('#aout')).click();stat.auc++;return;}
  if(id('#yes')||id('#no')){(id('#yes')&&!id('#yes').disabled&&step%3?id('#yes'):id('#no')).click();return;}
  if(id('#ok')){id('#ok').click();return;}
  if(id('#cb')){const r=id('#cr');if(r&&!r.disabled){r.value=String(Math.min(+r.max,(step%4)*400));r.dispatchEvent(new p.win.Event('input'));}id('#cb').click();stat.coe=(stat.coe||0)+1;return;}
  if(id('#sg')){(step%2&&!id('#sg').disabled?id('#sg'):id('#sw')).click();stat.stall=(stat.stall||0)+1;return;}
  if(id('#twoGo')){id('#twoGo').click();return;}
  if(id('[data-ang]')){const bs=[...m.querySelectorAll('[data-ang]')].filter(b=>!b.disabled);if(bs.length)bs[0].click();return;}
  if(id('[data-r]')){id('[data-r]').click();return;}
  if(id('#y')&&id('#n')){(step%2?id('#y'):id('#n')).click();stat.deals++;return;}
  if(id('#pay')){if(!id('#pay').disabled)id('#pay').click();else id('#auto').click();return;}
  if(id('#again')||id('#keep'))return;
  if(id('#x')){id('#x').click();return;}
  return;}
 if(K.busy)return;
 const acts=[...d.querySelectorAll('#acts button')];if(!acts.length)return;
 if(opt.trade&&step%41===0){const tb=acts.find(b=>b.dataset.k==='trade');if(tb){tb.click();await sleep(2);let mm=$(d,'#modal.show');const tab=[...mm.querySelectorAll('[data-t]')].find(b=>b.textContent===opt.trade);if(tab){tab.click();await sleep(2);mm=$(d,'#modal.show');}const plus=mm.querySelector('[data-c="g+"]');if(plus)plus.click();mm=$(d,'#modal.show');mm.querySelector('#go').click();stat.trades++;await sleep(2);const x=$(d,'#modal.show #x');if(x)x.click();return;}}
 if(opt.build&&step%29===0){const mp=acts.find(b=>b.dataset.k==='prop');if(mp){mp.click();await sleep(2);const mm=$(d,'#modal.show');const b=mm&&[...mm.querySelectorAll('[data-a]')].find(x=>!x.disabled);if(b){b.click();await sleep(60);}const x=$(d,'#modal.show #x');if(x)x.click();return;}}
 const main=acts.find(b=>b.classList.contains('big')&&!b.disabled)||acts.find(b=>!b.disabled);if(main){main.click();stat.acts++;}}
(async()=>{
 const A=await boot('host'),B=await boot('guest'),C=await boot('guest2');
 // host
 $(A.d,'#friends').click();await sleep(10);$(A.d,'#fOn').click();await sleep(20);type(A.win,$(A.d,'#onm'),'Zack');$(A.d,'#hostB').click();await sleep(50);
 const code=$(A.d,'.roomcode').textContent;console.log('room code:',code,'| host lobby open:',!!$(A.d,'.lobby'),'| start disabled while alone:',$(A.d,'#startB').disabled);
 // bad code
 $(B.d,'#friends').click();await sleep(10);$(B.d,'#fOn').click();await sleep(20);type(B.win,$(B.d,'#onm'),'Bun');$(B.d,'#code').value='ZZZZ';$(B.d,'#joinB').click();await sleep(50);
 console.log('wrong code message:',$(B.d,'#err').textContent);
 $(B.d,'#code').value=code.toLowerCase();$(B.d,'#joinB').click();await sleep(80);
 $(C.d,'#friends').click();await sleep(10);$(C.d,'#fOn').click();await sleep(20);type(C.win,$(C.d,'#onm'),'Kai');$(C.d,'#code').value=code;$(C.d,'#joinB').click();await sleep(80);
 console.log('host lobby people:',[...A.d.querySelectorAll('.lobby .li b')].map(x=>x.textContent).join(', '),'| guest lobby:',[...B.d.querySelectorAll('.lobby .li b')].map(x=>x.textContent).join(', '));
 const toks=[...A.d.querySelectorAll('.lobby .li .tk')].length;
 A.d.querySelector('.botsRow [data-b="1"]').click();await sleep(30);
 $(A.d,'#startB').click();await sleep(100);
 console.log('started: host players',A.K.S.players.map(p=>p.name+'/'+p.kind).join(', '),'| B seat',B.K.NET.me,'| C seat',C.K.NET.me,'| setup hidden on guest:',B.d.querySelector('#setup').style.display);
 // full game, three phones
 const t0=Date.now();let n=0,checks=0,mism=0,maxDelay=0;
 while(Date.now()-t0<240000){n++;
  await step(A,n,{build:true});await step(B,n,{trade:'Zack',build:true});await step(C,n,{trade:'Ah Beng'});
  await sleep(4);
  if(n%20===0&&!A.K.busy&&!B.K.busy&&!C.K.busy&&!A.K.NET.pend.length){await sleep(40);if(!A.K.busy&&!B.K.busy&&!C.K.busy){checks++;const a=JSON.stringify(A.K.S),b=JSON.stringify(B.K.S),c=JSON.stringify(C.K.S);if(a!==b||a!==c){await sleep(600);const a2=JSON.stringify(A.K.S),b2=JSON.stringify(B.K.S),c2=JSON.stringify(C.K.S);if(a2!==b2||(C.K.NET&&a2!==c2)){mism++;const x=A.K.S,y=B.K.S;console.log('diff keys',Object.keys(x).filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k])).join(','));}}}}
  if(A.K.S.phase==='over'){await sleep(400);break;}
  if(n===900){ // guest C leaves mid-game
   C.K.NET.c.close();await sleep(60);console.log('C left: host sees',A.K.S.players[2].name,A.K.S.players[2].kind,'| B sees',B.K.S.players[2].kind);}
 }
 console.log('loops',n,'phase',A.K.S.phase,'round',A.K.S.round,'| guest phase',B.K.S.phase,'| state checks',checks,'mismatches',mism);
 console.log('stats',JSON.stringify(stat),'| game over sheet host:',!!$(A.d,'#modal.show #again'),'| guest sees wait note:',!!$(B.d,'#modal.show .wait'));
 console.log('errors host',A.errs.filter(e=>!/fonts/.test(e)).slice(0,3),'guest',B.errs.filter(e=>!/fonts/.test(e)).slice(0,3),'guest2',C.errs.filter(e=>!/fonts/.test(e)).slice(0,3));
 // rematch
 if($(A.d,'#modal.show #again')){$(A.d,'#again').click();await sleep(150);console.log('rematch: guest round',B.K.S.round,'phase',B.K.S.phase,'| players',B.K.S.players.map(p=>p.name+'/'+p.kind).join(', '));}
 // host leaves -> guest keeps playing
 A.K.NET&&(A.win.__huat);const hostConn=null;
 const n0=B.K.NET;A.d.querySelector('#bMenu').click();await sleep(20);A.d.querySelector('#quit').click();await sleep(20);A.d.querySelector('#modal.show #y').click();await sleep(800);
 console.log('host left: guest popup',!!$(B.d,'#modal.show #keep'),'| guest NET',B.K.NET);
 if($(B.d,'#keep')){$(B.d,'#keep').click();const t1=Date.now();while(Date.now()-t1<4000){await step(B,++n);await sleep(4);}console.log('guest solo round',B.K.S.round,'turn kinds',B.K.S.players.map(p=>p.kind).join(','),'errs',B.errs);}
 process.exit(0);})();
