import { chromium } from 'playwright';
const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
const p=await c.newPage();
await p.goto('http://localhost:4173/',{waitUntil:'networkidle'});
await p.waitForTimeout(3200);
const info=await p.evaluate(()=>{
  const r=(s)=>{const e=document.querySelector(s); if(!e)return null; const b=e.getBoundingClientRect(); return {sel:s,top:Math.round(b.top),h:Math.round(b.height),w:Math.round(b.width),bg:getComputedStyle(e).backgroundImage.slice(0,80)};};
  return {vh:window.innerHeight, items:[r('.hero'),r('.hero-media'),r('.hero-media img'),r('.hero-shade'),r('.hero-inner'),r('[data-hero-content]'),r('.hero-line')]};
});
console.log(JSON.stringify(info,null,1));
await p.screenshot({path:'/tmp/probe-a.png'});
await p.evaluate(()=>{const e=document.querySelector('.hero-shade'); if(e)e.style.display='none';});
await p.waitForTimeout(300); await p.screenshot({path:'/tmp/probe-noshade.png'});
await b.close();
