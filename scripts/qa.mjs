import { chromium } from 'playwright';
const OUT='/downloads/europa'; const URL='http://localhost:4173/';
const log=[]; const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900}});
const p=await ctx.newPage();
p.on('console',m=>{if(m.type()==='error')log.push('console: '+m.text())});
p.on('pageerror',e=>log.push('pageerror: '+e.message));
await p.goto(URL,{waitUntil:'networkidle'}); await p.waitForTimeout(3200);

// overflow checks
const ov = await p.evaluate(()=>({doc:document.documentElement.scrollWidth, win:window.innerWidth, height:document.body.scrollHeight}));
log.push('overflow 1440: scrollWidth='+ov.doc+' innerWidth='+ov.win+' pageHeight='+ov.height);

// map interaction
await p.evaluate(()=>document.getElementById('map')?.scrollIntoView());
await p.waitForTimeout(1800);
const paths = await p.$$('.map-svg path');
log.push('map paths: '+paths.length);
if (paths[6]) { await paths[6].click(); await p.waitForTimeout(1400); }
await p.screenshot({path:OUT+'/08-map-selected.png'});

// pinned horizontal gallery
await p.evaluate(()=>document.getElementById('hidden')?.scrollIntoView());
await p.waitForTimeout(900);
await p.evaluate(()=>window.scrollBy(0,1200));
await p.waitForTimeout(1400);
const hz = await p.evaluate(()=>{
  const t=document.querySelector('.hz-track');
  return {x: t?getComputedStyle(t).transform:'none', counter: document.querySelector('.hz-num')?.textContent};
});
log.push('hz: '+JSON.stringify(hz));
await p.screenshot({path:OUT+'/09-hidden-pinned.png'});

// journey lightbox
await p.evaluate(()=>document.getElementById('journey')?.scrollIntoView());
await p.waitForTimeout(1500);
const frames = await p.$$('#journey .masonry button');
log.push('journey frames: '+frames.length);
if(frames[3]){ await frames[3].click(); await p.waitForTimeout(900); }
const lb = await p.$('.lb');
log.push('lightbox open: '+(!!lb));
await p.screenshot({path:OUT+'/10-lightbox.png'});
await ctx.close();

// 1920 hero + mobile overflow
const c2=await b.newContext({viewport:{width:1920,height:1080}}); const p2=await c2.newPage();
await p2.goto(URL,{waitUntil:'networkidle'}); await p2.waitForTimeout(3200);
await p2.screenshot({path:OUT+'/11-hero-1920.png'});
log.push('overflow 1920: '+await p2.evaluate(()=>document.documentElement.scrollWidth+'/'+window.innerWidth));
await c2.close();
const c3=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}); const p3=await c3.newPage();
await p3.goto(URL,{waitUntil:'networkidle'}); await p3.waitForTimeout(2600);
log.push('overflow 390: '+await p3.evaluate(()=>document.documentElement.scrollWidth+'/'+window.innerWidth));
await c3.close();
await b.close();
console.log(log.join('\n'));
