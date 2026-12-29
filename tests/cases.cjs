const fs=require('fs'),assert=require('node:assert/strict');
const code=['cases','analyst','expert','night-lab'].map(n=>fs.readFileSync('./'+n+'.js','utf8')).join('\n');
const mem=new Map(),storage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)};
function setup(store=storage){return new Function('localStorage',code+';return NightLab;')(store)}
const lab=setup();
let total=0,max=0;const factsGlobal=new Set();
const tr=(s,i)=>s.split('|')[i]||s.split('|')[0];
for(let l=0;l<3;l++){
 const unique=[new Set(),new Set()],keyFacts=new Set(),stats={},distinctChallenges=new Set();
 for(let id=0;id<lab.capacity;id++){
  const q=lab.get(l,id);
  const ctx=[l,id,q.title].join(' ');
  assert.equal(q.id,id);assert.equal(q.items.length,4+l,ctx);assert.equal(q.items.filter(r=>r.key).length,1+l,ctx);
  assert.equal(q.options.length,3,ctx);
  for(const lang of [0,1]){
   const all=[q.title,q.brief,q.hint,q.lesson,...q.options,...q.items.map(r=>r.value)];
   for(const s of all)assert(s&&tr(s,lang).trim()&&!/undefined|NaN|\[object Object\]/.test(s)&&s.split('|').length<=2,ctx+' '+s);
   assert.equal(new Set(q.options.map(s=>tr(s,lang))).size,3,ctx);
   let content=[q.title,q.brief,...q.items.filter(r=>r.key).map(r=>r.tag+' '+r.value).sort()].map(s=>tr(s,lang).replace(/[RST]\d{2}/g,'')).join(' ');
   unique[lang].add(content);
   max=Math.max(max,tr(q.brief,lang).length)
  }
  if(q.topic<15){
   const p=lab.decode(id),u=lab.detail({...p,l});
   const facts=JSON.stringify([u.rule,u.signal,u.result]);
   const {topic,x,y,task}=p;
   let expected=x?y+1:0;
   if(topic===8){
    const limit=parseInt(u.rule.value),size=parseInt(u.signal.value),used=parseInt(u.result.value);
    expected=size>limit?2:size+used>limit?1:0;
   }else if(topic===9){
    const minutes=s=>Number(s.slice(0,2))*60+Number(s.slice(3,5));
    const actual=minutes(u.signal.value)+[ -5,0,5 ][y];
    expected=actual<minutes(u.rule.value)?1:actual>minutes(u.rule.value.slice(6))?2:0;
   }else if(topic===10){
    const threshold=+u.rule.value.match(/(\d+) distinct/)[1];
    expected=Math.min(2,Math.max(0,threshold-parseInt(u.signal.value)+parseInt(u.result.value)));
   }else if(topic===11){
    expected=[[0,1,2,2],[0,1,0,0],[0,1,0,2]][y][x];
   }else if(topic===13)expected=x===(task===3?2:0)?0:y+1;
   else if(topic===14)expected=y===2?3:y===1?2:x>1?1:0;
   assert.equal(u.decision,expected,ctx);
   if(l===2){
    const r=q.brief.match(/R\d{2}/)[0],first=q.items.find(it=>it.value.startsWith(r+' / '));
    const link=first.value.split(' ')[2],middle=q.items.find(it=>it.value.startsWith(link+' / '));
    const last=q.items.find(it=>it.value.startsWith(middle.value.split(' ')[2]+' '));
    assert(first.key&&middle.key&&last.key,ctx);
   }
   if(factsGlobal.has(facts))throw Error('duplicate facts '+ctx+facts);
   factsGlobal.add(facts);
   keyFacts.add(JSON.stringify([u.rule,u.signal,u.result]));
   distinctChallenges.add(JSON.stringify([q.title,u.rule,u.signal,u.result]));
   stats[q.topic]??=new Set();stats[q.topic].add(q.options[0]);
   assert.equal(q.options[0],u.choices[u.decision]);
  }
  total++;
 }
 assert.equal(keyFacts.size,10800);
 assert(unique.every(set=>set.size===lab.capacity));
 console.log({l,keyFacts:keyFacts.size,rendered:unique.map(s=>s.size),max});
}
console.log(total+' checked');
if(process.argv.includes('--draw')){
 for(let l=0;l<3;l++){
  let session=setup(),seen=new Set(),recent=[],dupes=0;
  for(let i=0;i<lab.capacity;i++){
   if(i%37===0)session=setup();
   const zone=i%6===5?((i*17)%5):i%6;
   const q=session.draw(l,zone);
   assert(!seen.has(q.id),'repeat '+q.id);seen.add(q.id);
   if(recent.includes(q.topic))dupes++;
   recent=[...recent,q.topic].slice(-5);
   if(i%200===0)assert.equal(session.progress(l).count,i+1);
  }
  assert.equal(seen.size,lab.capacity);assert.equal(session.progress(l).count,lab.capacity);
  session.draw(l,1);assert.equal(session.progress(l).cycles,1);
  console.log({l,noRepeats:seen.size,recentTopicCount:dupes});
 }
 const off=setup(null);assert.equal(new Set(Array.from({length:300},()=>off.draw(0,0).id)).size,300);
 console.log('Storage fallback, reload, recovery, wrap and all unique draws OK');
}
