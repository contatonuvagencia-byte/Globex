// Uso: node render.cjs frames  -> PNGs em frames/ ; node render.cjs preview t1,t2,... -> previews
const { chromium } = require('playwright'); const path=require('path'); const fs=require('fs'); const { pathToFileURL } = require('url');
const [mode='frames', arg=''] = process.argv.slice(2);
(async()=>{
  const b=await chromium.launch({proxy: process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined});
  const p=await b.newPage({viewport:{width:1080,height:1920}});
  await p.goto(pathToFileURL(path.join(__dirname,process.env.SRC||'index.html')).href,{waitUntil:'networkidle'});
  await p.evaluate(()=>document.fonts.ready);
  const st=p.locator('#stage');
  if(mode==='preview'){ fs.mkdirSync('prev',{recursive:true});
    for(const t of arg.split(',')){ await p.evaluate(t=>render(+t),t); await st.screenshot({path:`prev/t${t}.png`}); } }
  else { fs.mkdirSync('frames',{recursive:true}); const [T,F]=await p.evaluate(()=>[TOTAL,FPS]);
    for(let i=0;i<T*F;i++){ await p.evaluate(t=>render(t),i/F); await st.screenshot({path:`frames/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92}); } }
  await b.close();
})();
