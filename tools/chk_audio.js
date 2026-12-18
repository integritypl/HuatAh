// 1.7.7: a stuck iOS sound engine ("interrupted", resume never works) is replaced on the next tap.
const fs=require('fs');const {Window}=require('happy-dom');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const HTML=fs.readFileSync(__dirname+'/../dist/index.html','utf8');
(async()=>{const win=new Window({width:820,height:1180,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const made=[];let stuckFirst=true;
const node=()=>({connect(x){return x||node();},disconnect(){},start(){},stop(){},gain:{value:1,setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){}},frequency:{value:1,setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){}},Q:{value:1,setValueAtTime(){}},threshold:{value:0},knee:{value:0},ratio:{value:0},attack:{value:0},release:{value:0},detune:{value:0,setValueAtTime(){}},playbackRate:{value:1}});
class FakeCtx{constructor(){this.i=made.length;made.push(this);this.state='suspended';this.sampleRate=44100;this.currentTime=0;this.destination=node();this.stuck=stuckFirst&&this.i===0;}
 resume(){if(this.stuck){this.state='interrupted';return Promise.resolve();}this.state='running';return Promise.resolve();}
 close(){this.state='closed';return Promise.resolve();}
 createBuffer(c,l){return{getChannelData:()=>new Float32Array(l)};}
};['createGain','createOscillator','createBufferSource','createBiquadFilter','createConvolver','createDynamicsCompressor','createStereoPanner','createWaveShaper','createDelay'].forEach(k=>FakeCtx.prototype[k]=function(){return node();});
win.AudioContext=FakeCtx;win.webkitAudioContext=FakeCtx;
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:true,speed:4,tut:0,tips:false,ballot:false}));
win.document.write(HTML);await win.happyDOM.waitUntilComplete();
const tap=()=>win.dispatchEvent(new win.Event('pointerup'));
const res=[];const ok=(n,c,x='')=>{const l=(c?'PASS ':'FAIL ')+n+(x?' | '+x:'');res.push(l);console.log(l);};
tap();await sleep(50);
ok('first tap makes a sound engine',made.length===1,'engines '+made.length);
ok('first engine is stuck',made[0].state!=='running',made[0].state);
tap();await sleep(50);
ok('quick second tap does not rebuild',made.length===1,'engines '+made.length);
await sleep(1100);tap();await sleep(50);
ok('tap after 1s rebuilds the stuck engine',made.length===2,'engines '+made.length);
ok('old engine closed',made[0].state==='closed',made[0].state);
ok('new engine running',made[1]&&made[1].state==='running',made[1]&&made[1].state);
tap();await sleep(1200);tap();await sleep(50);
ok('healthy engine is kept',made.length===2,'engines '+made.length);
// background then back: suspended engine resumes
made[1].state='suspended';Object.defineProperty(win.document,'hidden',{value:false,configurable:true});win.document.dispatchEvent(new win.Event('visibilitychange'));await sleep(50);
ok('returning to the tab resumes sound',made[1].state==='running',made[1].state);
console.log('FAILS',res.filter(l=>l.startsWith('FAIL')).length);process.exit(0);})().catch(e=>{console.error(e);process.exit(1);});
