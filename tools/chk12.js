// v1.2 screens at iPhone size: ballot sheet, lobang, rumour, wild, big rent
const fs=require('fs');const {Window}=require('happy-dom');
(async()=>{const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.error||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:4,tut:1,len:10}));
win.document.write(fs.readFileSync(__dirname+'/../dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document,sleep=ms=>new Promise(r=>setTimeout(r,ms)),K=win.__huat;
console.log('ballot box on by default:',d.querySelector('#ballot').checked);
d.querySelector('#setup #go').click();await sleep(60);
let m=d.querySelector('#modal.show');
console.log('ballot sheet:',m&&m.querySelector('h2').textContent,'| rows:',[...m.querySelectorAll('.li')].map(x=>x.textContent.trim()).join(' / '));
m.querySelector('#ok').click();await sleep(30);
const S=K.S;console.log('after ok: modal',!!d.querySelector('#modal.show'),'phase',S.phase,'owned',S.own.filter(x=>x>=0).length);
// lobang for the human
const idx=K.H.KOPI.findIndex(c=>c.act&&c.act[0]==='lobang');const [,cost,prize,chance]=K.H.KOPI[idx].act;
S.phase='gamble';S.gamble={p:0,idx,cost,prize,chance};K.renderAll();K.next();await sleep(60);
m=d.querySelector('#modal.show');console.log('lobang sheet:',m&&m.querySelector('h3').textContent,'|',m&&m.querySelector('.odds').textContent,'| buttons',m&&[...m.querySelectorAll('button')].map(b=>b.textContent).join(','));
const c0=S.players[0].cash;m.querySelector('#yes').click();await sleep(3000);
console.log('after yes: cash',c0,'->',S.players[0].cash,'phase',S.phase);
const mm=d.querySelector('#modal.show');if(mm){const b=mm.querySelector('#ok,#x,button');b&&b.click();}
// rumour + wild
await K.act(s=>{const ev=[];s.rumour=null;K.H.wild&&0;ev.push({t:'rumour',idx:2,head:K.H.NEWS[2].head,text:K.H.NEWS[2].text});s.rumour=2;return ev;});await sleep(3000);
console.log('ticker:',(d.querySelector('#ticker')||{}).textContent);
K.act(s=>{const ev=[];K.H.wild(s,ev);return ev;});await sleep(1500);
m=d.querySelector('#modal.show');console.log('wild modal:',m&&m.textContent.replace(/\s+/g,' ').slice(0,160));
if(m){const b=m.querySelector('#ok');b&&b.click();}await sleep(2000);
// big rent to the human
K.act(s=>[{t:'rent',p:1,to:0,amt:5000,i:S.ballot[0][0]}]);let big=false;for(let i=0;i<80&&!big;i++){await sleep(50);big=d.body.textContent.includes('WALAO')||d.body.innerHTML.includes('flycoin');}
console.log('big rent shown:',big);
console.log('errs',errs);await win.happyDOM.close();process.exit(0)})();
