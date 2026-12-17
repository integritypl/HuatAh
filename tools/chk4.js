// v9 check at iPhone size: hawker ang bao pick, awards, win tally (game over and setup)
const fs=require('fs');const {Window}=require('happy-dom');
(async()=>{const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.message||e)));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:400,tut:1,len:10}));
win.document.write(fs.readFileSync('dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document;const sleep=ms=>new Promise(r=>setTimeout(r,ms));const H=win.__huat;
console.log('setup tally before:',!!d.querySelector('.setally'));
d.querySelector('#setup #go').click();await sleep(50);
// force the human onto the hawker
H.S.players[0].pos=H.H?0:0;
const hawk=win.Huat?win.Huat.HAWKER:18; H.S.players[0].pos=hawk-3;
let pickSeen=null,botPick=0,angMsgs=new Set();
const mo=new win.MutationObserver(()=>{const m=d.querySelector('#modal.show .angsheet');if(m){const h=m.querySelector('h2').textContent;if(!/Makan/.test(h))botPick++;const t=m.querySelector('.angmsg').textContent;if(t)angMsgs.add(t)}});
mo.observe(d.body,{subtree:true,childList:true,characterData:true});
const roll=[...d.querySelectorAll('#acts button')].find(b=>/Roll/.test(b.textContent));
// force dice 1+2
const orig=H.S.seed; 
for(let n=0;n<1500;n++){
  if(d.querySelector('.sheet.over'))break;
  const ang=d.querySelector('#modal.show [data-ang]:not([disabled])');
  if(ang&&/Makan/.test(d.querySelector('#modal.show h2').textContent)){ if(!pickSeen){pickSeen={btns:d.querySelectorAll('#modal.show [data-ang]').length,sub:d.querySelector('#modal.show .sub').textContent,cash:H.S.players[0].cash}} ang.click();await sleep(30);if(pickSeen&&!pickSeen.after){pickSeen.reveal=[...d.querySelectorAll('#modal.show .amt')].map(x=>x.textContent).join(',');pickSeen.msg=d.querySelector('#modal.show .angmsg').textContent} continue}
  const ok=d.querySelector('#modal.show #ok,#modal.show #x,#modal.show #no');if(ok){ok.click();await sleep(15);continue}
  const y=d.querySelector('#modal.show #y');if(y){d.querySelector('#modal.show #n').click();await sleep(15);continue}
  if(d.querySelector('#modal.show'))  {await sleep(20);continue}
  const b=[...d.querySelectorAll('#acts button')].find(b=>!b.disabled&&/Roll|End|Buy|Raise|Pick/.test(b.textContent))||[...d.querySelectorAll('#acts button')].find(b=>!b.disabled&&/Pass/.test(b.textContent));
  if(b)b.click();await sleep(30);
}
console.log('human pick:',JSON.stringify(pickSeen));
console.log('bot pick sheets seen (mutations):',botPick>0,'| ang msgs:',[...angMsgs].join(' || '));
console.log('stats:',JSON.stringify(H.S.stats));
await sleep(600);
const ov=d.querySelector('.sheet.over');
console.log('over:',!!ov,'| awards:',[...d.querySelectorAll('.aw')].map(a=>a.textContent.replace(/\s+/g,' ').trim()).join(' / '));
console.log('tally:',d.querySelector('.sheet.over .tally')&&d.querySelector('.sheet.over .tally').textContent.replace(/\s+/g,' '),'| stored',win.localStorage.getItem('huat.wins.v1'),'| button',d.querySelector('#again').textContent);
d.querySelector('#set').click();await sleep(50);
console.log('setup tally:',d.querySelector('.setally')&&d.querySelector('.setally').textContent.replace(/\s+/g,' '));
d.querySelector('#rtally').click();await sleep(10);console.log('reset btn:',d.querySelector('#rtally').textContent);d.querySelector('#rtally').click();await sleep(20);console.log('after reset:',!!d.querySelector('.setally'),win.localStorage.getItem('huat.wins.v1'));
console.log('errs',errs);await win.happyDOM.close();process.exit(0)})();
