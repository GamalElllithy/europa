import fs from 'node:fs';
const all=JSON.parse(fs.readFileSync('/tmp/px/pexels-extra.json','utf8'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for (const [slug,v] of Object.entries(all)) {
  const dir='/tmp/cand2/'+slug; fs.mkdirSync(dir,{recursive:true});
  const picks=v.candidates.slice(0,3);
  for (let i=0;i<picks.length;i++){
    const id=picks[i][0]; const f=`${dir}/${i+1}_${id}.jpg`;
    try{
      const r=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`,{headers:{'User-Agent':'Mozilla/5.0'}});
      if(!r.ok) throw new Error('HTTP '+r.status);
      fs.writeFileSync(f,Buffer.from(await r.arrayBuffer()));
    }catch(e){console.log('fail',slug,id,e.message)}
    await sleep(100);
  }
}
console.log('done');
