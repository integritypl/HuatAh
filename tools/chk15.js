// 1.5: watch-opponents switch, menu toggle, More options, bot step timing
const fs=require('fs');const {Window}=require('happy-dom');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
for(const watch of [false,true]){
const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.error||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:1,tut:1,len:10,ballot:false,watch,tips:false}));
win.document.write(fs.readFileSync(__dirname+'/../dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document,K=win.__huat;
console.log('More options closed by default:',!d.querySelector('details.more').open,'| watch box:',d.querySelector('#watchS').checked);
d.querySelector('#seats [data-s="0"],select[data-s="0"]').value='bot';d.querySelector('select[data-s="0"]').dispatchEvent(new win.Event('change'));await sleep(30);
d.querySelector('#setup #go').click();
const t0=Date.now();let moves=0,lastPos=null;
while(Date.now()-t0<6000){await sleep(20);const m=d.querySelector('#modal.show');if(m){const b=m.querySelector('#ok,#x,#no,.alt');b&&b.click();}const p=K.S.players[0].pos;if(lastPos!==null&&p!==lastPos)moves++;lastPos=p;}
console.log('watch',watch,'| bot moves in 6s:',moves,'| round',K.S.round,'| errs',errs.filter(e=>!/fonts/.test(e)).length);
win.close();}
// menu toggle
const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:1,tut:1,len:10,ballot:false}));
win.document.write(fs.readFileSync(__dirname+'/../dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document;d.querySelector('#setup #go').click();await sleep(100);
d.querySelector('#bMenu').click();await sleep(50);
console.log('menu:',d.querySelector('#watch').textContent);d.querySelector('#watch').click();await sleep(50);
console.log('after tap:',d.querySelector('#watch').textContent,'| saved:',JSON.parse(win.localStorage.getItem('huat.prefs.v1')).watch);
console.log('player card text:',d.querySelector('#pl0').textContent.replace(/\s+/g,' '));
process.exit(0);})();
