// v1.3 screens at iPhone size: haggle, pick 1 of 2 rolls, sabotage sheet, faces
const fs=require('fs');const {Window}=require('happy-dom');
(async()=>{const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.error||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:4,tut:1,len:10,ballot:false,auctions:false,powers:false}));
win.document.write(fs.readFileSync(__dirname+'/../dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();{const cu=win.document.querySelector('#setup #custom');if(cu)cu.click();}
const d=win.document,sleep=ms=>new Promise(r=>setTimeout(r,ms)),K=win.__huat;
d.querySelector('#setup #go').click();await sleep(80);
const S=K.S;const btns=()=>[...d.querySelectorAll('#acts button')].map(b=>b.textContent.trim());
console.log('turn',S.turn,'phase',S.phase,'buttons:',btns().join(' | '));
// ---- pick 1 of 2
d.querySelector('#acts [data-k="two"]').click();await sleep(100);d.querySelector('#twoGo').click();await sleep(400);
let m=d.querySelector('#modal.show');
console.log('choice sheet:',m&&m.querySelector('h2').textContent,'| options:',m&&[...m.querySelectorAll('.rollOpt')].map(x=>x.textContent.replace(/\s+/g,' ').trim()).join(' / '));
const want=S.choice[1];m.querySelectorAll('.rollOpt')[1].click();
for(let i=0;i<100&&K.busy;i++)await sleep(50);
console.log('landed on',S.players[0].pos,'expected',(want[0]+want[1])%K.H.N,'pick2 left',S.players[0].pick2,'phase',S.phase);
let mm=d.querySelector('#modal.show');if(mm){const b=mm.querySelector('#no,#x,.alt');b&&b.click();await sleep(50);}
if(S.phase==='buy'){K.act(K.H.decline);for(let i=0;i<60&&K.busy;i++)await sleep(50);}
mm=d.querySelector('#modal.show');if(mm){const b=mm.querySelector('#no,#x,.alt,#ok');b&&b.click();await sleep(50);}
console.log('two-roll button gone:',!btns().some(t=>t.includes('2 rolls')),'| buttons:',btns().join(' | '));
// ---- sabotage sheet
S.players[0].sabs=['mrt','slipper'];K.renderAll();
console.log('sabotage button:',btns().find(t=>t.startsWith('Sabotage')),'| card tag:',d.querySelector('#pl0 .sabt')&&d.querySelector('#pl0 .sabt').textContent);
d.querySelector('#acts [data-k="sab"]').click();await sleep(60);
m=d.querySelector('#modal.show');console.log('sab sheet:',m&&m.querySelector('h2').textContent,'| cards:',m&&[...m.querySelectorAll('.sabCard b')].map(x=>x.textContent).join(', '),'| targets:',m&&[...m.querySelectorAll('[data-to]')].map(b=>b.textContent).join(','));
m.querySelector('[data-to="1"]').click();let faces=0;for(let i=0;i<60;i++){await sleep(50);faces=Math.max(faces,d.querySelectorAll('.face').length);}
for(let i=0;i<100&&K.busy;i++)await sleep(50);
console.log('target stalled:',S.players[1].stall,'| faces seen:',faces,'| tag:',d.querySelector('#pl1 .tag.off')&&d.querySelector('#pl1 .tag.off').textContent,'| sabs left',JSON.stringify(S.players[0].sabs));
// ---- haggle with a bot
const free=K.H.SQ.find(q=>K.H.BUYABLE(q)&&S.own[q.i]<0&&q.type==='prop');S.own[free.i]=1;K.renderAll();
d.querySelector('#acts [data-k="trade"]').click();await sleep(60);
m=d.querySelector('#modal.show');m.querySelector('[data-t="1"]').click();await sleep(30);m=d.querySelector('#modal.show');
m.querySelector(`[data-s="r"][data-i="${free.i}"]`).click();await sleep(30);m=d.querySelector('#modal.show');
m.querySelector('#go').click();await sleep(30);m=d.querySelector('#modal.show');
console.log('bot reply:',m.querySelector('.reply')&&m.querySelector('.reply').textContent,'| haggle buttons:',[...m.querySelectorAll('.haggle button')].map(b=>b.textContent).join(' | '));
m.querySelector('#half').click();await sleep(30);m=d.querySelector('#modal.show');
if(m&&m.querySelector('.haggle')){console.log('after offer less:',m.querySelector('.reply').textContent,'| buttons:',[...m.querySelectorAll('.haggle button')].map(b=>b.textContent).join(' | '));
 const c=S.players[0].cash;m.querySelector('#payAsk').click();for(let i=0;i<60&&K.busy;i++)await sleep(50);await sleep(100);
 console.log('paid final price: owner now',S.own[free.i],'cash',c,'->',S.players[0].cash);}
else console.log('bot accepted the lower offer: owner now',S.own[free.i]);
// a stalled bot's turn
console.log('errs',errs);await win.happyDOM.close();process.exit(0)})();
