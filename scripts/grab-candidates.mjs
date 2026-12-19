import fs from 'node:fs';
const all = JSON.parse(fs.readFileSync('/tmp/px/pexels-all.json','utf8'));
fs.mkdirSync('/tmp/cand',{recursive:true});
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const jobs=[];
for (const [slug,v] of Object.entries(all)) {
  const scored = v.candidates.map(([id,sl],i)=>{
    const s = sl.toLowerCase();
    let score = 0;
    for (const t of v.tokens) if (s.includes(t.toLowerCase())) score += 10;
    score += Math.max(0, 6-i);
    return {id, slugTitle: sl, score};
  }).sort((a,b)=>b.score-a.score).slice(0,3);
  jobs.push([slug, scored]);
}
let dl=0;
for (const [slug, picks] of jobs) {
  const dir = '/tmp/cand/'+slug; fs.mkdirSync(dir,{recursive:true});
  for (let i=0;i<picks.length;i++) {
    const p = picks[i];
    const f = `${dir}/${i+1}_${p.id}.jpg`;
    if (fs.existsSync(f) && fs.statSync(f).size>30000) continue;
    try {
      const r = await fetch(`https://images.pexels.com/photos/${p.id}/pexels-photo-${p.id}.jpeg?auto=compress&cs=tinysrgb&w=1800`,{headers:{'User-Agent':'Mozilla/5.0'}});
      if(!r.ok) throw new Error('HTTP '+r.status);
      const b = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync(f,b); dl++;
    } catch(e){ console.log('fail',slug,p.id,e.message); }
    await sleep(120);
  }
}
console.log('downloaded',dl);
