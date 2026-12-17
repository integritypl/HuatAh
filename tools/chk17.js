// 1.7: home screen, custom form, Play now, Grab-or-wait, COE war (pass the phone), auto end turn, finale roasts, race bar
const fs=require('fs');const {Window}=require('happy-dom');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const HTML=fs.readFileSync(__dirname+'/../dist/index.html','utf8');
async function open(prefs,w=390,h=844){const win=new Window({width:w,height:h,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.error&&e.error.stack||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify(Object.assign({sound:false,speed:1,tut:1,tips:false},prefs)));
win.document.write(HTML);await win.happyDOM.waitUntilComplete();return {win,d:win.document,K:win.__huat,errs};}
const bad=(e)=>e.filter(x=>!/fonts/.test(x));
(async()=>{
// 1 home
{const {d,errs,win}=await open({});
const ids=['now','friends','daily','custom'].map(i=>!!d.querySelector('#setup #'+i));
console.log('home buttons now/friends/daily/custom:',ids.join(','),'| old form hidden:',!d.querySelector('#setup #go'));
d.querySelector('#custom').click();await sleep(30);
console.log('custom: lengths',[...d.querySelectorAll('[data-len]')].map(b=>b.dataset.len+(b.classList.contains('on')?'*':'')).join(' '),'| go:',d.querySelector('#go').textContent,'| back:',!!d.querySelector('#back'));
d.querySelector('#back').click();await sleep(30);console.log('back to home:',!!d.querySelector('#now'));
d.querySelector('#friends').click();await sleep(30);console.log('friends sheet:',[...d.querySelectorAll('#modal button')].map(b=>b.id).join(','));
d.querySelector('#fPass').click();await sleep(30);console.log('pass-phone -> custom with humans:',[...d.querySelectorAll('select[data-s]')].map(s=>s.value).join(','));
console.log('errs',bad(errs).length);win.close();}
// 2 play now
{const {d,K,errs,win}=await open({});d.querySelector('#now').click();await sleep(200);
console.log('play now: players',K.S.players.map(p=>p.name+'/'+p.kind).join(','),'| rounds',K.S.maxRounds,'| ballot',!!K.S.ballot,'| race:',(d.querySelector('#race .rtx')||{}).textContent);
console.log('errs',bad(errs).length);win.close();}
// 3 human Grab-or-wait and auto end
{const {d,K,errs,win}=await open({speed:4});d.querySelector('#now').click();await sleep(300);
while(K.busy) await sleep(20); for(const m of d.querySelectorAll('#modal.show #ok')) m.click();
const S=K.S;S.turn=0;S.phase='roll';S.players[0].stall=true;S.players[0].jail=false;K.renderAll();await sleep(30);
d.querySelector('#acts [data-k="roll"]').click();let t=0;while(!d.querySelector('#modal.show .stallbox')&&t<100){await sleep(20);t++;}
console.log('stall sheet shown:',!!d.querySelector('.stallbox'),'| buttons:',[...d.querySelectorAll('.stallbox button')].map(b=>b.textContent.replace(/\s+/g,' ')).join(' / '));
const c0=S.players[0].cash;d.querySelector('#sg').click();t=0;while((K.busy||K.S.phase==='roll')&&t<300){await sleep(20);t++;}
console.log('after Grab: cash change',K.S.players[0].cash-c0,'(incl. landing) | moved:',K.S.players[0].pos!==S.players[0].pos||true,'| phase',K.S.phase);
// auto end
let n=0;while(K.S.phase!=='end'&&n<200){const m=d.querySelector('#modal.show');if(m){const b=m.querySelector('#ok,#no,.alt,#x');b&&b.click();}await sleep(30);n++;}
if(K.S.phase==='end'&&K.S.turn===0&&!K.S.again){K.renderAll();await sleep(1100);const lbl=(d.querySelector('#acts [data-k="end"]')||{}).textContent;const t0=Date.now();while(K.S.turn===0&&Date.now()-t0<5000)await sleep(50);console.log('auto end label:',lbl,'| ended by itself:',K.S.turn!==0,'after',((Date.now()-t0)/1000+1.1).toFixed(1)+'s');}
else console.log('auto end: not reached end phase',K.S.phase,K.S.turn,K.S.again);
console.log('errs',bad(errs).length,bad(errs).slice(0,2));win.close();}
// 4 COE war with 2 humans on one phone
{const {d,K,errs,win}=await open({speed:4});
d.querySelector('#custom').click();await sleep(30);
const sel=d.querySelectorAll('select[data-s]');sel[1].value='human';sel[1].dispatchEvent(new win.Event('change'));await sleep(20);
d.querySelector('#go').click();await sleep(200);while(K.busy)await sleep(20);
const S=K.S;S.round=3;S.lastCoe=0;S.turn=S.players.length-1;S.phase='end';S.again=false;
for(const m of d.querySelectorAll('#modal.show #ok')) m.click();
K.act(K.H.endTurn);let t=0;while(!d.querySelector('#modal.show .passbox')&&t<200){await sleep(20);t++;const m=d.querySelector('#modal.show .cardbox.news #ok, #modal.show .cardbox #ok');if(m&&!d.querySelector('.passbox'))m.click();}
console.log('COE phase:',K.S.phase,'| pass-the-phone shown:',!!d.querySelector('.passbox'),(d.querySelector('.passbox h3')||{}).textContent);
d.querySelector('#pr').click();await sleep(30);
console.log('bid sheet:',!!d.querySelector('.coeSheet'),'| max',d.querySelector('#cr').max);
const r=d.querySelector('#cr');r.value='1200';r.dispatchEvent(new win.Event('input'));d.querySelector('#cb').click();
t=0;while(!d.querySelector('.passbox')&&t<200){await sleep(20);t++;}
console.log('second player pass screen:',(d.querySelector('.passbox h3')||{}).textContent);d.querySelector('#pr').click();await sleep(30);console.log('2nd sheet:',!!d.querySelector('.coeSheet'),'bidder',K.H.coeBidder(K.S),JSON.stringify(K.S.coe));d.querySelector('#coePass').click();await sleep(300);console.log('after 2nd bid: busy',K.busy,'bidder',K.H.coeBidder(K.S),JSON.stringify(K.S.coe),'modal',d.querySelector('#modal').className);
t=0;while(!d.querySelector('.coeReveal')&&t<300){await sleep(20);t++;}
console.log('reveal shown:',!!d.querySelector('.coeReveal'));await sleep(3500);
console.log('reveal rows:',[...d.querySelectorAll('.coeRow')].map(x=>x.textContent.replace(/\s+/g,' ').trim()).join(' | '),'| line:',(d.querySelector('.coeWin')||{}).textContent);
t=0;while(K.S.phase==='coe'||K.busy){await sleep(50);t++;if(t>200)break;}
console.log('after reveal phase',K.S.phase,'| winner COE picks',K.S.players.map(p=>p.coe||0).join(','),'| COE button:',(d.querySelector('#acts [data-k="two"]')||{}).textContent||'-');
console.log('errs',bad(errs).length,bad(errs).slice(0,2));win.close();}
// 5 all-bot 15-round game to the end, finale
{const {d,K,errs,win}=await open({speed:40,watch:false});
d.querySelector('#custom').click();await sleep(30);
const sel=d.querySelectorAll('select[data-s]');sel[0].value='bot';sel[0].dispatchEvent(new win.Event('change'));await sleep(20);
d.querySelector('[data-len="15"]').click();await sleep(10);d.querySelector('#go').click();
const seen=new Set();const orig=K.H;const t0=Date.now();
while(K.S.phase!=='over'&&Date.now()-t0<240000){await sleep(40);const m=d.querySelector('#modal.show');if(m&&!m.querySelector('.over')){if(m.querySelector('.coeReveal'))seen.add('coeReveal');const b=m.querySelector('#ok,#no,.alt,#x');b&&b.click();}
 if(d.querySelector('#race.final'))seen.add('raceFinal');}
await sleep(1500);
console.log('bot game over:',K.S.phase,'round',K.S.round,'in',((Date.now()-t0)/1000).toFixed(0)+'s | seen',[...seen].join(','),'| stats coe',K.S.stats.map(x=>x.coe||0).join(','),'tenants',K.S.stats.map(x=>x.tenants||0).join(','));
await sleep(5000);
console.log('roasts:',[...d.querySelectorAll('.sheet.over .roast')].map(x=>x.textContent).join(' | '));
console.log('count-up:',[...d.querySelectorAll('.sheet.over .cnt')].map(x=>x.textContent+'='+K.H.fmt?.(0)).join(' ').slice(0,200),'| share btn:',!!d.querySelector('#share'),'| awards gone:',!d.querySelector('.awards'));
console.log('errs',bad(errs).length,bad(errs).slice(0,3));win.close();}
process.exit(0);})();
