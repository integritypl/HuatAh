// Random-tap bug hunt: plays full games tapping any visible button, checks for errors, stuck screens and odd text.
const fs=require('fs');const {Window}=require('happy-dom');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const HTML=fs.readFileSync(__dirname+'/../dist/index.html','utf8');
const BAD=/\bNaN\b|undefined|\bnull\b|\[object|\b1 places\b|\$-|Infinity|\b1 rounds\b|\b1 storeys\b|\b1 times\b|\b1 trips\b/;
async function run(name,prefs,start,seed,W=390,H=844){
  let rs=seed;const rnd=()=>{rs=(rs*1103515245+12345)%2147483648;return rs/2147483648;};
  const win=new Window({width:W,height:H,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true,navigator:{userAgent:'test'}}});
  const errs=[];win.addEventListener('error',e=>{const t=String(e.error&&e.error.stack||e.message||e);if(!/stylesheet/.test(t))errs.push(t)});
  win.console.error=(...a)=>{const t=a.join(' ');if(!/stylesheet/.test(t))errs.push(t)};
  win.Math.random=rnd;
  win.localStorage.setItem('huat.prefs.v1',JSON.stringify(Object.assign({sound:false,speed:400,tut:1,tips:false},prefs)));
  win.document.write(HTML);await win.happyDOM.waitUntilComplete();
  const d=win.document,K=win.__huat;
  await start(d);await sleep(20);
  const odd=new Set();let stuck=0,maxStuck=0,steps=0,clicks={},lastSig='',same=0,stuckAt='';
  const vis=el=>{for(let e=el;e&&e!==d.body;e=e.parentElement){if(e.style&&e.style.display==='none')return false;}return true;};
  while(steps++<(+process.env.MAXSTEPS||6000)){
    await sleep(1);
    const S=K.S;
    if(!S){break;}
    const m=d.querySelector('#modal.show');
    // odd text scan every 25 steps
    if(steps%25===0){const t=(m?m.textContent:'')+' '+(d.querySelector('#acts')||{textContent:''}).textContent+' '+(d.querySelector('#msg')||{textContent:''}).textContent+' '+[...d.querySelectorAll('.pl')].map(x=>x.textContent).join(' ');const mm=t.match(BAD);if(mm){const i=t.indexOf(mm[0]);odd.add(t.slice(Math.max(0,i-60),i+40).replace(/\s+/g,' '));}}
    if(S.phase==='over'&&m&&m.querySelector('#again'))break;
    let pool=[];
    if(m){pool=[...m.querySelectorAll('button,[data-ang]')].filter(b=>!b.disabled&&vis(b)&&!/Main menu|Close room|Leave room|Start over|Quit|New game/i.test(b.textContent));
      if(m.classList.contains('peek')){pool=[...m.querySelectorAll('.peekPill')];}
    } else if(!K.busy){pool=[...d.querySelectorAll('#acts button')].filter(b=>!b.disabled);
      if(rnd()<0.03){const c=d.querySelectorAll('.cell');pool.push(c[Math.floor(rnd()*c.length)]);}
      if(rnd()<0.02){const mb=d.querySelector('#bMenu');if(mb)pool.push(mb);}
    }
    // range inputs: set random value
    if(m){m.querySelectorAll('input[type=range]').forEach(r=>{if(rnd()<0.5){r.value=String(Math.floor(+r.min+(+r.max-+r.min)*rnd()));r.dispatchEvent(new win.Event('input'));}});}
    if(!pool.length){
      if(!K.busy&&!m){stuck++;if(stuck>maxStuck){maxStuck=stuck;stuckAt=S.phase+' turn '+S.turn+' kind '+S.players[S.turn].kind+' acts['+d.querySelector('#acts').textContent+'] msg['+d.querySelector('#msg').textContent+']';}}
      continue;
    }
    stuck=0;
    const b=pool[Math.floor(rnd()*pool.length)];
    const key=(b.textContent||b.className||'').trim().slice(0,24);clicks[key]=(clicks[key]||0)+1;
    b.click();
    // loop detection: same modal html for many clicks
    const sig=(d.querySelector('#modal.show')||{innerHTML:''}).innerHTML.length+'|'+S.phase+'|'+S.turn+'|'+S.round;
    if(sig===lastSig)same++;else{same=0;lastSig=sig;}
  }
  const S=K.S;
  const r={name,seed,steps,phase:S&&S.phase,round:S&&S.round,max:S&&S.maxRounds,maxStuck,stuckAt:maxStuck>200?stuckAt:'',errs:errs.slice(0,3),odd:[...odd].slice(0,6)};
  win.happyDOM.abort&&win.happyDOM.abort();win.close&&win.close();
  return r;
}
const humanSeats=n=>[{name:'You',kind:'human',token:0},{name:'Bee',kind:n>1?'human':'bot',token:3},{name:'Cat',kind:n>2?'human':'bot',token:1},{name:'Dee',kind:n>3?'human':'off',token:2}];
const custom=async d=>{d.querySelector('#setup #custom').click();await sleep(10);d.querySelector('#go').click();};
const configs=[
 ['play now',{},async d=>d.querySelector('#now').click()],
 ['daily',{},async d=>d.querySelector('#daily').click()],
 ['2 humans + bot, ballot',{seats:humanSeats(2),ballot:true,len:10},custom],
 ['4 humans, auctions, powers',{seats:humanSeats(4),auctions:true,powers:true,len:10},custom],
 ['chaos',{seats:humanSeats(1),chaos:true,len:15},custom],
 ['long, no auctions/powers',{seats:humanSeats(1),auctions:false,powers:false,len:25,ballot:false},custom],
 ['steady rent',{seats:humanSeats(2),steady:true,len:10},custom],
];
(async()=>{
  const which=process.argv[2]?process.argv[2].split('|'):null;const seeds=+process.argv[3]||2;
  for(const [n,p,st] of configs){if(which&&!which.includes(n))continue;
    for(let s=1;s<=seeds;s++){const t=Date.now();const r=await run(n,p,st,s*7919+n.length);r.sec=Math.round((Date.now()-t)/1000);console.log(JSON.stringify(r));}}
  process.exit(0);
})();
