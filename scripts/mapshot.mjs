import { chromium } from 'playwright';
const b=await chromium.launch();
const c=await b.newContext({viewport:{width:1440,height:900}});
const p=await c.newPage();
await p.goto('http://localhost:4173/',{waitUntil:'networkidle'});
await p.evaluate(()=>document.getElementById('map')?.scrollIntoView());
await p.waitForTimeout(2200);
await p.screenshot({path:'/downloads/europa/08-map-selected.png'});
const paths=await p.$$('.map-svg path');
if(paths[3]){await paths[3].click();await p.waitForTimeout(1500);}
await p.screenshot({path:'/downloads/europa/08b-map-country.png'});
await b.close();
