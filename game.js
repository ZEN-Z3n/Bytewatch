'use strict';
const app=document.querySelector('#app'),modal=document.querySelector('#modal');
const read=(key,def)=>{try{return localStorage.getItem('bw1.'+key)??def}catch{return def}};
function save(key,value){try{localStorage.setItem('bw1.'+key,value)}catch{}}
let hi=read('hi','0')==='1',sound=read('sound','1')==='1',level=Number(read('level','0'))||0;
if(![0,1,2].includes(level))level=0;
let page='home',results=[],district=0,current,answers,pins,move,hinted,extra,historyLog=[],last,high;
const caseCount=NightLab.capacity.toLocaleString('en-IN');
const levels=['Beginner','Intermediate','Advanced'];
const zones=['Market','Campus','Exchange','Station','Cloud Park'];
const say=(en,h)=>hi?h:en;
const tr=s=>s.split('|')[hi?1:0]||s.split('|')[0];
const best=()=>Number(read('best'+level,'0'))||0;
const total=()=>results.reduce((t,r)=>t+(r?.points||0),0);
const secured=()=>results.filter(r=>r?.ok).length;
const pad=n=>String(n).padStart(3,'0');
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const txt=s=>escapeText(tr(s));
const getOrder=()=>{let a=[0,1,2];for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function header(){
 return '<header><button class="brand" data-do="home" aria-label="'+say('Home','Home')+'">'+icon('shield',36)+'<span>NIGHT SHIFT<span class="cursor">_</span></span></button><div class="tools">'+
 (page==='home'?'':'<button data-do="help" class="tool" aria-label="How to play" title="How to play">'+icon('book',20)+'</button>')+
 '<button class="tool language" data-do="lang" title="'+say('Switch to Hinglish','Switch to English')+'" aria-label="'+say('English, change language','Hinglish, language badlo')+'">'+icon('lang',17)+say('English','Hinglish')+'<span class="chev"></span></button>'+
 '<button data-do="sound" class="tool" aria-label="'+say('Sound','Sound')+'" title="'+say('Sound','Sound')+' '+(sound?'on':'off')+'" aria-pressed="'+sound+'">'+icon(sound?'sound':'mute',22)+'</button></div></header>'
}
function menu(){
 return `<main class="menu">
 <div class="overline"><span class="glitch"></span>${say('Cyber defense game','Cyber defense game')}</div>
 <h1>${logo()}</h1>
 <p class="tagline">${say('Find the clues. Stop cyber threats.<br>Keep <b>4 of 5 districts</b> online.','Clues dhoondo. Cyber threats roko.<br><b>5 mein se 4 districts</b> online rakho.')}</p>
 <div class="choices">
 <div class="legend">${say('Choose difficulty','Difficulty chuno')}</div>
 <div class="levels" role="group" aria-label="Difficulty">${levels.map((name,i)=>`<button class="level l${i}" aria-pressed="${level===i}" data-do="level" data-id="${i}">${signal(i)}${name}</button>`).join('')}</div>
 <div class="startrow"><button data-do="start" class="primary">${icon('play',17)}${say('Start shift','Shift shuru karo')}</button><button data-do="help" class="secondary">${icon('book',20)}${say('How to play','Kaise khelein')}</button></div>
 <div class="scores"><div class="best">${icon('cup',18)}Best <strong>${pad(best())}</strong><span>/ 500</span></div>
 <div class="best seen">${icon('book',17)}${say('Seen','Dekhe')} <strong>${NightLab.progress(level).count.toLocaleString('en-IN')}</strong><span>/ ${caseCount}</span></div></div>
 </div></main>
 <footer><span>${icon('pin',15)}Kolkata, India</span><i></i><span>22:00 IST</span></footer>`
}
function building(i,status){
 let windows='',a=[12,18,26,13,23][i];
 for(let j=0;j<9;j++){
  let x=4+j*9,y=44-(((i+3)*13+j*7+j*i*11)%18+5);
  if(j===4)y=30-a;
  windows+='<path fill="#0a1028" stroke="currentColor" stroke-opacity=".45" stroke-width=".65" d="M'+x+' 45V'+y+'h9v'+(45-y)+'"/>';
  if((i+j)%3===0)windows+='<path stroke="currentColor" d="M'+(x+4)+' '+y+'v-5"/>';
  for(let k=0;k<2;k++)for(let l=y+2;l<43;l+=4)if((k+j*l+i+l)%5>0)windows+='<path opacity="'+((j*l+i+k)%4===0?.48:.95)+'" d="M'+(x+2+k*4)+' '+l+'h2v2h-2z"/>';
 }
 return '<div class="district '+status+'" aria-label="'+zones[i]+', '+status+'"><svg aria-hidden="true" viewBox="0 0 89 46" fill="currentColor" shape-rendering="crispEdges">'+windows+'<path d="M0 44h89v2H0z"/></svg><span>'+(status==='online'?icon('check',13):status==='offline'?icon('close',11):'')+zones[i]+'</span></div>'
}
function map(){
 return `<div class="sky" role="group" aria-label="Districts">${zones.map((z,i)=>building(i,page==='play'&&district===i?'active':!results[i]?'waiting':results[i].ok?'online':'offline')).join('')}</div>`
}
function hud(){
 return `<div class="hud"><div><div class="legend">${levels[level]}</div><b class="count">${secured()}/5 <em>online</em></b></div>${map()}<div class="points"><div class="legend">Score</div><b class="count">${pad(total())}</b></div></div>`
}
function start(){
 results=[];historyLog=[];extra=false;high=false;loadCase(0);tone('start');
}
function loadCase(i,recovery=false){
 district=i;extra=recovery;current=NightLab.draw(level,district);
 answers=getOrder();pins=[];move=-1;hinted=false;page='play';render(true);
}
function description(){
 return `<div class="caseinfo"><div class="overline">${extra?say('Recovery','Recovery'):say('Case','Case')+' 0'+(district+1)+' / 05'}<i></i>${zones[district]}<span class="casecode">#${current.identity}</span></div><h1>${txt(current.title)}</h1><p>${txt(current.brief)}</p></div>`
}
function evidence(it,i,done){
 const hit=pins.includes(i),style=done?it.key?'positive':hit?'negative':'muted':hit?'chosen':'';
 return `<button class="option clue ${style}" data-do="pin" data-id="${i}" aria-pressed="${hit}" ${done?'disabled':''}><span class="key">${done&&it.key?icon('check',14):done&&hit?icon('close',12):i+1}</span><span class="tag">${it.tag}</span><span>${txt(it.value)}</span>${hit?'<span class="yours">'+(done?say('You','Tum'):icon('pin',16))+'</span>':''}</button>`
}
function response(idx,i,done){
 const hit=move===idx,style=done?idx===0?'positive':hit?'negative':'muted':hit?'chosen':'';
 return `<button class="option action ${style}" data-do="move" data-id="${i}" aria-pressed="${hit}" ${done?'disabled':''}><span class="key">${done&&idx===0?icon('check',14):done&&hit?icon('close',12):'ABC'[i]}</span><span>${txt(current.options[idx])}</span>${hit&&done?'<span class="yours">'+say('You','Tum')+'</span>':''}</button>`
}
function challenge(){
 let done=page==='feedback',need=level+1,ready=pins.length===need&&move>=0;
 return `<main class="board">${hud()}<section class="console">
 <div class="casehead">${description()}${done?'':`<button class="hint" data-do="hint" aria-pressed="${hinted}">${icon('bulb',16)}${hinted?say('Hint used','Hint liya'):say('Hint · −10','Hint · −10')}</button>`}</div>
 ${hinted&&!done?'<p role="status" class="tip">'+txt(current.hint)+'</p>':''}
 ${done?feedback():''}
 <div class="columns"><div><h2><span>01</span>${done?say('Key evidence','Sahi saboot'):say('Pin '+need+' clue'+(need===1?'':'s'),need+' clue'+(need===1?'':'s')+' chuno')}<small>${done?(last.evidence?'+40':'+0'):pins.length+' / '+need}</small></h2>
 <div class="options">${current.items.map((it,i)=>evidence(it,i,done)).join('')}</div></div>
 <div class="responses"><h2><span>02</span>${done?say('Best response','Sahi action'):say('Choose your response','Apna action chuno')}<small>${done?(last.action?'+60':'+0'):''}</small></h2>
 <div class="options">${answers.map((idx,i)=>response(idx,i,done)).join('')}</div>
 ${done?'':`<button class="primary submit" data-do="submit" ${ready?'':'disabled'}>${icon('shield',22)}${say('Lock in answer','Jawab lock karo')}</button>`}
 </div></div>
 ${done?'<div class="mobile-next">'+nextBtn()+'</div>':''}
 </section><div class="under"><button data-do="home">${icon('home',16)}${say('End shift','Shift chhodo')}</button><span class="shortcuts">${say('Numbers for clues · A B C for actions · Enter to confirm','Numbers se clues · A B C se action · Enter se confirm')}</span></div></main>`
}
function resolve(){
 if(pins.length!==level+1||move<0)return;
 const evidence=pins.every(id=>current.items[id].key),action=move===0;
 const ok=evidence&&action,points=Math.max(0,(evidence?40:0)+(action?60:0)-(hinted?10:0));
 const before=results[district]?.points||0;
 last={evidence,action,ok,points,delta:Math.max(0,points-before),district,current,hinted,extra};
 historyLog.push(last);
 if(!extra||points>before)results[district]=last;
 page='feedback';tone(ok?'ok':'miss');render(true);
}
function nextBtn(){
 let label=extra||district===4&&secured()===5?say('View results','Result dekho'):district===4?say('Recovery round','Recovery round'):say('Next case','Agla case');
 return `<button class="primary advance" data-do="next">${label}</button>`
}
function feedback(){
 let short=last.ok?say('District online','District online'):last.action?say('Right action, missed evidence','Action sahi, saboot chhoota'):last.evidence?say('Right clues, wrong action','Clues sahi, action galat'):say('District offline','District offline');
 return `<div class="verdict ${last.ok?'good':'bad'}" role="status"><div><b>${icon(last.ok?'check':'close',17)}${short} · +${last.delta}${hinted?say(' (hint used)',' (hint liya)'):''}</b><p>${txt(current.lesson)}</p></div>${nextBtn()}</div>`
}
function recovery(){
 return `<main class="board compact">${hud()}<section class="console end">
 <div class="overline">${icon('bolt',16)}${say('One recovery available','Ek recovery baaki hai')}</div>
 <h1>${say('Restore a district','Ek district bachao')}</h1>
 <p>${say('Choose one offline district. Solve a fresh case to bring it back online. Your higher score counts.','Ek offline district chuno aur naya case solve karke use online laao. Behtar score count hoga.')}</p>
 <div class="restore-list">${results.map((r,i)=>r.ok?'':`<button data-do="restore" class="option" data-id="${i}">${icon('bolt',18)}${zones[i]}<span class="spacer"></span>${r.points} / 100</button>`).join('')}</div>
 <button class="secondary" data-do="finish">${say('Skip to results','Result dekho')}</button></section></main>`
}
function finish(){
 page='end';high=total()>best();if(high)save('best'+level,total());tone(secured()>=4?'win':'miss');render(true)
}
function summary(){
 const won=secured()>=4;
 return `<main class="board compact">${hud()}<section class="console end"><div class="overline">${won?icon('cup',20):icon('flag',18)}${say('Shift complete','Shift poori hui')}</div>
 <h1>${secured()===5?say('Perfect defense','Saare districts safe'):won?say('City secured','Shehar safe hai'):say('City offline','Shehar offline hai')}</h1>
 <p>${say(secured()+' of 5 districts online. '+(won?'You protected Kolkata.':'You need 4 to win.'),'5 mein se '+secured()+' districts online. '+(won?'Tumne Kolkata ko bacha liya.':'Jeetne ke liye 4 chahiye.'))}</p>
 <div class="result-score">${pad(total())} <em>/ 500</em><small>${icon('cup',17)}${high?say('New best!','Naya best!'):say('Best ','Best ')+pad(best())}</small></div>
 <div class="startrow"><button class="primary" data-do="start">${icon('play',15)}${say('Play again','Phir khelo')}</button><button class="secondary" data-do="home">${say('Main menu','Main menu')}</button></div>
 ${won&&level<2?`<button class="unlock" data-do="harder">${say('Try ','Try karo · ')+levels[level+1]}</button>`:''}
 <h2>${say('Review your shift','Apni shift dekho')}</h2>
 ${historyLog.map(r=>`<details><summary class="${r.ok?'good':'bad'}">${icon(r.ok?'check':'close',14)}${txt(r.current.title)}${r.extra?' · Recovery':''} <small>${r.points}/100</small></summary><p>${txt(r.current.lesson)}</p><p><b>${say('Best response','Sahi action')}</b> · ${txt(r.current.options[0])}</p></details>`).join('')}</section></main>`
}
function render(reset=false){
 const focused=document.activeElement,sel=focused&&focused.dataset.do,id=focused?.dataset.id;
 document.documentElement.lang=hi?'hi-Latn':'en';document.body.className=page==='home'?'landing':'playing';
 app.innerHTML=header()+({home:menu,play:challenge,feedback:challenge,recovery,end:summary})[page]();
 if(reset){window.scrollTo(0,0);let title=app.querySelector('h1');title.tabIndex=-1;title.focus({preventScroll:true})}
 else if(sel){app.querySelector('[data-do="'+sel+'"]'+(id!==undefined?'[data-id="'+id+'"]':''))?.focus({preventScroll:true})}
}
function showModal(type){
 let help=type==='help',lang=type==='lang';
 let body=help?`<p>${say('Protect Kolkata for one night. Keep at least 4 of 5 districts online. There’s no timer.','Ek raat Kolkata ki raksha karo. 5 mein se 4 districts online rakho. Koi timer nahi hai.')}</p>
 <ol><li>${say('Read the alert. Pin 1 clue on Beginner, 2 on Intermediate or 3 on Advanced. Tap again to unpin.','Alert padho. Beginner par 1, Intermediate par 2 aur Advanced par 3 clues chuno. Hatane ke liye phir tap karo.')}</li>
 <li>${say('Choose a response and lock it in. Some alerts are harmless.','Action chuno aur lock karo. Kuch alerts harmless hain.')}</li>
 <li>${say('Earn 40 for the exact clues and 60 for the right response. You need both to secure the district. A hint costs 10 points.','Sahi clues ke 40 aur sahi action ke 60 points. District bachane ke liye dono sahi chahiye. Hint ke 10 points katenge.')}</li>
 <li>${say('After five cases, you can retry one offline district with a new case. The better score counts.','5 cases ke baad ek offline district ke liye naya case milega. Achha score count hoga.')}</li></ol>
 <h2>${say('Controls','Controls')}</h2><p>${say('Use a modern phone or computer browser with JavaScript. Tap or click, or use 1–6 for clues, A–C for actions and Enter to confirm.','JavaScript wale modern phone ya computer browser mein tap ya click karo. Keyboard par 1–6 clues, A–C actions aur Enter se confirm karo.')}</p>
 <p class="fine">${say('Each level has '+caseCount+' fictional cases. Seen counts cases opened, including recovery. With site storage enabled, you get new cases until the deck runs out. Preferences, scores and history stay in this browser.','Har level mein '+caseCount+' fictional cases hain. Dekhe mein recovery bhi count hoti hai. Browser storage on ho toh saare cases dekhne ke baad hi repeat honge. Settings, scores aur history isi browser mein rehte hain.')}</p>
 <button class="primary" data-do="close">${say('Got it','Samajh gaya')}</button>`:lang?
 ['English','Hinglish'].map((s,i)=>`<button class="option ${i===+hi?'chosen':''}" data-do="switch" data-id="${i}">${s}${i===+hi?icon('check',15):''}</button>`).join(''):`<p>${say('This shift’s progress will be lost. Your previous best stays saved.','Is shift ki progress chali jaayegi. Purana best score rahega.')}</p><div class="startrow"><button class="primary" data-do="close">${say('Keep playing','Khelte raho')}</button><button class="secondary" data-do="exit">${say('End shift','Shift chhodo')}</button></div>`;
 modal.innerHTML=`<div class="modal-title"><h1 id="modalTitle">${help?say('How to play','Kaise khelein'):lang?say('Language','Bhasha'):say('Leave this shift?','Shift chhodna hai?')}</h1><button class="tool" data-do="close" aria-label="Close">${icon('close',16)}</button></div>${body}`;
 modal.showModal();modal.scrollTop=0;
}
function act(cmd,id){
 if(cmd==='sound'){sound=!sound;save('sound',+sound);tone('tap');render();return}
 if(!['start','submit','next','restore','finish','harder'].includes(cmd))tone('tap');
 switch(cmd){
 case 'level':level=id;save('level',level);render();break;
 case 'start':start();break;
 case 'harder':level=Math.min(level+1,2);save('level',level);start();break;
 case 'pin':if(page!=='play')return;
  if(pins.includes(id))pins=pins.filter(n=>n!==id);
  else{if(pins.length>=level+1)pins.shift();pins.push(id)}
  render();break;
 case 'move':if(page!=='play')return;move=answers[id];render();break;
 case 'submit':if(page==='play')resolve();break;
 case 'next':if(page!=='feedback')return;
  if(extra||district===4&&secured()===5)finish();
  else if(district===4){tone('restore');page='recovery';render(true)}
  else {tone('tap');loadCase(district+1)}break;
 case 'restore':tone('restore');loadCase(id,true);break;
 case 'finish':finish();break;
 case 'hint':if(!hinted){hinted=true;render()}break;
 case 'home':if(page==='end'){page='home';render(true)}else if(page!=='home')showModal('exit');break;
 case 'lang':case 'help':showModal(cmd);break;
 case 'switch':modal.close();hi=!!id;save('hi',+hi);render();break;
 case 'exit':modal.close();page='home';render(true);break;
 case 'close':modal.close();break;
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-do]');if(b&&!b.disabled)act(b.dataset.do,Number(b.dataset.id))});
document.addEventListener('keydown',e=>{
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 const key=e.key.toLowerCase();
 if(key==='escape'&&page!=='home'){act('home');return}
 if(key==='enter'){
  if(e.target.matches?.('button,summary')&&!(e.target.matches('[data-do="pin"],[data-do="move"]')&&!e.target.matches(':focus-visible')))return;
  const cmd={home:'start',play:'submit',feedback:'next',end:'start'}[page];if(cmd){e.preventDefault();act(cmd)}return
 }
 if(page==='play'){
  if(/^[1-6]$/.test(key)&&+key<=current.items.length){e.preventDefault();act('pin',+key-1);document.activeElement.blur()}
  else if(/^[abc]$/.test(key)){e.preventDefault();act('move','abc'.indexOf(key));document.activeElement.blur()}
 }
});
render();
