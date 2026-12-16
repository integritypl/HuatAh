const H=require('../src/engine.js');
let ended=0,r=[];const N=+process.argv[2]||200;
for(let seed=1;seed<=N;seed++){const s=H.newGame({players:[0,1,2].map(i=>({name:'P'+i,kind:'bot'}))},seed);let k=0;
while(s.phase!=='over'&&k++<80000&&s.round<=200){ if(s.phase==='deal') H.answerProposal(s,false); else H.botStep(s);}
if(s.phase==='over'){ended++;r.push(s.round)}}
r.sort((a,b)=>a-b);console.log('ended',ended,'/',N,'median',r[r.length>>1],'p90',r[Math.floor(r.length*.9)]);
