// v1.4 screens at iPhone size: setup toggles, powers, auction sheet, chaos, daily challenge
const fs=require('fs');const {Window}=require('happy-dom');
async function boot(prefs,extra){const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.error||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify(Object.assign({sound:false,speed:4,tut:1,len:10,ballot:false},prefs)));
if(extra)for(const k in extra)win.localStorage.setItem(k,extra[k]);
win.document.write(fs.readFileSync(__dirname+'/../dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();return {win,errs};}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
let {win,errs}=await boot({});let d=win.document,K=win.__huat;
const lbl=[...d.querySelectorAll('#setup label.steady b')].map(b=>b.textContent);
console.log('setup toggles:',lbl.join(' | '),'| auctions on',d.querySelector('#auctions').checked,'powers on',d.querySelector('#powers').checked,'chaos on',d.querySelector('#chaos').checked);
console.log('daily button:',d.querySelector('#daily')&&d.querySelector('#daily').textContent.replace(/\s+/g,' ').trim());
// character sheet power text
const tokBtn=d.querySelector('#setup .tok,#setup [data-tok],#setup .seat button');tokBtn&&tokBtn.click();await sleep(80);
const pows=[...d.querySelectorAll('.cc .pow')].map(x=>x.textContent);console.log('powers shown in picker:',pows.length,'| first:',pows[0]);
let m=d.querySelector('#modal.show');if(m){const b=m.querySelector('#x,.alt,#ok,.cc');b&&b.click();await sleep(60);}
d.querySelector('#chaos').click();await sleep(20);
d.querySelector('#setup #go').click();await sleep(100);
let S=K.S;console.log('started chaos',S.chaos,'auctions',S.auctions,'powers',S.powers,'| sabotage cards each:',S.players.map(p=>p.sabs.length).join(','));
// force player 0 onto an unowned property and pass
const H=K.H;let sq=H.SQ.findIndex((q,i)=>q.type==='prop'&&S.own[i]<0);
S.turn=0;S.players[0].pos=sq;S.phase='buy';K.renderAll();K.next();await sleep(150);
m=d.querySelector('#modal.show');console.log('buy sheet buttons:',m&&[...m.querySelectorAll('button')].map(b=>b.textContent.trim()).join(' | '));
const pass=m&&[...m.querySelectorAll('button')].find(b=>/auction/i.test(b.textContent));pass&&pass.click();
let a=null;for(let i=0;i<80;i++){await sleep(50);a=d.querySelector('.aucSheet');if(a&&a.querySelector('#a1'))break;}
console.log('auction sheet:',a&&a.querySelector('h2').textContent,'| bid shown:',a&&a.querySelector('.aucBid b').textContent,'| buttons:',a&&[...a.querySelectorAll('button')].map(b=>b.textContent.trim()).join(' | '));
if(a&&a.querySelector('#a5')){a.querySelector('#a5').click();}
for(let i=0;i<300&&S.phase==='auction';i++){await sleep(50);const b=d.querySelector('.aucSheet #a1');if(b&&S.auction&&S.auction.bid>=2500)d.querySelector('.aucSheet #aout').click();else if(b)b.click();}
for(let i=0;i<100&&K.busy;i++)await sleep(50);
console.log('auction done: phase',S.phase,'| owner of square:',S.own[sq],'| log tail:',(S.log||[]).slice(-2).join(' / '));
console.log('errs',errs.filter(e=>!/fonts.googleapis/.test(e)));
win.close();
// ---- daily challenge
({win,errs}=await boot({}));d=win.document;K=win.__huat;
d.querySelector('#daily').click();await sleep(120);S=K.S;const H2=K.H;
console.log('daily:',S.daily,'rounds',S.maxRounds,'players',S.players.map(p=>p.name+'('+p.kind+')').join(', '));
const tokens1=S.players.map(p=>p.token).join(',');
// finish fast: bots play, end game
S.round=S.maxRounds;S.players.forEach((p,i)=>{if(i)p.cash=100;});S.players[0].cash=30000;K.H.finish(S,[]);K.renderAll();K.next();await sleep(800);
m=d.querySelector('#modal.show');console.log('game over daily line:',m&&m.querySelector('.dailyRes')&&m.querySelector('.dailyRes').textContent.replace(/\s+/g,' '));
const kept=win.localStorage.getItem('huat.daily.v1');console.log('stored best:',kept);
win.close();
({win,errs}=await boot({},{'huat.daily.v1':kept}));d=win.document;K=win.__huat;
console.log('daily button after:',d.querySelector('#daily').textContent.replace(/\s+/g,' ').trim());
d.querySelector('#daily').click();await sleep(120);
console.log('same bots tomorrow-proof (same day same tokens):',K.S.players.map(p=>p.token).join(',')===tokens1);
console.log('errs',errs.filter(e=>!/fonts.googleapis/.test(e)));
process.exit(0);
})();
