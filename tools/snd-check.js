const fs=require('fs');const {OfflineAudioContext}=require('node-web-audio-api');
const src=fs.readFileSync('/home/user/huat/src/ui.js','utf8');
const a=src.indexOf('const Snd = (() => {'),b=src.indexOf('// ---------------- Particles');
const code=src.slice(a,b).replace("new (window.AudioContext || window.webkitAudioContext)()","CTX");
(async()=>{
 const names=['dice','step','coin','coins','pay','huat','bad','good','stamp','build','card','news','talk','drumroll','reveal','click'];
 for(const n of names){
  const CTX=new OfflineAudioContext(2,44100*4,44100);
  const listeners=[];const prefs={sound:true};
  const fn=new Function('CTX','prefs','addEventListener','document','window',code+'\nreturn {Snd, unlock: ()=>{}};');
  const fake={addEventListener:(t,f)=>listeners.push(f)};
  const {Snd}=fn(CTX,prefs,fake.addEventListener,{addEventListener(){},hidden:false},{});
  listeners[0]&&listeners[0]();
  Object.defineProperty(CTX,'state',{get:()=> 'running'});
  Snd[n]();
  const buf=await CTX.startRendering();const d=buf.getChannelData(0);
  let peak=0,rms=0,last=0;for(let i=0;i<d.length;i++){const v=Math.abs(d[i]);if(v>peak)peak=v;rms+=v*v;if(v>0.01)last=i}
  console.log(n.padEnd(9),'peak',peak.toFixed(2),'rms',Math.sqrt(rms/d.length).toFixed(3),'len',(last/44100).toFixed(2)+'s', peak>=0.99?'CLIPPING':'');
  if(n==='dice'){ // write wav for the record
    const L=buf.length,ch=buf.getChannelData(0),out=Buffer.alloc(44+L*2);out.write('RIFF',0);out.writeUInt32LE(36+L*2,4);out.write('WAVEfmt ',8);out.writeUInt32LE(16,16);out.writeUInt16LE(1,20);out.writeUInt16LE(1,22);out.writeUInt32LE(44100,24);out.writeUInt32LE(88200,28);out.writeUInt16LE(2,32);out.writeUInt16LE(16,34);out.write('data',36);out.writeUInt32LE(L*2,40);for(let i=0;i<L;i++)out.writeInt16LE(Math.max(-32768,Math.min(32767,ch[i]*32767|0)),44+i*2);fs.writeFileSync('/tmp/dice.wav',out);
    // onset detection: list impact times
    const on=[];let prev=0;const w=220;for(let i=0;i<L;i+=w){let e=0;for(let j=i;j<i+w&&j<L;j++)e+=ch[j]*ch[j];e=Math.sqrt(e/w);if(e>0.02&&e>prev*2.2)on.push((i/44100).toFixed(3));prev=e}
    console.log('  dice onsets:',on.join(' '));
  }
 }
})().catch(e=>{console.error('ERR',e);process.exit(1)});
