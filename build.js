const fs=require('fs');
let h=fs.readFileSync('src/index.src.html','utf8');
const rep=(tag,file)=>{h=h.replace(`/*${tag}*/`,()=>fs.readFileSync(file,'utf8').replace(/<\/script/gi,'<\\/script'));};
rep('ENGINE','src/engine.js');rep('ART','src/art.js');rep('UI','src/ui.js');
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',h);console.log('built',h.length);
