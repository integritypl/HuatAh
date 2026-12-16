const fs=require('fs');const {Window}=require('happy-dom');
(async()=>{const win=new Window({width:390,height:760,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.message||e)));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:400,len:10}));
win.document.write(fs.readFileSync('dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document;const sel=d.querySelector('#len');console.log('len options',[...sel.options].map(o=>o.textContent).join(' | '),'value',sel.value);
d.querySelector('#setup #go').click();await new Promise(r=>setTimeout(r,80));
console.log('maxRounds',win.__huat.S.maxRounds,'dz at start',d.querySelectorAll('.cell.dz').length,'risk',d.querySelectorAll('.cell.dz.risk').length);
const S=win.__huat.S;S.maxRounds=1;[1,3].forEach(i=>S.own[i]=1);win.__huat.renderAll();
console.log('boss after giving set',d.querySelectorAll('.cell.boss').length);
let sets=0,over=null;
for(let n=0;n<600&&!over;n++){
  if(d.querySelector('.sheet.over')){over=d.querySelector('.sheet.over');break}
  if(d.querySelector('.cardbox #ok')){d.querySelector('#ok').click();await new Promise(r=>setTimeout(r,20));continue}
  const b=[...d.querySelectorAll('#acts button,.modal button')].find(b=>!b.disabled&&/Roll|End|Buy|Pass|Ok|Decline|No/.test(b.textContent));
  if(b)b.click();await new Promise(r=>setTimeout(r,40));
  sets=Math.max(sets,d.querySelectorAll('.cell.boss').length);
}
console.log('boss cells seen',sets,'over',!!over,'round',win.__huat.S.round);
if(over){await new Promise(r=>setTimeout(r,3000));console.log('over done class',over.className,'| rows',[...over.querySelectorAll('.li')].map(l=>l.textContent).join(' / '))}
console.log('errs',errs);await win.happyDOM.close();process.exit(0)})();
