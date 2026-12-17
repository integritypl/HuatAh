// 1.7: daily challenge from home
const fs=require('fs');const {Window}=require('happy-dom');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const HTML=fs.readFileSync(__dirname+'/../dist/index.html','utf8');
(async()=>{const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.error&&e.error.stack||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:4,tut:1,tips:false}));
win.document.write(HTML);await win.happyDOM.waitUntilComplete();const d=win.document,K=win.__huat;
d.querySelector('#daily').click();await sleep(300);for(const b of d.querySelectorAll('#modal.show button')){if(/start|play|go/i.test(b.textContent)){b.click();break;}}
await sleep(300);
console.log('daily: started',!!K.S,'| daily flag',K.S&&!!K.S.daily,'| rounds',K.S&&K.S.maxRounds,'| players',K.S&&K.S.players.map(p=>p.name+'/'+p.kind).join(','));
console.log('errs',errs.filter(x=>!/fonts/.test(x)));process.exit(0);})();
