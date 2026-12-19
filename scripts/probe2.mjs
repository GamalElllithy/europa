import { chromium } from 'playwright';
const b=await chromium.launch();
const c=await b.newContext({viewport:{width:1440,height:900}});
const p=await c.newPage();
await p.goto('http://localhost:4173/',{waitUntil:'networkidle'});
await p.waitForTimeout(2500);
await p.click('button[aria-label="Switch language"]');
await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{
  const out={sw:document.documentElement.scrollWidth, iw:window.innerWidth, wide:[]};
  document.querySelectorAll('h1,h2,h3,p,div,span').forEach(el=>{
    const b=el.getBoundingClientRect();
    if(b.width>0 && (b.right>window.innerWidth+1 || b.left<-1)){
      out.wide.push({tag:el.tagName, cls:(el.className||'').toString().slice(0,40), left:Math.round(b.left), right:Math.round(b.right), txt:(el.textContent||'').slice(0,24)});
    }
  });
  out.wide=out.wide.slice(0,12);
  return out;
});
console.log(JSON.stringify(r,null,1));
await b.close();
