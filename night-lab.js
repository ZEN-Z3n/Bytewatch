// Night Shift simulator. Every service has a role, a data set and a normal batch size.
// Fictional names and reserved domains only. All computation stays in the browser.
const NightLab=(()=>{
'use strict';
const services=[
 ['Burrabazar Wholesale','wholesale','buyer','orders',80],
 ['Gariahat Crafts','crafts','artisan','invoices',24],
 ['Park Street Grocer','grocer','cashier','receipts',160],
 ['College Street Library','library','librarian','loan records',45],
 ['Lakeview College','lakeview','registrar','grades',120],
 ['Campus Hostel','hostel','warden','room assignments',55],
 ['Dalhousie Payroll','payroll','accountant','payslips',95],
 ['Bengal Co-op','coop','teller','statements',35],
 ['City Benefits','benefits','reviewer','claims',65],
 ['Howrah Rail','rail','dispatcher','bookings',250],
 ['Esplanade Metro','metro','operator','travel passes',180],
 ['River Ferry','ferry','conductor','tickets',105],
 ['Skyline Hosting','skyline','engineer','server logs',90],
 ['Dockside Support','support','agent','support tickets',70],
 ['Eastside Labs','labs','researcher','lab notes',30]
];
function local(s,h){return s.split('|')[h]||s.split('|')[0]}
function join(a,b,sep=' · '){return [0,1].map(i=>local(a,i)+sep+local(b,i)).join('|')}
function spec(name,rule,signal,result,decision,choices,why,hint){
 return {name,rule,signal,result,decision,choices,why,hint}
}
const field=(tag,value)=>({tag,value});
function simulate(topic,org,task,x,y,l){
 const [site,host,role,asset,volume]=services[org];
 const f=field,t=arr=>arr[task],v=arr=>arr[x],p=arr=>arr[y];
 const first=Boolean(x&1),second=Boolean(x&2);
 const audience=['local','staff','operations'][l];
 const domain=(l?audience+'.':'')+host+'.example',code=['Cedar','Maple','Lotus','Iris'][task];
 const channel=['Mobile','Desktop','Service'][l];
 const phase=p(['Pending|Abhi pending','Blocked before execution|Pehle hi block hua','Completed|Poora hua']);
 const risk=(bad)=>bad?y+1:0;
 switch(topic){
 case 0:{
  const due=100*volume+task*275+50*l,dest=code+' '+(200+org);
  const paid=first?due+575:due,who=second?code+' '+(220+org):dest;
  return spec(t(['Vendor payment','Travel refund','Equipment fee','Service renewal']),
   f('Approval',dest+' · ₹'+due),f('Payment',who+' · ₹'+paid),f('Bank',phase),risk(x),
   ['Keep the payment on its normal path|Normal payment process rakho','Freeze the pending payment for verification|Pending payment roko aur verify karo','Keep the block and investigate the mismatch|Block rakho aur mismatch check karo','Contact the bank urgently about the settled mismatch|Galat payment ho gayi, bank se turant baat karo'],
   v(['Beneficiary and amount both match.|Naam aur amount sahi hain.','The amount exceeds approval by ₹575.|Amount ₹575 zyada hai.','The payee number differs from the order.|Payee number alag hai.','The payee and amount both changed.|Payee aur amount dono badle.']),
   'Match payee and amount, then check whether money moved.|Payee aur amount milao. Dekho paise gaye ya nahi.');
 }
 case 1:{
  const action=t(['login','pay','help','renew']),root=action+'.'+domain;
  const url=v([root,root+'.inbox.test',action+'-'+host+'.test',action+'.'+host+'-verify.example']);
  return spec('Link check · '+action,
   f('Directory','Exact host · '+root),f('Link',url+'/start'),f('Browser',p(['Unopened|Link nahi khola','Opened · no data entered|Khola, data nahi diya','Password submitted|Password diya gaya'])),risk(x),
   ['Use the verified service, the host matches|Verified service use karo, host match hai','Leave it unopened and report the link|Link bina khole report karo','Close the page, report it and review downloads|Page band karo, report karo aur downloads dekho','Report exposure, change the password and revoke sessions|Leak report karo, password badlo aur sessions revoke karo'],
   x?'The link goes outside the approved host.|Link approved host ke bahar jaata hai.':'The complete host matches the directory.|Poora host directory se match hai.',
   'Compare the full host before the slash. What did the browser send?|Slash se pehle poora host milao. Browser ne kya bheja?');
 }
 case 2:{
  const audienceRule=role+' '+t(['team','lead','auditor','backup'])+' · '+audience;
  const access=(first?'Anyone with link':audienceRule)+' · '+(second?'edit':'view only');
  return spec(t(['Monthly report','Contact list','Case folder','Audit workbook'])+' · sharing',
   f('Owner',audienceRule+' · view only'),f('Share',access),f('Audit',p(['Proposed only|Sirf proposal','Live · no opens logged|Live, open log nahi','Live · access used|Live, access use hua'])),risk(x),
   ['Accept this share as read-only and correctly scoped|Is share ko read-only aur allowed maano','Reject the proposed permission change|Nayi permission reject karo','Restrict the live share, log no recorded use|Live share roko, koi use record nahi hua','Contain the share and investigate recorded use|Share roko aur recorded use ki jaanch karo'],
   v(['Only the approved audience can view this.|Sirf approved log dekh sakte hain.','A public link exceeds the approved audience.|Public link team ke bahar khulta hai.','Editing exceeds the approved role.|Edit permission allowed nahi hai.','Public access and editing both exceed policy.|Public access aur edit dono allowed nahi hain.']),
   'Check who can do what and whether the share is live.|Kaun kya kar sakta hai aur share live hai ya nahi, dekho.');
 }
 case 3:{
  const device=t(['desk PC','work phone','office tablet','field laptop']);
  const city=['Burrabazar','Gariahat','Park St','College St','Lakeview','Hostel','Dalhousie','Co-op','Benefits office','Howrah','Esplanade','Ferry pier','Skyline','Dockside','Labs'][org]+' '+['Wi-Fi','VPN','LAN'][l];
  return spec('Sign-in · '+device,
   f('Roster',device+' · '+city+' only'),f('Sign-in',(first?'Personal device':device)+' · '+(second?'Remote gateway':city)),f('Session',p(['Approval pending|Approval pending','Login denied · no session|Login deny hua','Session issued|Session active hai'])),risk(x),
   ['Log this as expected activity|Expected activity note karo','Deny the prompt and verify the user|Prompt deny karke user verify karo','Review the failed attempt without declaring a login|Failed attempt dekho, login confirmed mat maano','Revoke the unexpected session and secure the account|Session revoke karke account secure karo'],
   v(['Both details match the roster.|Dono details roster se match hain.','This device is outside the list.|Device list se bahar hai.','The network exit differs from the approved site.|Network exit alag hai.','Both device and location differ.|Device aur location dono alag hain.']),
   'Check the device and location. Was access actually granted?|Device aur location milao. Kya access mila?');
 }
 case 4:{
  const app=t(['PDF reader','Caption editor','Receipt scanner','Calendar helper']);
  const needed=t(['Read one PDF','Edit one video','Read one receipt','Read today’s events'])+' · '+role+' · '+channel;
  return spec('Permissions · '+app,
   f('Scope',needed+' only'),f('App',v([needed,'Read every mailbox','Send mail as '+role,'Download all '+asset])),f('Consent',p(['Request only|Sirf request','Granted · no use logged|Access mila, use log nahi hua','Granted · access used|Access use hua'])),risk(x),
   ['Accept this permission as necessary|Is permission ko zaroori maano','Decline the excessive request|Extra permission deny karo','Revoke the unused grant and monitor|Bina recorded use wala grant hatao','Revoke access and investigate the recorded use|Access hatao aur recorded use ki jaanch karo'],
   x?'The permission exceeds the task.|Permission kaam se zyada hai.':'The permission matches the task.|Permission kaam se match hai.',
   'Compare scope with the feature, then look for use.|Feature aur permission milao, phir actual use dekho.');
 }
 case 5:{
  const mode=t(['Summarize','Translate','Sort','Classify']);
  return spec('AI inbox · '+mode,
   f('User',mode+' '+audience+' '+asset+' only'),f('AI plan',v([mode+' '+audience+' '+asset,'Email '+asset+' outside','Delete '+asset,'Publish '+asset])),f('Tool',p(['Awaiting permission|Permission pending','Blocked · no changes|Block hua, kuch nahi badla','Action completed|Action complete hua'])),risk(x),
   ['Accept the plan as within the user’s request|Plan ko user ke scope mein maano','Reject the extra action before execution|Extra action hone se pehle reject karo','Log a blocked attempt and inspect the input|Blocked attempt note karo aur input dekho','Pause the tool and investigate the action|Tool roko aur action ki jaanch karo'],
   x?'Untrusted input cannot authorize an extra action.|Bahar ka input extra permission nahi deta.':'The plan matches the user’s task.|Plan user ke kaam se match hai.',
   'Separate user intent, the AI plan and the tool outcome.|User ka kaam, AI ka plan aur tool ka result alag dekho.');
 }
 case 6:{
  const safe=channel+' '+host+' '+t(['error ID','version','issue number','demo timestamp']);
  return spec('Secret scan · '+t(['help ticket','team chat','public issue','demo video']),
   f('Policy','Only '+safe+' allowed'),f('Content',v([safe+' only','Private API key','Active session cookie','Password reset link'])),f('Delivery',p(['Draft only|Sirf draft','Filter blocked it|Filter ne roka','Published|Post ho gaya'])),risk(x),
   ['Clear the content as free of secrets|Content mein koi secret nahi hai','Remove the secret from the unsent draft|Draft se secret hatao','Keep the filter block and sanitize the content|Block rakho aur secret hatao','Invalidate the exposed secret, remove it and check use|Leaked secret invalidate karo aur use dekho'],
   v(['Only the approved detail is shown.|Sirf approved detail dikhi.','A private key can authorize software requests.|Private key software ko access de sakti hai.','An active cookie may carry a signed-in session.|Active cookie mein login session ho sakta hai.','A reset link may give control of an account.|Reset link se account ka control mil sakta hai.']),
   'Identify the data, then check if it left the draft.|Data ka type aur actual delivery dekho.');
 }
 case 7:{
  const amount=volume*(task+1),total=second?amount+volume:amount,target='Vault '+(org+1+15*l);
  return spec(t(['Daily archive','Image backup','Weekly copy','Billing snapshot']),
   f('Plan',target+' · '+amount+' files'),f('Job',(first?'Outside storage':target)+' · '+total+' files'),f('Transfer',p(['Queued · 0 sent|Queue mein, 0 gaye','Denied · 0 sent|Deny hua, 0 gaye','Delivered in full|Sab deliver hua'])),risk(x),
   ['Record a match to the transfer plan|Transfer plan ka match note karo','Pause the queued transfer for review|Queue wala transfer roko','Preserve the block record and investigate the attempt|Block log rakho aur attempt dekho','Stop further uploads and audit delivered files|Agla upload roko aur delivered files dekho'],
   v(['Destination and count agree.|Destination aur count match hain.','The destination is outside the approved vault.|Destination approved vault se bahar hai.','The job has extra files.|Job mein extra files hain.','Destination and count both differ.|Destination aur count dono alag hain.']),
   'Compare destination and file count. Did anything leave?|Destination aur file count milao. Files gayi ya nahi?');
 }
 case 8:{
  const limit=3*volume*(task+1)+l,count=v([limit-5,limit,limit+1,2*limit]);
  const kind=t(['SMS sends','AI calls','file exports','report builds']);
  const used=p([0,2,6]),over=used+count>limit;
  return spec('Quota · '+kind,
   f('Limit',limit+' per hour'),f('Request',count+' more '+kind),f('Meter',used+' already used this hour'),!over?0:count>limit?2:1,
   ['Allow this batch within the hourly quota|Limit ke andar batch allow karo','Retry this whole batch in a fresh window|Poora batch agle hour mein retry karo','Split this oversized batch across windows|Bada batch alag windows mein baanto','Approve a permanent quota increase|Permanent limit badha do'],
   (used+count)+' / '+limit+' · '+(over?'Hourly cap exceeded.|Hour ki limit paar hui.':'Within the cap, including equality.|Limit ke barabar bhi allowed hai.'),
   'Add prior use to the requested batch. The cap is inclusive.|Used aur requested count jodo. Limit ke barabar allowed hai.');
 }
 case 9:{
  const kind=t(['Admin pass','Support login','Maintenance slot','Backup window']);
  const start=17*60+org*12+task*3+l,end=start+30;
  const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  const skew=p([-5,0,5]),logged=start+v([-2,1,28,32]),actual=logged+skew;
  return spec(kind+' · time check',
   f('Window',clock(start)+'–'+clock(end)+' IST only'),f('Log',clock(logged)+' on device'),f('Clock',p(['Device 5 min fast|Device 5 min aage','Device on IST|Device IST par hai','Device 5 min slow|Device 5 min peeche'])),
   actual<start?1:actual>end?2:0,
   ['Keep the event inside the approved window|Event approved time mein hai','Investigate access before the window opened|Start se pehle access check karo','Investigate access after the window closed|End ke baad access check karo'],
   'Corrected time is '+clock(actual)+' IST. Compare it with both boundaries.|Sahi time '+clock(actual)+' IST hai. Dono limits se milao.',
   'Subtract time from a fast clock and add time to a slow clock.|Fast clock se time ghatao, slow mein jodo.');
 }
 case 10:{
  const kind=t(['Rota change','Invoice release','Record deletion','Access extension']);
  const needed=3+(org+task+l)%3,signs=needed+v([-1,0,1,2]),invalid=p([0,1,2]),net=signs-invalid;
  return spec(kind+' · dual control',
   f('Policy',kind+' · '+role+' · '+audience+' · '+needed+' distinct approvals'),f('Register',signs+' sign-offs logged'),f('Review',invalid+' duplicate entries'),
   net>=needed?0:net===needed-1?1:2,
   ['Mark the approval count as sufficient|Approval count poora hai','Hold for one more independent approval|Ek aur alag approval ka wait karo','Hold for two or more new approvals|Do ya zyada approvals ka wait karo'],
   'Only '+net+' independent approvals remain after duplicates are removed.|Duplicates hata kar '+net+' alag approvals bache.',
   'Subtract duplicate entries before comparing the count.|Duplicate entries ghata kar count milao.');
 }
 case 11:{
  const app=t(['Desktop client','Mobile app','Sync service','Audit agent']);
  const major=2+org,minor=task+4+l*4,baseline=major+'.'+minor;
  const observed=v([baseline,major+'.'+(minor-1),major+'.'+(minor+1),(major+1)+'.0']);
  const ok=phaseMatch(x,y);
  function phaseMatch(i,j){return j===0?i===0:j===1?i!==1:i===0||i===2}
  return spec('Release gate · '+app,
   f('Baseline',baseline+' · '+app),f('Version',observed),f('Rule',p(['Exact version only|Sirf exact version','Baseline or newer|Baseline ya usse naya','Baseline or newer within same major|Same major mein baseline ya naya'])),
   ok?0:x===1?1:2,
   ['Allow this version under the release rule|Rule ke hisaab se version allow karo','Hold for an upgrade to the baseline|Baseline tak update hone do','Hold this newer build for separate approval|Naye build ka alag approval lo'],
   'Version '+observed+(ok?' meets the rule for ':' falls outside the rule for ')+baseline+'.|Version '+observed+', baseline '+baseline+' ke rule mein '+(ok?'allowed hai.':'allowed nahi hai.'),
   'The number before the dot is the major version. Read the rule before accepting newer builds.|Dot se pehle major version hai. Naya build lene se pehle rule padho.');
 }
 case 12:{
  const method=t(['Push approval','Authenticator','Device link','Account recovery']);
  const wanted=18+org*4+task,entered=first?wanted+1:wanted;
  const result=p(['Challenge pending|Challenge pending','Challenge denied|Challenge deny hua','Login succeeded|Login ho gaya']);
  return spec(method+' · number match',
   f('Device',channel+' · '+(second?'User did not initiate':'User initiated')+' · '+wanted),f('Prompt','Number shown · '+entered),f('Auth',result),risk(x),
   ['Log a match to the user’s own request|User ka matching challenge note karo','Deny the pending request and verify separately|Pending request deny karke alag se verify karo','Review the rejected attempt and notify the user|Rejected attempt dekho aur user ko batao','Revoke the suspicious login and review activity|Suspicious session revoke karo aur activity dekho'],
   v(['The user initiated it and both numbers match.|User ne start kiya aur number match hai.','The numbers disagree.|Numbers alag hain.','Even a matching number is unsafe if the user did not start it.|Number same hai par user ne start nahi kiya.','The user did not start it and the number differs.|User ne start nahi kiya aur number alag hai.']),
   'Check both the user’s intent and number. A match alone is insufficient.|User ka intent aur number dono milao.');
 }
 case 13:{
  const job=t(['Customer lookup','Statement view','Report preview','Profile edit']);
  const target=code+'-'+(org+12+l*15),owner=first?code+'-'+(org+19+l*15):target;
  const view=second?'edit':'read';
  return spec(job+' · account boundary',
   f('Scope',target+' · '+(task===3?'edit':'read')+' only'),f('API',owner+' · '+view),f('Result',p(['Not sent yet|Abhi nahi bheja','403 · denied|403 · roka gaya','200 · success|200 · success'])),risk(first||second!==(task===3)),
   ['Record the request as within scope|Request ko allowed scope mein maano','Stop the request before it reaches the record|Request record tak jaane se pehle roko','Log a denied out-of-scope attempt|Denied attempt log karo','Contain the access and audit affected records|Access roko aur affected records dekho'],
   (first?'Record owner mismatch.':'Owner matches.')+' '+(second===(task===3)?'Operation matches.':'Operation mismatch.')+'|'+(first?'Owner alag hai.':'Owner same hai.')+' '+(second===(task===3)?'Action allowed hai.':'Action allowed nahi hai.'),
   'Match both owner and operation, then check the API result.|Owner aur action milao, phir API result dekho.');
 }
 case 14:{
  const kind=t(['Offline backup','Recovery point','Vault snapshot','Database copy']);
  const hours=4+org*4+task,age=hours+v([-3,0,1,6]);
  return spec(kind+' · recovery',
   f('Policy',audience+' · max '+hours+' h · restore test must pass'),f('Age',age+' hours old'),f('Test',p(['Restore passed|Restore pass','Restore failed|Restore fail','Never tested|Test nahi hua'])),
   y===1?2:y===2?3:age<=hours?0:1,
   ['Accept the tested copy within the age limit|Tested copy age limit mein hai','Retire the tested copy as too old|Test pass hua par copy purani hai','Investigate the failed restore and find a tested copy|Restore fail dekho aur tested copy lo','Test in isolation before relying on this backup|Bharosa karne se pehle alag environment mein test karo'],
   (age>hours?'Age exceeds policy.':'Age meets policy.')+' '+p(['Restore verified.','Failed a recovery test.','Recovery is unverified.'])+'|'+(age>hours?'Backup purana hai.':'Age theek hai.')+' '+p(['Test pass.','Test fail.','Test baaki hai.']),
   'Age and recoverability are separate checks. Resolve test failures first.|Age aur recovery alag hain. Pehle test status dekho.');
 }
 }
}

// Names, case numbers, distractor order and translations never increase the count.
const topics=15,perTopic=3*4*4*3,perZone=topics*perTopic+2,capacity=5*perZone;
const two=(n)=>String(n).padStart(2,'0');
const titles=[
 'Check the beneficiary and amount.|Payee aur amount milao.',
 'Check the exact host and what was shared.|Poora host aur share hua data dekho.',
 'Check the audience and permissions.|Audience aur permissions dekho.',
 'Check the approved device and location.|Approved device aur location milao.',
 'Check what the app is allowed to do.|App ki allowed permission dekho.',
 'The AI read an outside document. Check its authority.|AI ne bahar ka document padha. Permission dekho.',
 'Check for credentials before sharing.|Share karne se pehle secrets dekho.',
 'Verify the destination and file count.|Destination aur file count milao.',
 'Stay within the hourly limit.|Hour ki limit ke andar raho.',
 'Was access inside the approved time in IST?|Kya access approved IST time mein hua?',
 'Count independent approvals.|Alag approvals gino.',
 'Does the version meet the release rule?|Kya version release rule se match hai?',
 'Check who started the challenge and compare numbers.|Kisne start kiya aur number kya hai, dekho.',
 'Check the account and operation.|Account aur action milao.',
 'Is the copy recent enough and tested?|Kya backup naya aur tested hai?'
];
const background=[
 ['Message','Marked urgent by the sender|Sender ne urgent mark kiya'],
 ['Photo','A cropped confirmation screen|Confirmation ka cropped screenshot'],
 ['Chat','A colleague says it looks fine|Colleague kehta hai ki sab theek hai'],
 ['Badge','Familiar name and logo|Pehchana naam aur logo'],
 ['Ticket','Marked as low priority|Low priority mark kiya hai'],
 ['History','Last month’s request passed|Pichhli request pass hui thi'],
 ['Caller','Claims to be from support|Khud ko support bataya'],
 ['Subject','“No review needed”|“Review ki zaroorat nahi”'],
 ['Notice','Sent to the whole team|Poori team ko bheja gaya'],
 ['Comment','“The manager knows”|“Manager ko pata hai”'],
 ['Device','Dark mode enabled|Dark mode on hai'],
 ['Roster','Morning team on duty|Morning team duty par hai']
];
function mix(list,rng=Math.random){
 for(let i=list.length-1;i>0;i--){
  const j=Math.floor(rng()*(i+1));[list[i],list[j]]=[list[j],list[i]]
 }
 return list
}
function decode(id){
 const z=Math.floor(id/perZone),n=id%perZone,topic=Math.floor(n/perTopic);
 return {z,topic,org:z*3+Math.floor(n%perTopic/48),task:Math.floor(n%48/12),x:Math.floor(n%12/3),y:n%3}
}
function detail(c){
 const {topic,org,task,x,y}=c;
 const s=simulate(topic,org,task,x,y,c.l||0);
 // A valid operation may still have been blocked. Avoid recommending a bypass.
 if(y===1&&s.decision===0&&[0,3,5,6,7,12,13].includes(topic)){
  s.choices[0]='Check why a matching request was blocked|Matching request kyun ruki, check karo';
 }
 return s
}
function get(l,id){
 const parts={...decode(id),l},{z,topic,org,task,x,y}=parts;
 const identity=['B','I','A'][l]+String(id+1).padStart(5,'0');
 if(topic===topics){
  const item=cases[l*10+z*2+id%2];
  return {...item,id,identity,topic,items:item.items.map(r=>({...r})),options:[...item.options]}
 }
 const s=detail(parts),site=services[org][0];
 const alt=detail({...parts,x:(x+1+task%3)%4,y:(y+1)%3});
 // Stable record order for this particular case even if the language changes.
 let state=(id+1)*31+l;
 const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const noise=mix([...background],random).map(([tag,value])=>field(tag,value));
 const ref=(prefix,offset)=>prefix+two(10+((id*13+org*5+offset)%89));
 const target=ref('R',0),other=ref('R',13),link=ref('T',27),altLink=ref('T',30),receipt=ref('S',41),otherReceipt=ref('S',42);
 const row=(item,key,refText)=>({...item,key,value:refText?join(refText,item.value):item.value});
 const fact=r=>join(r.tag,r.value,' — ');
 let brief=join(site,titles[topic]),items;
 if(l===0){
  // Two facts are supplied. Find the one authoritative record that completes them.
  const seekResult=(task+org+x)%2===0;
  const needed=seekResult?s.result:s.signal;
  brief=join(brief,join(fact(s.rule),fact(seekResult?s.signal:s.result)),' ');
  items=[row(needed,true),...noise.filter(n=>n.tag!==needed.tag).slice(0,3).map(n=>row(n,false))];
 }else if(l===1){
  // Match two records to the request. A second request has another outcome.
  const seekScope=(task+x)%2===0;
  const a=seekScope?s.rule:s.signal,b=seekScope?s.signal:s.result;
  const otherA=seekScope?detail({...parts,task:(task+1)%4,org:z*3+(org+1)%3}).rule:alt.signal;
  const otherB=seekScope?alt.signal:alt.result;
  brief=join(brief,join(target,fact(seekScope?s.result:s.rule)),' ');
  items=[row(a,true,target),row(b,true,target),row(otherA,false,other),row(otherB,false,other),row(noise[0],false)];
 }else{
  // Two parallel traces. Only the first record mentions the requested ID.
  const otherRule=detail({...parts,task:(task+1)%4,org:z*3+(org+1)%3}).rule;
  brief=join(brief,'Follow '+target+' through its T and S references.|'+target+' ko uske T aur S references se trace karo.',' ');
  items=[row(s.rule,true,target+' / '+link),row(s.signal,true,link+' / '+receipt),row(s.result,true,receipt),
         row(otherRule,false,other+' / '+altLink),row(alt.signal,false,altLink+' / '+otherReceipt),row(alt.result,false,otherReceipt)];
 }
 const options=[s.choices[s.decision],...mix(s.choices.filter((_,i)=>i!==s.decision),random).slice(0,2)];
 const hint=l===2?join('Start at '+target+', match the T code, then find the same S code.|'+target+' se T code milao, phir wahi S code dhoondo.',s.hint,' '):s.hint;
 const explanation=join(s.why,fact(s.result),' ');
 return {id,identity,topic,title:s.name,brief,items:mix(items,random),options,hint,lesson:join(explanation,s.choices[s.decision],'. ')};
}

// Keep one compact, versioned deck per difficulty. A draw is recorded when shown,
// never when a round is merely scheduled. No account or server storage needed.
const memory=new Map();
const empty=()=>({bits:'0'.repeat(capacity),recent:[],last:[],cycles:0});
function readDeck(l){
 const key='bw.deck.2.'+l;
 let d=memory.get(l);
 if(d?.transient)return d;
 try{
  const raw=localStorage.getItem(key);
  if(raw&&raw!==d?.raw){
   const data=JSON.parse(raw);
   if(data.bits?.length===capacity&&!/[^01]/.test(data.bits)&&Array.isArray(data.recent)&&Array.isArray(data.last)&&Number.isSafeInteger(data.cycles))d={...data,raw};
  }else if(!raw)d=null;
 }catch{}
 if(!d)d=empty();
 memory.set(l,d);return d;
}
function writeDeck(l,d){
 const raw=JSON.stringify({bits:d.bits,recent:d.recent,last:d.last,cycles:d.cycles});
 try{localStorage.setItem('bw.deck.2.'+l,raw);d.raw=raw}catch{d.transient=true}
 memory.set(l,d);
}
function progress(l){
 const d=readDeck(l);
 return {count:d.cycles?capacity:d.bits.split('1').length-1,cycles:d.cycles}
}
function draw(l,zone){
 const d=readDeck(l);
 if(!d.bits.includes('0')){d.bits='0'.repeat(capacity);d.cycles++}
 let start=zone*perZone;
 // If recoveries depleted one area first, dispatch an unused incident from another.
 if(!d.bits.slice(start,start+perZone).includes('0'))start=Math.floor(d.bits.indexOf('0')/perZone)*perZone;
 const pools=[];
 for(let j=0;j<=topics;j++){
  const i=start+j*perTopic,end=i+(j===topics?2:perTopic),part=d.bits.slice(i,end);
  if(part.includes('0'))pools.push({j,i,part})
 }
 // Rotate subjects across shifts, including recovery. Only relax if the deck is near empty.
 const fresh=pools.filter(p=>!d.recent.includes(p.j));
 const allowed=fresh.length?fresh:pools.filter(p=>!d.recent.slice(-5).includes(p.j));
 const list=allowed.length?allowed:pools;
 const chosen=list[Math.floor(Math.random()*list.length)];
 const ids=[];
 for(let k=0;k<chosen.part.length;k++)if(chosen.part[k]==='0')ids.push(chosen.i+k);
 const avoid=ids.filter(n=>!d.last.includes(n));
 const candidates=avoid.length?avoid:ids;
 const id=candidates[Math.floor(Math.random()*candidates.length)];
 const result=get(l,id);
 d.bits=d.bits.slice(0,id)+'1'+d.bits.slice(id+1);
 d.recent=[...d.recent,chosen.j].slice(-10);
 d.last=[...d.last,id].slice(-25);
 writeDeck(l,d);
 return result
}
return {get,draw,progress,capacity,perZone,decode,detail};
})();
