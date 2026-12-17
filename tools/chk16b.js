// 1.6: person-to-person trade online, manage (build/mortgage) from a guest, final state match
const path=require('path');
const src=require('fs').readFileSync(path.join(__dirname,'chk16.js'),'utf8');
const head=src.split('(async()=>{')[0];
eval(head+`
(async()=>{
 const A=await boot('host'),B=await boot('guest');
 $(A.d,'#friends').click();await sleep(10);$(A.d,'#fOn').click();await sleep(20);type(A.win,$(A.d,'#onm'),'Zack');$(A.d,'#hostB').click();await sleep(50);
 const code=$(A.d,'.roomcode').textContent;
 $(B.d,'#friends').click();await sleep(10);$(B.d,'#fOn').click();await sleep(20);type(B.win,$(B.d,'#onm'),'Bun');$(B.d,'#code').value=code;$(B.d,'#joinB').click();await sleep(80);
 $(A.d,'#startB').click();await sleep(100);
 // clear ballot sheets
 for(const p of [A,B]){const ok=$(p.d,'#modal.show #ok');if(ok)ok.click();}
 await sleep(50);
 console.log('turn',A.K.S.turn,'| host buttons',[...A.d.querySelectorAll('#acts button')].map(b=>b.dataset.k).join(','),'| guest msg:',$(B.d,'#msg .tx').textContent);
 // host rolls and ends turn
 let n=0;while(A.K.S.turn===0&&n<3000){n++;await step(A,n);await sleep(3);}
 await sleep(300);
 console.log('now turn',A.K.S.turn,'| guest buttons',[...B.d.querySelectorAll('#acts button')].map(b=>b.dataset.k).join(','),'| host msg:',$(A.d,'#msg .tx').textContent);
 const cashA=A.K.S.players[0].cash,cashB=A.K.S.players[1].cash,ownA=A.K.S.own.filter(o=>o===0).length;
 // guest proposes: give $100k cash for one of Zack's homes
 [...B.d.querySelectorAll('#acts button')].find(b=>b.dataset.k==='trade').click();await sleep(10);
 let mm=$(B.d,'#modal.show');const want=mm.querySelector('[data-s="r"]');want.click();await sleep(5);mm=$(B.d,'#modal.show');
 for(let i=0;i<5;i++){mm.querySelector('[data-c="g+"]').click();await sleep(2);mm=$(B.d,'#modal.show');}
 mm.querySelector('#go').click();await sleep(200);
 console.log('host sees deal sheet:',!!$(A.d,'#modal.show #y'),'| guest msg:',$(B.d,'#msg .tx').textContent,'| phase',A.K.S.phase);
 $(A.d,'#modal.show #y').click();await sleep(400);
 console.log('after yes: phase',A.K.S.phase,'guest phase',B.K.S.phase,'| host cash',cashA,'->',A.K.S.players[0].cash,'| guest cash',cashB,'->',B.K.S.players[1].cash,'| host homes',ownA,'->',A.K.S.own.filter(o=>o===0).length,'| guest buttons',[...B.d.querySelectorAll('#acts button')].map(b=>b.dataset.k).join(','));
 // guest mortgages a home via Property sheet
 [...B.d.querySelectorAll('#acts button')].find(b=>b.dataset.k==='prop').click();await sleep(10);
 mm=$(B.d,'#modal.show');const mg=[...mm.querySelectorAll('[data-a]')].find(b=>b.dataset.a[0]==='m'&&!b.disabled);const before=A.K.S.players[1].cash;mg.click();await sleep(150);
 console.log('guest mortgage: host cash for Bun',before,'->',A.K.S.players[1].cash,'| guest sheet redrawn:',!!$(B.d,'#modal.show [data-a]'),'| same state:',JSON.stringify(A.K.S)===JSON.stringify(B.K.S));
 $(B.d,'#modal.show #x').click();await sleep(20);
 // play to the end, then compare
 const t0=Date.now();while(Date.now()-t0<200000&&A.K.S.phase!=='over'){n++;await step(A,n,{build:true});await step(B,n,{build:true});await sleep(3);}
 await sleep(1500);
 console.log('end: round',A.K.S.round,'| final states equal:',JSON.stringify(A.K.S)===JSON.stringify(B.K.S),'| errors',A.errs.filter(e=>!/fonts/.test(e)),B.errs.filter(e=>!/fonts/.test(e)));
 process.exit(0);})();`);
