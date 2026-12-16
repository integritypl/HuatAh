const fs=require('fs');const {Window}=require('happy-dom');
(async()=>{const win=new Window({width:390,height:760,url:'https://example.test/',settings:{disableJavaScriptFileLoading:true,disableCSSFileLoading:true}});
const errs=[];win.addEventListener('error',e=>errs.push(String(e.message||e)));
win.localStorage.setItem('huat.prefs.v1',JSON.stringify({sound:false,speed:400}));
win.document.write(fs.readFileSync('dist/index.html','utf8'));await win.happyDOM.waitUntilComplete();
const d=win.document;d.querySelector('#setup #go').click();await new Promise(r=>setTimeout(r,50));
for(let n=0;n<400;n++){if(d.querySelector(".cardbox #ok")){const nb=d.querySelector(".cardbox.news h3");if(nb)console.log("NEWS:",nb.textContent,"|",d.querySelector(".cardbox.news p").textContent,"| ticker after?");d.querySelector("#ok").click();await new Promise(r=>setTimeout(r,30));continue}{const b=[...d.querySelectorAll('#acts button')].find(b=>!b.disabled&&(b.dataset.k==='roll'||/Roll|End|Pass|Buy/.test(b.textContent)));if(b)b.click();await new Promise(r=>setTimeout(r,60));}}
console.log('spot:',d.querySelector('#spot').textContent.slice(0,200));
console.log('feed:',[...d.querySelectorAll('#feed .fl')].map(f=>f.textContent).filter(t=>/News|"/.test(t)).slice(0,8));
console.log('round',win.__huat.S.round,'ticker',d.querySelector('#ticker').className,d.querySelector('#ticker').textContent);console.log('allfeed',[...d.querySelectorAll('#feed .fl')].length);console.log('errs',errs);await win.happyDOM.close();process.exit(0)})();
