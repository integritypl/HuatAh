// 1.7.1: Pick 1 of 2 sheet can be closed and reopened
const fs=require('fs');const {Window}=require('happy-dom');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const HTML=fs.readFileSync(__dirname+'/../dist/index.html','utf8');
(async()=>{const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.error&&e.error.stack||e.message||e)));win.console.error=(...a)=>errs.push(a.join(' '));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:4,tut:1,tips:false}));
win.document.write(HTML);await win.happyDOM.waitUntilComplete();const d=win.document,K=win.__huat;
d.querySelector('#now').click();await sleep(300);while(K.busy)await sleep(20);for(const m of d.querySelectorAll('#modal.show button'))if(/go|ok/i.test(m.textContent)){m.click();break;}
await sleep(50);const S=K.S;S.turn=0;S.phase='roll';S.players[0].pick2=true;K.renderAll();await sleep(30);
d.querySelector('#acts [data-k="two"]').click();await sleep(50);
console.log('info sheet:',(d.querySelector('.twoInfo p')||{}).textContent,'| buttons',[...d.querySelectorAll('.twoInfo button')].map(b=>b.textContent).join(' / '));
d.querySelector('#twoNo').click();await sleep(50);
console.log('Not now: modal closed',!d.querySelector('#modal').classList.contains('show'),'| phase',S.phase,'| pick kept',S.players[0].pick2===true);
S.players[0].pick2=false;S.players[0].coe=2;K.renderAll();await sleep(30);
d.querySelector('#acts [data-k="two"]').click();await sleep(50);
console.log('COE info line:',(d.querySelector('.twoInfo .hintc')||{}).textContent);
d.querySelector('#twoGo').click();let t=0;while(!d.querySelector('#modal.show .choiceSheet')&&t<100){await sleep(20);t++;}
console.log('sheet open:',!!d.querySelector('#modal.show .choiceSheet'),'| buttons:',[...d.querySelectorAll('.choiceSheet button')].map(b=>b.textContent.replace(/\s+/g,' ').trim()).join(' / '));
d.querySelector('#modal .lookB').click();await sleep(50);
console.log('after See the board: modal shown',d.querySelector('#modal').classList.contains('show'),'| phase',S.phase,'| action buttons',[...d.querySelectorAll('#acts button')].map(b=>b.textContent.trim()).join(','),'| msg',d.querySelector('#msg .tx').textContent);
d.querySelector('#acts [data-k="choose"]').click();await sleep(50);
console.log('reopened:',!!d.querySelector('#modal.show .choiceSheet'));
d.querySelector('#modal').dispatchEvent(new win.MouseEvent('click',{bubbles:true}));await sleep(50);
console.log('tap outside closes:',!d.querySelector('#modal').classList.contains('show'));
d.querySelector('#acts [data-k="choose"]').click();await sleep(50);
d.querySelector('.choiceSheet [data-r="1"]').click();t=0;while((K.busy||S.phase==='choose')&&t<200){await sleep(20);t++;}
console.log('picked roll 2: phase now',S.phase,'| COE picks left',S.players[0].coe);
console.log('errs',errs.filter(x=>!/fonts/.test(x)));process.exit(0);})();
