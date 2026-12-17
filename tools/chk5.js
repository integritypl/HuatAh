const fs=require('fs');const {Window}=require('happy-dom');
(async()=>{const win=new Window({width:390,height:844,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.message||e)));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:4,tut:1,len:10}));
win.document.write(fs.readFileSync('/home/user/huat/dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document;const sleep=ms=>new Promise(r=>setTimeout(r,ms));const K=win.__huat;
d.querySelector('#setup #go').click();await sleep(50);
const S=K.S; S.players[0].pos=K.H.HAWKER-3;
// force the dice by roll with forced values through act
await K.act(K.H.roll,[1,2]);await sleep(50);
const m=d.querySelector('#modal.show');
console.log('phase',S.phase,'| sheet:',m&&m.querySelector('h2').textContent,'|',m&&m.querySelector('.sub').textContent,'| buttons',m&&m.querySelectorAll('[data-ang]').length,'| act btn',[...d.querySelectorAll('#acts button')].map(b=>b.textContent).join(','));
const cash=S.players[0].cash, prizes=S.pick.prizes.slice();
m.querySelector('[data-ang="2"]').click();await sleep(30);
console.log('reveal:',[...d.querySelectorAll('#modal.show .amt')].map(x=>x.textContent).join(','),'| mine:',d.querySelector('#modal.show .angb.mine .amt').textContent,'| msg:',d.querySelector('#modal.show .angmsg').textContent);
await sleep(1200);
console.log('after: modal',!!d.querySelector('#modal.show'),'| phase',S.phase,'| cash +',S.players[0].cash-cash,'prize',prizes[2],'| stats.ang',S.stats[0].ang);
console.log('errs',errs);await win.happyDOM.close();process.exit(0)})();
