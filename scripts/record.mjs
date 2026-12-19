import { chromium } from 'playwright';
const URL='http://localhost:4173/';
const b=await chromium.launch();
const rec=async(name,viewport,dsf,seconds)=>{
  const c=await b.newContext({viewport,deviceScaleFactor:dsf,recordVideo:{dir:'/tmp/vid',size:viewport}});
  const p=await c.newPage();
  await p.goto(URL,{waitUntil:'networkidle'});
  await p.waitForTimeout(3800);
  const total=await p.evaluate(()=>document.body.scrollHeight-window.innerHeight);
  const steps=Math.round(seconds*12);
  for(let i=1;i<=steps;i++){
    const y=Math.round(total*(i/steps));
    await p.evaluate((y)=>window.scrollTo({top:y}),y);
    await p.waitForTimeout(1000/12);
  }
  await p.waitForTimeout(900);
  const v=p.video(); await c.close();
  const path=await v.path();
  const fs=await import('node:fs');
  fs.copyFileSync(path,`/tmp/vid/${name}.webm`);
  console.log(name, path);
};
await rec('desktop',{width:1440,height:900},1,26);
await rec('mobile',{width:390,height:844},2,24);
await b.close();
