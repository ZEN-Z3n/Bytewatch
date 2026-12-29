// Evidence is authored in display order. An asterisk marks a decisive record.
// First response is preferred in the source. The game shuffles all responses.
const cases=[];
function incident(title,brief,rows,options,hint,lesson){
 const items=rows.split(';').map(r=>{const [tag,value]=r.replace(/^\*/,'').split('~');return {tag,value,key:r.startsWith('*')}});
 cases.push({title,brief,items,options:options.split(';'),hint,lesson});
}
// BEGINNER
incident('The refund|Refund ka message',
'A shop promises a ₹600 refund. Which line shows what the payment would actually do?|Dukaan se ₹600 ka refund aana hai. Kaunsi line batati hai ki paisa kidhar jaayega?',
'Chat~Your refund is ready.|Aapka refund ready hai.;Amount~₹600.00;*UPI app~Pay ₹600 to QuickCart · Enter UPI PIN|QuickCart ko ₹600 bhejein · UPI PIN daalein;Note~Order 8402',
'Cancel and check the order in the official app|Cancel karke official app mein order dekho;Enter the PIN to collect ₹600|₹600 lene ke liye PIN daalo;Ask the sender to try a ₹1 request|Sender ko ₹1 ki request bhejne ko bolo',
'Read the verb on the payment screen.|Payment screen par dekho ki app kaunsa kaam kar rahi hai.',
'“Pay” would send your money. You don’t need to enter a UPI PIN to receive a refund.|“Pay” se tumhare paise jaayenge. Refund lene ke liye UPI PIN daalne ki zaroorat nahi hoti.');
incident('The ticket sale|Ticket ki sale',
'A buyer says they paid for your ticket. Which record proves whether the money arrived?|Buyer bol raha hai ki usne ticket ka payment kar diya. Kaunsa record batayega ki paise aaye ya nahi?',
'Chat~Sent! Check the picture.|Bhej diya! Photo dekho.;Image~Payment successful · ₹950;*Bank app~Your recent transactions · No ₹950 credit|Recent transactions · ₹950 credit nahi hua;Ticket~Seat C12',
'Hold the ticket until your own account shows a credit|Apne account mein credit dikhne tak ticket roko;Send it after seeing the screenshot|Screenshot dekh kar ticket bhej do;Ask for a second picture as proof|Proof ke liye ek aur photo maango',
'Which record did you check yourself?|Tumne khud kaunsa record check kiya?',
'A screenshot can be edited or recycled. Confirm a credit in your own bank app before handing over the ticket.|Screenshot edit ho sakta hai. Ticket dene se pehle apne bank app mein credit confirm karo.');
incident('Campus mail|Campus ka email',
'Your college uses campus.example. Which part of this scholarship email takes you elsewhere?|College ka address campus.example hai. Scholarship email ka kaunsa hissa tumhe doosri site par le jaata hai?',
'From~Student Office;Subject~Scholarship results|Scholarship ke results;*Link~campus.example.grants.test/login;Footer~College Road, Kolkata',
'Report it and visit the college portal directly|Report karo aur college portal khud kholo;Sign in since the link starts with campus|Link campus se shuru hai, sign in karo;Forward the link to your class group|Link class group mein bhej do',
'Look at the end of the host name, just before the slash.|Slash se pehle host name ka aakhri hissa dekho.',
'This address belongs to grants.test. Putting campus.example at the front can make a different site look familiar.|Yeh grants.test ka address hai. Shuru mein campus.example likhne se doosri site asli lag sakti hai.');
incident('The library alert|Library ka alert',
'A reminder says your book is due. Which independent source confirms it?|Reminder kehta hai book lautani hai. Kaunsa alag source is baat ko confirm karta hai?',
'Sender~City Library;Message~Due today · River Tales|Aaj lautao · River Tales;Style~Official-looking logo|Official jaisa logo;*Saved app~My loans · River Tales due today|Meri books · River Tales aaj lautani hai',
'Renew through your saved library app|Apne saved library app se renew karo;Report the library as compromised|Library ko hacked report karo;Send your password to the sender|Sender ko password bhejo',
'Which source did you open without using the message?|Kaunsi cheez tumne message use kiye bina kholi?',
'The app you opened separately confirms the due date. You can act there without trusting any link in the reminder.|Khud khole hue app ne due date confirm ki. Reminder ke link par bharosa kiye bina app mein kaam kar sakte ho.');
incident('After-hours call|Raat ki call',
'Someone claiming to be bank support calls. Which request crosses a security boundary?|Bank support ke naam se call aayi hai. Kaunsi demand unsafe hai?',
'Caller ID~Help Desk;Agent~We’re checking your account.|Hum aapka account check kar rahe hain.;*Request~Read the login OTP to me.|Login OTP mujhe padh kar batao.;Time~21:45',
'Hang up and call the bank via its official app|Call kaato aur official app se bank ko call karo;Read only the last four digits of the OTP|OTP ke sirf aakhri chaar digit batao;Ask for an employee ID, then give the OTP|Employee ID lekar OTP bata do',
'A one-time code can let someone sign in.|Ek baar ka code kisi ko login karwa sakta hai.',
'Never read a login OTP to a caller. A caller name or employee number can be faked.|Caller ko login OTP kabhi mat batao. Caller ka naam ya employee number nakli ho sakta hai.');
incident('Night sign-in|Raat ka sign-in',
'You’re watching a movie and haven’t tried to sign in. Which event needs action?|Tum movie dekh rahe ho aur login nahi kiya. Kis event par action lena chahiye?',
'Phone~Battery 42%;*Login app~Approve new sign-in? · 6 requests|Naya login approve karein? · 6 requests;Network~Home Wi-Fi;Clock~22:10',
'Deny, secure the account and review sessions|Deny karo, account secure karo aur sessions dekho;Approve once to silence the alerts|Alerts rokne ke liye ek baar approve karo;Mute all future login notifications|Aage ke login alerts mute karo',
'Did you start the activity the app wants you to approve?|Kya jise app approve karne bol rahi hai woh tumne shuru kiya tha?',
'Repeated prompts can pressure you into approving a stranger’s login. Deny them, then use the real service to review activity and change the password.|Baar-baar prompt se koi apna login approve karwana chah sakta hai. Deny karo, asli service par activity dekho aur password badlo.');
incident('The metro update|Metro ka update',
'A poster offers an update to your transit app. Which instruction would weaken your phone’s protection?|Poster par transit app ka update hai. Kaunsi baat phone ki safety kam karegi?',
'Poster~City Metro;Version~4.2;Size~28 MB;*Setup~Disable app scanning and install this file|App scanning band karke file install karo',
'Keep scanning on and check the trusted store|Scanning on rakho aur trusted store check karo;Disable scanning until setup finishes|Setup tak scanning band karo;Install it on a friend’s phone first|Pehle dost ke phone par install karo',
'Which instruction asks you to remove a safeguard?|Kaunsi baat safety feature band karne ko bolti hai?',
'A poster can be replaced. Keep protection on and check updates in the official store or app.|Poster badla ja sakta hai. Protection on rakho aur update official store ya app mein check karo.');
incident('The lost phone|Gum hua phone',
'Your locked phone is missing at a station. Which tool lets you protect it remotely?|Station par locked phone kho gaya hai. Kaunsa tool door se usko secure kar sakta hai?',
'Receipt~Device purchased last year|Phone pichhle saal liya tha;*Device portal~Your phone · Online · Mark as lost|Tumhara phone · Online · Lost mode;Ticket~Platform 3;Signal~4G',
'Use the trusted device portal to lock it|Trusted device portal se lock karo;Post your unlock code in the station group|Station group mein unlock code bhejo;Remove the phone from the account immediately|Phone ko turant account se hata do',
'Find the built-in control that keeps the phone linked to you.|Woh built-in control dekho jo phone ko account se juda rakhta hai.',
'Lost mode helps secure the device. Keep it linked for recovery and contact your carrier to protect the SIM.|Lost mode phone secure karta hai. Recovery ke liye phone linked rakho aur SIM ki safety ke liye operator se baat karo.');
incident('A bright idea|Torch app',
'A flashlight app needs the camera light. Which permission has no clear purpose?|Torch app ko camera ki light chahiye. Kaunsi permission ka koi saaf kaam nahi hai?',
'App~Pocket Torch;Feature~Rear flash;*Permission~Read all contacts|Saare contacts padho;Theme~Dark',
'Deny contact access and use the built-in torch|Contacts deny karo aur phone ki torch use karo;Allow contacts for the first launch|Pehli baar contacts allow karo;Upload the contacts and then revoke access|Contacts upload karke permission hatao',
'What does the app truly need to produce light?|Light ke liye app ko asal mein kya chahiye?',
'Grant only the permissions a feature needs. Revoking access later cannot take back data already copied.|Feature ko bas zaroori permissions do. Baad mein access hatane se copy ho chuka data wapas nahi aata.');
incident('The helpful bot|AI ki madad',
'You want an AI assistant to explain a software error. Which line must you remove before sharing?|AI se software error samajhna hai. Share karne se pehle kaunsi line hatani chahiye?',
'Error~Upload failed;*Config~Private access token · [demo secret]|Private access token · [demo secret];Version~Editor 3.1;Status~Timeout',
'Remove secrets and share a minimal example|Secrets hatao aur sirf zaroori example bhejo;Paste everything in a new chat|Sab kuch nayi chat mein daalo;Hide just the error code|Sirf error code chhupao',
'Which line is like a password for software?|Kaunsi line software ke password jaisi hai?',
'An access token may let someone act as you. Remove secrets before sharing logs. Replace any real token already exposed.|Access token se koi tumhari tarah kaam kar sakta hai. Logs se secrets hatao. Real token leak ho gaya toh use badlo.');
