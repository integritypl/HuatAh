const fs=require('fs');
let h=fs.readFileSync('src/index.src.html','utf8');
const rep=(tag,file)=>{h=h.replace(`/*${tag}*/`,()=>fs.readFileSync(file,'utf8').replace(/<\/script/gi,'<\\/script'));};
rep('ENGINE','src/engine.js');rep('ART','src/art.js');rep('UI','src/ui.js');
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',h);console.log('built',h.length);
const v=fs.readFileSync('src/ui.js','utf8').match(/const APP_VER = '([^']+)'/)[1];fs.writeFileSync('dist/version.json',JSON.stringify({v})+'\n');console.log('version',v);
