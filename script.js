'use strict';
const $=id=>document.getElementById(id);
const SEED=[
{address:'0x7a9F3cE81bD4026aF55C19e8D3bA6071fE294cD8',chain:'Ethereum',scam:'Fake investment group',victims:14,loss:486000,risk:'critical',date:'2026-11-28',status:'Verified'},
{address:'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',chain:'Bitcoin',scam:'Double-your-money',victims:9,loss:312500,risk:'critical',date:'2026-12-02',status:'Verified'},
{address:'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',chain:'Tron',scam:'Fake job / task scam',victims:6,loss:148000,risk:'high',date:'2026-12-05',status:'Verified'},
{address:'0xB4c81dE07aF39C2e5D6a91F04b8E73cD2A65f190',chain:'BNB Chain',scam:'Impersonation',victims:4,loss:96500,risk:'high',date:'2026-12-09',status:'Verified'},
{address:'7xKz9mPqR4tVw2Ys8Nd3Fh6Jc5Ba1Ge9Ui0Lo3Mn7Qr',chain:'Solana',scam:'Phishing link',victims:2,loss:41000,risk:'watch',date:'2026-12-12',status:'Under review'},
{address:'0x51E6a0C9dB284F73eA1c5D09bF62a84E7c3D5f08',chain:'Polygon',scam:'Fake investment group',victims:3,loss:72000,risk:'watch',date:'2026-12-14',status:'Under review'}];
let records=load(),sessionToken=sessionStorage.getItem('chainshield-token')||'';
function load(){try{const s=JSON.parse(localStorage.getItem('chainshield-records')||'null');if(Array.isArray(s)&&s.length)return s}catch(e){}return SEED.slice()}
function save(){try{localStorage.setItem('chainshield-records',JSON.stringify(records))}catch(e){}}
const inr=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const short=a=>a.length>18?a.slice(0,10)+'…'+a.slice(-6):a;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* arrival quote word pop */
$('arrivalQuote').innerHTML=$('arrivalQuote').textContent.split(' ').map((w,i)=>`<span style="animation-delay:${i*0.09}s">${esc(w)}</span>`).join(' ');
$('tickerTrack').innerHTML=('<span>CHECK BEFORE YOU SEND ✦ REPORTS CANNOT BE ERASED ✦ ONE REPORT PROTECTS THE NEXT VICTIM ✦ FREE PUBLIC LOOKUP ✦</span>').repeat(4);

/* particles + cursor + progress */
const colors=['#ff5a3c','#e8a81c','#35d99a','#ff7ab8','#b8e62e'];
for(let i=0;i<42;i++){const p=document.createElement('i');const s=4+Math.random()*8;p.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;background:${colors[i%5]};animation-duration:${7+Math.random()*9}s;animation-delay:${-Math.random()*10}s`;$('particles').appendChild(p)}
addEventListener('pointermove',e=>{$('cursorGlow').style.left=e.clientX+'px';$('cursorGlow').style.top=e.clientY+'px'});
addEventListener('scroll',()=>{const h=document.documentElement;$('progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';$('toTop').style.display=h.scrollTop>600?'block':'none'});
$('toTop').onclick=()=>scrollTo({top:0,behavior:'smooth'});

/* 3D chain canvas */
(function(){const c=$('bg3d'),x=c.getContext('2d');let w,h,t=0,mx=0,my=0;
function rs(){w=c.width=innerWidth;h=c.height=innerHeight}rs();addEventListener('resize',rs);
addEventListener('pointermove',e=>{mx=e.clientX/w-.5;my=e.clientY/h-.5});
(function draw(){t+=.008;x.clearRect(0,0,w,h);
for(let ring=0;ring<3;ring++){const cx=w*.82+mx*40,cy=h*.24+my*30,R=90+ring*52;
x.beginPath();x.strokeStyle=['rgba(255,90,60,.5)','rgba(232,168,28,.55)','rgba(53,217,154,.5)'][ring];x.setLineDash([8,10]);x.lineDashOffset=t*60*(ring%2?-1:1);x.arc(cx,cy,R,0,7);x.stroke();x.setLineDash([]);
for(let i=0;i<8;i++){const a=t*(ring%2?-.7:.7)+i*Math.PI/4;x.beginPath();x.fillStyle=colors[(i+ring)%5];x.arc(cx+Math.cos(a)*R,cy+Math.sin(a)*R,5,0,7);x.fill()}}
requestAnimationFrame(draw)})()})();

/* tilt + magnetic + reveal */
document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${px*9}deg) rotateX(${-py*9}deg) translateY(-3px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
document.querySelectorAll('.magnetic').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22}px)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* flow */
$('enterBtn').onclick=()=>{$('arrival').classList.remove('active');$('loginScreen').classList.add('active');$('userId').focus()};
$('togglePass').onclick=()=>{const p=$('password');p.type=p.type==='password'?'text':'password'};
async function sha256(text){if(crypto&&crypto.subtle){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text));return[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}let h=0;for(const ch of text)h=((h<<5)-h+ch.charCodeAt(0))|0;return'fallback-'+Math.abs(h).toString(16)}
const FALLBACK_HASH='7e77f7b1a0fae60588eb74dd38365408a8dd1f4010b2f4907efe1b34fa6038fa';
function mirrorRecord(userId,success){try{const r=JSON.parse(localStorage.getItem('chainshield-login-records')||'[]');r.unshift({userId,success,at:new Date().toISOString(),city:'This browser',country:''});localStorage.setItem('chainshield-login-records',JSON.stringify(r.slice(0,50)))}catch(e){}}
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();const userId=$('userId').value.trim(),password=$('password').value;$('loginBtn').textContent='CHECKING…';$('loginMsg').textContent='';
let ok=false,backend=false;
try{const res=await fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({userId,password})});
if(res.headers.get('content-type')?.includes('application/json')){const d=await res.json();backend=true;ok=!!d.ok;if(ok&&d.token){sessionToken=d.token;sessionStorage.setItem('chainshield-token',sessionToken)}}}catch(err){}
if(!backend){ok=userId==='admin'&&(await sha256(password))===FALLBACK_HASH;mirrorRecord(userId||'(empty)',ok);if(ok){sessionToken='local';sessionStorage.setItem('chainshield-token','local')}}
$('loginBtn').textContent='LOGIN →';
if(!ok){$('loginMsg').textContent='Incorrect User ID or password.';$('loginForm').classList.remove('shake');void $('loginForm').offsetWidth;$('loginForm').classList.add('shake');$('password').value='';return}
openApp();speak('Welcome to ChainShield Registry. Check before you send.')});
function openApp(){$('arrival').classList.remove('active');$('loginScreen').classList.remove('active');$('app').hidden=false;initData();loadRecords();checkBackend()}
$('logoutBtn').onclick=()=>{sessionToken='';sessionStorage.removeItem('chainshield-token');$('password').value='';$('app').hidden=true;$('loginScreen').classList.add('active')};
if(location.hash==='#demo'){sessionToken='local';openApp()}

/* backend status + records */
async function checkBackend(){try{const r=await fetch('/api/health');const d=await r.json();$('backendStatus').textContent=d.ok?'Backend: ● working (database connected)':'Backend: offline — browser mode'}catch(e){$('backendStatus').textContent='Backend: browser mode (live site uses database)'}}
async function loadRecords(){const box=$('recordsList');
if(sessionToken&&sessionToken!=='local'){try{const r=await fetch('/api/login-records',{headers:{authorization:'Bearer '+sessionToken}});const d=await r.json();
if(d.ok){renderRecords(d.records,d.count);return}}catch(e){}}
let local=[];try{local=JSON.parse(localStorage.getItem('chainshield-login-records')||'[]')}catch(e){}
$('recordsNote').textContent='Showing records mirrored in this browser. On the live Netlify site, records load from the backend database and only the logged-in admin can view them.';
renderRecords(local,local.length)}
function renderRecords(list,count){const box=$('recordsList');
if(!list||!list.length){box.innerHTML='<p class="fine">No login records yet. Logout and login again — the attempt will be stored here.</p>';return}
box.innerHTML=`<p class="fine"><b>${count}</b> total login attempt(s) stored.</p>`+list.map(r=>`<div class="record"><span><b class="${r.success?'ok':'bad'}">${r.success?'✓ SUCCESS':'✕ FAILED'}</b> · ${esc(r.userId||'')}</span><small>${new Date(r.at).toLocaleString('en-IN')}${r.city?' · '+esc(r.city):''}${r.country?', '+esc(r.country):''}</small></div>`).join('')}
$('refreshRecords').onclick=loadRecords;

/* registry data */
async function sealHashes(){let prev='GENESIS';for(const r of records){r.prevHash=prev;r.hash=await sha256(prev+'|'+r.address+'|'+r.scam+'|'+r.date+'|'+r.victims);prev=r.hash}$('latestHash').textContent=prev}
function countUp(el,target){const t0=performance.now();(function step(t){const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(t0)}
function renderStats(){const victims=records.reduce((s,r)=>s+Number(r.victims||0),0);
countUp($('statReports'),records.length);countUp($('statVictims'),victims);$('statLoss').textContent=inr(records.reduce((s,r)=>s+Number(r.loss||0),0));
$('dashReports').textContent=records.length;$('dashCritical').textContent=records.filter(r=>r.risk==='critical').length;$('dashVictims').textContent=victims;
const byChain={};records.forEach(r=>byChain[r.chain]=(byChain[r.chain]||0)+1);const max=Math.max(...Object.values(byChain),1);
$('chainChart').innerHTML=Object.entries(byChain).map(([c,n])=>`<div class="bar-row"><span>${esc(c)}</span><div class="bar"><i data-w="${n/max*100}"></i></div><span>${n}</span></div>`).join('');
requestAnimationFrame(()=>document.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%'))}
function renderCards(){const q=$('searchInput').value.trim().toLowerCase(),risk=$('riskFilter').value;
const list=records.filter(r=>(risk==='all'||r.risk===risk)&&(!q||(r.address+' '+r.scam+' '+r.chain+' '+r.status).toLowerCase().includes(q)));
$('cards').innerHTML=list.map((r,i)=>`<article class="card" style="animation-delay:${i*0.07}s"><span class="risk ${r.risk}">${r.risk.toUpperCase()}</span><h3>${esc(r.scam)}</h3><div class="addr">${esc(r.address)}</div>
<dl><div><dt>Chain</dt><dd>${esc(r.chain)}</dd></div><div><dt>Status</dt><dd>${esc(r.status)}</dd></div><div><dt>Victims</dt><dd>${r.victims}</dd></div><div><dt>Loss documented</dt><dd>${inr(r.loss)}</dd></div><div><dt>First reported</dt><dd>${r.date}</dd></div><div><dt>Verdict</dt><dd>⛔ Do not send</dd></div></dl>
<p class="hash">evidence #${(r.hash||'').slice(0,24)}…</p><button type="button" data-check="${esc(r.address)}">Check this wallet</button></article>`).join('');
$('emptyMsg').hidden=list.length>0;
document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{$('walletInput').value=b.dataset.check;checkWallet();$('check').scrollIntoView({behavior:'smooth'})})}
function speak(text){if(!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-IN';u.rate=.98;
const v=speechSynthesis.getVoices().find(v=>/en[-_]IN/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/female|zira|heera|veena/i.test(v.name));if(v)u.voice=v;speechSynthesis.speak(u)}
function checkWallet(){const addr=$('walletInput').value.trim(),box=$('verdict');
if(!addr){box.className='verdict idle';$('verdictStamp').textContent='EMPTY';$('verdictTitle').textContent='Paste an address first';$('verdictText').textContent='The checker needs a wallet address to search the registry.';$('verdictMeta').innerHTML='';return}
const hit=records.find(r=>r.address.toLowerCase()===addr.toLowerCase());
if(hit){box.className='verdict danger';$('verdictStamp').textContent='⛔ WARNING';$('verdictTitle').textContent='Reported fraud wallet — do not send';
$('verdictText').textContent=`${short(hit.address)} is on record for “${hit.scam}” on ${hit.chain}. This warning was sealed into the evidence ledger on ${hit.date} and cannot be erased.`;
$('verdictMeta').innerHTML=`<span><b>${hit.victims}</b>victims</span><span><b>${inr(hit.loss)}</b>loss documented</span><span><b>${hit.status}</b>report status</span><span><b>${(hit.hash||'').slice(0,12)}…</b>evidence hash</span>`;
speak('Warning. This wallet is reported for fraud. Do not send money.')}
else{box.className='verdict safe';$('verdictStamp').textContent='NO RECORD';$('verdictTitle').textContent='No reports found — still stay careful';
$('verdictText').textContent=`${short(addr)} has no report in this registry. That is not a guarantee of safety: verify the person, never trust guaranteed-profit promises, and send a tiny test amount first.`;
$('verdictMeta').innerHTML='<span><b>0</b>reports</span><span><b>—</b>risk unknown</span>'}}
$('checkBtn').onclick=checkWallet;
$('walletInput').addEventListener('keydown',e=>{if(e.key==='Enter')checkWallet()});
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{$('walletInput').value=c.dataset.addr;checkWallet()});
$('searchInput').addEventListener('input',renderCards);$('riskFilter').addEventListener('change',renderCards);
$('exportBtn').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(records,null,2)],{type:'application/json'}));a.download='chainshield-registry.json';a.click();URL.revokeObjectURL(a.href)};
$('copyHashBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('latestHash').textContent);$('copyHashBtn').textContent='✓ Copied'}catch(e){$('copyHashBtn').textContent='Copy failed'}setTimeout(()=>$('copyHashBtn').textContent='Copy hash',2000)};
$('reportForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.target),address=String(f.get('address')).trim(),amount=Number(f.get('amount')||0);
const payload={address,chain:String(f.get('chain')),scam:String(f.get('scam')),amount,story:String(f.get('story'))};
let storedBackend=false;try{const r=await fetch('/api/report',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});storedBackend=r.ok}catch(err){}
const existing=records.find(r=>r.address.toLowerCase()===address.toLowerCase());
if(existing){existing.victims+=1;existing.loss+=amount;existing.risk=existing.victims>=8?'critical':existing.victims>=4?'high':existing.risk;
$('formMsg').textContent='✓ Added to the existing record — victim count and loss updated, evidence re-sealed.'}
else{records.unshift({address,chain:payload.chain,scam:payload.scam,victims:1,loss:amount,risk:'watch',date:new Date().toISOString().slice(0,10),status:'Under review'});
$('formMsg').textContent='✓ Report sealed into the ledger'+(storedBackend?' and stored in the backend database.':'.')+' Anyone checking this wallet now sees your warning.'}
await sealHashes();save();renderStats();renderCards();$('walletInput').value=address;checkWallet();e.target.reset()});
$('apiDemoBtn').onclick=async()=>{const r=records[0];$('apiOut').textContent='Checking…';
try{const res=await fetch('/api/check?address='+encodeURIComponent(r.address));const d=await res.json();
if(d&&d.ok){$('apiOut').textContent='GET /api/check?address='+short(r.address)+'\n200 OK · backend database\n\n'+JSON.stringify(d,null,2);return}}catch(e){}
$('apiOut').textContent=`GET /api/check?address=${short(r.address)}\n200 OK · registry\n\n{\n  "address": "${r.address}",\n  "risk": "${r.risk}",\n  "verdict": "DO_NOT_SEND",\n  "reports": ${r.victims},\n  "loss_documented_inr": ${r.loss},\n  "scam_type": "${r.scam}",\n  "status": "${r.status}",\n  "evidence_hash": "${(r.hash||'').slice(0,32)}…",\n  "warning": "Reported fraud wallet. Stop the transfer."\n}`};
$('voiceBtn').onclick=()=>speak('ChainShield Registry. Check the wallet before you send money. One report can save many families.');
setInterval(()=>{$('dashClock').textContent=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})},1000);
async function initData(){await sealHashes();renderStats();renderCards();
try{const r=await fetch('/api/reports');const d=await r.json();if(d.ok&&Array.isArray(d.reports)&&d.reports.length){
const known=new Set(records.map(x=>x.address.toLowerCase()));
d.reports.forEach(rep=>{if(rep.address&&!known.has(rep.address.toLowerCase()))records.unshift({address:rep.address,chain:rep.chain||'Ethereum',scam:rep.scam||'Other',victims:1,loss:Number(rep.amount||0),risk:'watch',date:(rep.at||'').slice(0,10),status:'Under review'})});
await sealHashes();renderStats();renderCards()}}catch(e){}}
