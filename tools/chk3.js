const fs=require('fs');const {Window}=require('happy-dom');
(async()=>{const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.message||e)));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:400}));
win.document.write(fs.readFileSync('dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document;const sleep=ms=>new Promise(r=>setTimeout(r,ms));
console.log('len on',d.querySelector('.lenb.on b').textContent,'| go:',d.querySelector('#go').textContent);
d.querySelector('[data-len="10"]').click();await sleep(10);console.log('after tap quick on',d.querySelector('.lenb.on b').textContent,'| go:',d.querySelector('#go').textContent);
d.querySelector('.endless').click();await sleep(10);console.log('endless:',d.querySelector('.endless').textContent,'| go:',d.querySelector('#go').textContent);
d.querySelector('[data-len="25"]').click();await sleep(10);
d.querySelector('#setup #go').click();await sleep(50);
const m=d.querySelector('#modal.show');console.log('maxRounds',win.__huat.S.maxRounds);console.log('howto shown',!!m&&/How to play/.test(m.textContent),'steps',m&&m.querySelectorAll('.hstep').length,'busy before',!!win.__huat.busy);
m.querySelector('#x').click();await sleep(50);
const tips=new Set(),bans=new Set(),msgs=new Set();
const mo=new win.MutationObserver(()=>{const t=d.querySelector('#tip span').textContent;if(t)tips.add(t);const b=d.querySelector('#banner b').textContent;if(b)bans.add(b);const mm=d.querySelector('#msg .tx');if(mm&&mm.textContent)msgs.add(mm.textContent)});
mo.observe(d.body,{subtree:true,childList:true,characterData:true,attributes:true});
for(let n=0;n<900;n++){
  if(d.querySelector('.sheet.over'))break;
  const ok=d.querySelector('#modal.show #ok,#modal.show #x');if(ok){ok.click();await sleep(15);continue}
  const y=d.querySelector('#modal.show #y');if(y){d.querySelector('#modal.show #n').click();await sleep(15);continue}
  const b=[...d.querySelectorAll('#acts button')].find(b=>!b.disabled&&/Roll|End|Buy|Raise/.test(b.textContent))||[...d.querySelectorAll('#acts button')].find(b=>!b.disabled&&/Pass/.test(b.textContent));
  if(b)b.click();await sleep(30);
}
console.log('round',win.__huat.S.round,'over',!!d.querySelector('.sheet.over'));
console.log('TIPS:\n - '+[...tips].join('\n - '));
console.log('BANNERS:',[...bans].join(' | '));
console.log('MSG sample:',[...msgs].filter(t=>/tap|Buy|Others/.test(t)).slice(0,6).join(' || '));
console.log('errs',errs);await win.happyDOM.close();process.exit(0)})();
