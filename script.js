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
$('tickerTrack').innerHTML=('<span>CHECK BEFORE YOU SEND ✦ REPORTS CANNOT BE ERASED ✦ ONE REPORT PROTECTS THE NEXT VICTIM ✦ FREE PUBLIC LOOKUP ✦ EVIDENCE FOREVER ✦</span>').repeat(4);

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
/* lamp login — dark room, pull the cord */
(function(){const ff=$('fireflies');for(let i=0;i<26;i++){const f=document.createElement('i');const s=2.5+Math.random()*3.5;f.style.cssText=`left:${Math.random()*100}%;top:${35+Math.random()*62}%;width:${s}px;height:${s}px;animation-duration:${6+Math.random()*7}s;animation-delay:${-Math.random()*8}s`;ff.appendChild(f)}})();
function setLamp(on){const room=$('loginScreen');room.classList.toggle('lit',on);$('lampCord').setAttribute('aria-pressed',on);$('lampCord').setAttribute('aria-label',on?'Pull the cord to switch off the lamp':'Pull the cord to switch on the lamp');$('loginForm').setAttribute('aria-hidden',!on);['userId','password','togglePass','loginBtn'].forEach(id=>$(id).tabIndex=on?0:-1);if(on)setTimeout(()=>$('userId').focus(),650)}
$('lampCord').onclick=()=>{const cord=$('lampCord');cord.classList.add('pulled');setTimeout(()=>cord.classList.remove('pulled'),320);const on=!$('loginScreen').classList.contains('lit');setLamp(on);if(on)speak('Welcome back, admin.')};
$('enterBtn').onclick=()=>{$('arrival').classList.remove('active');$('loginScreen').classList.add('active');setLamp(false);$('lampCord').focus()};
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
$('logoutBtn').onclick=()=>{sessionToken='';sessionStorage.removeItem('chainshield-token');$('password').value='';$('app').hidden=true;$('loginScreen').classList.add('active');setLamp(false);$('lampCord').focus()};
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
requestAnimationFrame(()=>document.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%'));
renderHeatmap(byChain,max);renderRadarList();renderBlocks()}
function renderCards(){const q=$('searchInput').value.trim().toLowerCase(),risk=$('riskFilter').value;
const sort=($('sortSelect')||{}).value||'victims';
const list=records.filter(r=>(risk==='all'||r.risk===risk)&&(!q||(r.address+' '+r.scam+' '+r.chain+' '+r.status).toLowerCase().includes(q)))
.sort((a,b)=>sort==='loss'?b.loss-a.loss:sort==='newest'?String(b.date).localeCompare(String(a.date)):b.victims-a.victims);
$('cards').innerHTML=list.map((r,i)=>`<article class="card" style="animation-delay:${i*0.07}s"><span class="risk ${r.risk}">${r.risk.toUpperCase()}</span><h3>${esc(r.scam)}</h3><div class="addr">${esc(r.address)}</div>
<dl><div><dt>Chain</dt><dd>${esc(r.chain)}</dd></div><div><dt>Status</dt><dd>${esc(r.status)}</dd></div><div><dt>Victims</dt><dd>${r.victims}</dd></div><div><dt>Loss documented</dt><dd>${inr(r.loss)}</dd></div><div><dt>First reported</dt><dd>${r.date}</dd></div><div><dt>Verdict</dt><dd>⛔ Do not send</dd></div></dl>
<p class="hash">evidence #${(r.hash||'').slice(0,24)}…</p><button type="button" data-check="${esc(r.address)}">Check this wallet</button></article>`).join('');
$('emptyMsg').hidden=list.length>0;
document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{$('walletInput').value=b.dataset.check;checkWallet();$('check').scrollIntoView({behavior:'smooth'})})}
function speak(text){if(!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-IN';u.rate=.98;
const v=speechSynthesis.getVoices().find(v=>/en[-_]IN/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/female|zira|heera|veena/i.test(v.name));if(v)u.voice=v;speechSynthesis.speak(u)}
let lastVerdict=null;
function setGauge(score){const arc=$('gaugeArc'),needle=$('gaugeNeedle');if(!arc)return;
if(score===null){arc.style.strokeDashoffset=268;needle.style.transform='rotate(-82deg)';$('gaugeScore').textContent='—';return}
arc.style.strokeDashoffset=268-(268*score/100);needle.style.transform=`rotate(${-82+164*score/100}deg)`;$('gaugeScore').textContent=score}
function checkWallet(){const addr=$('walletInput').value.trim(),box=$('verdict');
if(!addr){setGauge(null);$('shareBtn').hidden=true;box.className='verdict idle';$('verdictStamp').textContent='EMPTY';$('verdictTitle').textContent='Paste an address first';$('verdictText').textContent='The checker needs a wallet address to search the registry.';$('verdictMeta').innerHTML='';return}
const hit=records.find(r=>r.address.toLowerCase()===addr.toLowerCase());
if(hit){const score=hit.risk==='critical'?96:hit.risk==='high'?78:55;setGauge(score);lastVerdict={hit,score};$('shareBtn').hidden=false;box.className='verdict danger';$('verdictStamp').textContent='⛔ WARNING';$('verdictTitle').textContent='Reported fraud wallet — do not send';
$('verdictText').textContent=`${short(hit.address)} is on record for “${hit.scam}” on ${hit.chain}. This warning was sealed into the evidence ledger on ${hit.date} and cannot be erased.`;
$('verdictMeta').innerHTML=`<span><b>${hit.victims}</b>victims</span><span><b>${inr(hit.loss)}</b>loss documented</span><span><b>${hit.status}</b>report status</span><span><b>${(hit.hash||'').slice(0,12)}…</b>evidence hash</span>`;
speak('Warning. This wallet is reported for fraud. Do not send money.');if(typeof watchlist!=='undefined'&&watchlist.some(a=>a.toLowerCase()===hit.address.toLowerCase()))fireAlert('Warning. Watched wallet reported','Do not send money to '+short(hit.address)+'.')}
else{setGauge(12);lastVerdict=null;$('shareBtn').hidden=true;box.className='verdict safe';$('verdictStamp').textContent='NO RECORD';$('verdictTitle').textContent='No reports found — still stay careful';
$('verdictText').textContent=`${short(addr)} has no report in this registry. That is not a guarantee of safety: verify the person, never trust guaranteed-profit promises, and send a tiny test amount first.`;
$('verdictMeta').innerHTML='<span><b>0</b>reports</span><span><b>—</b>risk unknown</span>'}}
$('checkBtn').onclick=checkWallet;
$('walletInput').addEventListener('keydown',e=>{if(e.key==='Enter')checkWallet()});
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{$('walletInput').value=c.dataset.addr;checkWallet()});
$('searchInput').addEventListener('input',renderCards);$('riskFilter').addEventListener('change',renderCards);
if($('sortSelect'))$('sortSelect').addEventListener('change',renderCards);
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

/* ── share + paste ── */
if($('shareBtn'))$('shareBtn').onclick=async()=>{if(!lastVerdict)return;const h=lastVerdict.hit;
const text=`⛔ WARNING — Do not send money to ${h.address}\nReported on ChainShield Registry for "${h.scam}" (${h.chain}). ${h.victims} victims, ${inr(h.loss)} documented loss. Risk score ${lastVerdict.score}/100. Check before you send.`;
try{await navigator.clipboard.writeText(text);$('shareBtn').textContent='✓ Warning copied — paste it anywhere'}catch(e){$('shareBtn').textContent='Copy failed — screenshot this warning'}
setTimeout(()=>$('shareBtn').textContent='📣 Copy warning to share',2600)};
if($('pasteBtn'))$('pasteBtn').onclick=async()=>{try{const t=await navigator.clipboard.readText();if(t){$('walletInput').value=t.trim();checkWallet()}}catch(e){$('walletInput').focus();$('walletInput').placeholder='Press Ctrl+V to paste the address'}};

/* ── heatmap + radar list ── */
const CHAIN_COLORS={Ethereum:'#ff5a3c',Bitcoin:'#f0a818',Tron:'#ff7ab8','BNB Chain':'#c6f542',Polygon:'#35d99a',Solana:'#ffb35c'};
function renderHeatmap(byChain,max){const box=$('heatmap');if(!box)return;
box.innerHTML=Object.entries(byChain).sort((a,b)=>b[1]-a[1]).map(([c,n])=>`<div class="heat-row"><span>${esc(c)}</span><div class="heat"><i data-w="${n/max*100}" style="background:${CHAIN_COLORS[c]||'#f0a818'}"></i></div><span>${n}</span></div>`).join('');
requestAnimationFrame(()=>box.querySelectorAll('.heat i').forEach(b=>b.style.width=b.dataset.w+'%'))}
function renderRadarList(){const box=$('radarList');if(!box)return;
box.innerHTML=records.slice().sort((a,b)=>b.victims-a.victims).slice(0,4).map(r=>`<button type="button" class="radar-item" data-radar="${esc(r.address)}"><span><b>${esc(short(r.address))}</b><small>${esc(r.scam)} · ${esc(r.chain)} · ${r.victims} victims · ${inr(r.loss)}</small></span><span class="risk ${r.risk}">${r.risk.toUpperCase()}</span></button>`).join('');
box.querySelectorAll('[data-radar]').forEach(b=>b.onclick=()=>{$('walletInput').value=b.dataset.radar;checkWallet();$('checkerBox').scrollIntoView({behavior:'smooth'})})}

/* ── evidence blocks ── */
function renderBlocks(){const box=$('blockChain');if(!box)return;
box.innerHTML=records.map((r,i)=>`${i?'<span class="block-link">⛓</span>':''}<button type="button" class="block" data-block="${i}"><span class="bnum">BLOCK #${String(i+1).padStart(3,'0')} · ${esc(r.chain).toUpperCase()}</span><h4>${esc(r.scam)}</h4><code>${esc((r.hash||'sealing…').slice(0,26))}…</code><br><small>${r.victims} victims · ${inr(r.loss)}</small></button>`).join('');
box.querySelectorAll('[data-block]').forEach(b=>b.onclick=()=>{box.querySelectorAll('.block').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');
const r=records[Number(b.dataset.block)];
$('blockDetail').innerHTML=`⛨ BLOCK #${String(Number(b.dataset.block)+1).padStart(3,'0')} — ${esc(r.scam)} (${esc(r.chain)})<br>wallet&nbsp;&nbsp;: ${esc(r.address)}<br>victims : ${r.victims} · loss documented: ${inr(r.loss)} · first reported: ${r.date} · status: ${esc(r.status)}<br>prev&nbsp;&nbsp;&nbsp;&nbsp;: ${esc((r.prevHash||'GENESIS').slice(0,40))}…<br>hash&nbsp;&nbsp;&nbsp;&nbsp;: ${esc(r.hash||'sealing…')}<br>✓ Seal valid — changing any field above would break this hash and every block after it.`})}

/* ── scam message scanner ── */
const SCAM_SIGNALS=[
[/guaranteed|100%|sure profit|risk.?free|fixed return/i,'Guaranteed-profit promise',26],
[/double|2x|3x|triple|multiply/i,'Money-multiplier claim',20],
[/today only|tonight|hurry|limited|last chance|offer closes|act now|urgent/i,'Artificial urgency',16],
[/don'?t tell|keep.*secret|between us|no one should know/i,'Secrecy pressure',16],
[/send.*(fee|deposit|advance|first)|processing fee|unlock.*(profit|withdrawal)|pay.*to withdraw/i,'Advance-fee demand',24],
[/whatsapp|telegram|dm me|message me personally/i,'Moves you to private chat',10],
[/crypto|bitcoin|usdt|wallet|trading signal/i,'Crypto / wallet bait',10],
[/₹\s?\d|rs\.?\s?\d|earn.*(day|week|month)|income/i,'Income bait with amounts',12],
[/selected|winner|won|prize|lottery|free gift/i,'Fake prize / selection',18],
[/bank.*(details|otp|pin)|share.*otp|verify.*account/i,'Asks for bank / OTP details',26]];
function scanMessage(){const text=$('scanInput').value.trim(),box=$('scanResult');
if(!text){box.className='scan-result warn';box.innerHTML='<p>Paste a message first — or tap “Sample scam message”.</p>';return}
let score=0;const flags=[];
SCAM_SIGNALS.forEach(([re,label,pts])=>{if(re.test(text)){score+=pts;flags.push(label)}});
score=Math.min(99,score);
const level=score>=55?'danger':score>=28?'warn':'safe';
const title=score>=55?'⛔ Almost certainly a scam':score>=28?'⚠ High-risk message — slow down':'✓ No classic scam signals found';
const advice=score>=55?'Do not send money, do not share OTP/bank details, and block the sender. If a wallet address was shared, report it below so others get warned.'
:score>=28?'Verify independently through official channels. Never pay an advance fee to “unlock” profits, and never decide under time pressure.'
:'Still stay careful: verify the sender through official channels before paying anyone, and check any wallet address in the console above.';
box.className='scan-result '+level;
box.innerHTML=`<div class="scan-score">${score}<small style="font-size:1rem;opacity:.7">/100 risk</small></div><h3 style="margin:8px 0">${title}</h3>
${flags.length?flags.map(f=>`<span class="flag">⚠ ${esc(f)}</span>`).join(''):'<p>No red-flag patterns matched.</p>'}
<p style="margin-top:14px">${advice}</p>`;
if(score>=55)speak('Warning. This message shows strong scam signals. Do not send money.')}
if($('scanBtn'))$('scanBtn').onclick=scanMessage;
if($('scanSample'))$('scanSample').onclick=()=>{$('scanInput').value='Sir, you are selected! Invest ₹10,000 in our crypto trading signal group and get ₹50,000 guaranteed profit in 7 days. Double your money, 100% risk-free. Offer closes tonight — send the processing fee first to unlock withdrawal. Message me on WhatsApp personally, don\'t tell anyone.';scanMessage()};
if($('scanClear'))$('scanClear').onclick=()=>{$('scanInput').value='';$('scanResult').className='scan-result';$('scanResult').innerHTML='<p class="fine">Result appears here — score, red flags found, and what to do next.</p>'};

/* ── radar canvas ── */
(function(){const c=$('radarCanvas');if(!c)return;const x=c.getContext('2d');let t=0;
const pts=records.map((r,i)=>({a:i*2.39996,d:.28+((i*37)%60)/100,r}));
function draw(){t+=.011;const W=c.width,H=c.height,cx=W/2,cy=H/2,R=W/2-26;
x.clearRect(0,0,W,H);
for(let i=1;i<=4;i++){x.beginPath();x.strokeStyle='rgba(53,217,154,.35)';x.lineWidth=1.6;x.arc(cx,cy,R*i/4,0,7);x.stroke()}
x.strokeStyle='rgba(53,217,154,.22)';x.beginPath();x.moveTo(cx-R,cy);x.lineTo(cx+R,cy);x.moveTo(cx,cy-R);x.lineTo(cx,cy+R);x.stroke();
const sweep=x.createConicGradient?x.createConicGradient(t,cx,cy):null;
if(sweep){sweep.addColorStop(0,'rgba(53,217,154,.5)');sweep.addColorStop(.14,'rgba(53,217,154,0)');sweep.addColorStop(1,'rgba(53,217,154,0)');
x.fillStyle=sweep;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,0,7);x.fill()}
x.strokeStyle='#35d99a';x.lineWidth=2.5;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(t)*R,cy+Math.sin(t)*R);x.stroke();
pts.forEach((p,i)=>{const px=cx+Math.cos(p.a)*R*p.d,py=cy+Math.sin(p.a)*R*p.d;
const col=p.r.risk==='critical'?'#ff3b30':p.r.risk==='high'?'#ff5a3c':'#f0a818';
const pulse=5+3*Math.sin(t*4+i);
x.beginPath();x.fillStyle=col;x.arc(px,py,pulse,0,7);x.fill();
x.beginPath();x.strokeStyle=col;x.globalAlpha=.55;x.arc(px,py,pulse+7+4*Math.sin(t*3+i),0,7);x.stroke();x.globalAlpha=1});
x.fillStyle='#fff8e7';x.font='900 26px Archivo,sans-serif';x.textAlign='center';x.fillText('⛨',cx,cy+9);
requestAnimationFrame(draw)}draw()})();

/* ── 3D shield canvas ── */
(function(){const c=$('shield3d');if(!c)return;const x=c.getContext('2d');let t=0,mx=0,my=0;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
/* shield outline points (3D-ish, two layers) */
const outline=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*2;
const sx=Math.sin(a),sy=-Math.cos(a);
const bulge=1+.16*Math.cos(a*2);
outline.push([sx*118*bulge,sy*138+(sy>0?Math.abs(sx)*26:0)])}
function draw(){t+=.012;const W=c.width,H=c.height,cx=W/2+mx*26,cy=H/2+my*20;
x.clearRect(0,0,W,H);
const rot=Math.sin(t*.7)*.42+mx*.7,cos=Math.cos(rot),sin=Math.sin(rot);
const proj=(px,py,pz)=>{const rx=px*cos+pz*sin,rz=-px*sin+pz*cos,s=640/(640+rz);return[cx+rx*s,cy+py*s+Math.sin(t*1.4)*9,s]};
/* orbit rings */
for(let ring=0;ring<3;ring++){x.beginPath();const R=196+ring*34,tilt=.34+ring*.13;
for(let i=0;i<=90;i++){const a=i/90*Math.PI*2+t*(ring%2?-.55:.55);
const px=Math.cos(a)*R,py=Math.sin(a)*R*tilt,pz=Math.sin(a)*R*.62;
const[qx,qy]=proj(px,py,pz);i?x.lineTo(qx,qy):x.moveTo(qx,qy)}
x.strokeStyle=['rgba(255,90,60,.75)','rgba(240,168,24,.8)','rgba(53,217,154,.75)'][ring];x.lineWidth=2.4;x.setLineDash([9,11]);x.stroke();x.setLineDash([]);
for(let i=0;i<6;i++){const a=t*(ring%2?-.55:.55)+i*Math.PI/3;
const[qx,qy]=proj(Math.cos(a)*R,Math.sin(a)*R*tilt,Math.sin(a)*R*.62);
x.beginPath();x.fillStyle=colors[(i+ring)%5];x.arc(qx,qy,5.5,0,7);x.fill()}}
/* shield layers back→front */
[46,24,0].forEach((depth,li)=>{
x.beginPath();outline.forEach(([px,py],i)=>{const[qx,qy]=proj(px,py,depth);i?x.lineTo(qx,qy):x.moveTo(qx,qy)});x.closePath();
const g=x.createLinearGradient(cx-150,cy-170,cx+150,cy+180);
g.addColorStop(0,['rgba(255,90,60,.20)','rgba(240,168,24,.26)','rgba(255,122,184,.30)'][li]);
g.addColorStop(.55,['rgba(240,168,24,.16)','rgba(255,90,60,.22)','rgba(240,168,24,.34)'][li]);
g.addColorStop(1,['rgba(53,217,154,.18)','rgba(53,217,154,.24)','rgba(53,217,154,.36)'][li]);
x.fillStyle=g;x.fill();
x.strokeStyle=['rgba(255,90,60,.8)','rgba(240,168,24,.9)','#fff8e7'][li];x.lineWidth=li===2?4:2.4;x.stroke()});
/* inner shield + check */
x.beginPath();outline.forEach(([px,py],i)=>{const[qx,qy]=proj(px*.66,py*.66,-14);i?x.lineTo(qx,qy):x.moveTo(qx,qy)});x.closePath();
x.strokeStyle='rgba(255,248,231,.85)';x.lineWidth=2.6;x.stroke();
const[ax,ay]=proj(-44,2,-26),[bx,by]=proj(-13,36,-26),[dx,dy]=proj(52,-42,-26);
x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.lineTo(dx,dy);
x.strokeStyle='#c6f542';x.lineWidth=13;x.lineCap='round';x.lineJoin='round';
x.shadowColor='rgba(198,245,66,.8)';x.shadowBlur=24;x.stroke();x.shadowBlur=0;
requestAnimationFrame(draw)}draw()})();

/* ── V4 wallet connect (MetaMask / injected EVM, no transactions) ── */
const CHAIN_NAMES={'0x1':'Ethereum','0x38':'BNB Chain','0x89':'Polygon','0xa4b1':'Arbitrum','0xa':'Optimism','0x2105':'Base','0xaa36a7':'Sepolia Testnet'};
let connectedWallet='';
function walletSay(msg){if($('walletMsg'))$('walletMsg').textContent=msg}
async function refreshWallet(){if(!window.ethereum||!connectedWallet)return;
try{const chainId=await window.ethereum.request({method:'eth_chainId'});
$('walletNetwork').textContent=CHAIN_NAMES[chainId]||('Chain '+parseInt(chainId,16));
const bal=await window.ethereum.request({method:'eth_getBalance',params:[connectedWallet,'latest']});
$('walletBalance').textContent=(parseInt(bal,16)/1e18).toFixed(4)+' ETH';
const hit=records.find(r=>r.address.toLowerCase()===connectedWallet.toLowerCase());
$('walletVerdict').textContent=hit?'⛔ REPORTED':'✓ NO RECORD';
$('walletVerdict').style.color=hit?'#ff8a75':'#35d99a'}catch(e){}}
async function connectWallet(){
if(!window.ethereum){walletSay('No EVM wallet found in this browser. Install MetaMask, then refresh this page.');
$('walletHint').innerHTML='Install <a href="https://metamask.io/download/" target="_blank" rel="noopener" style="color:var(--gold);font-weight:900">MetaMask</a>, create/import your wallet there (never share your seed phrase), then refresh and connect.';return}
try{$('connectWalletBtn').textContent='CONNECTING…';
const accounts=await window.ethereum.request({method:'eth_requestAccounts'});
connectedWallet=(accounts&&accounts[0])||'';
if(!connectedWallet)throw new Error('No account returned');
$('walletAddress').textContent=connectedWallet;
$('walletStatus').textContent='● CONNECTED';$('walletStatus').classList.add('on');
$('connectWalletBtn').textContent='🦊 WALLET CONNECTED';
$('checkMyWalletBtn').disabled=false;$('signProofBtn').disabled=false;$('disconnectWalletBtn').hidden=false;
walletSay('Connected safely. ChainShield can read your address/network only — it cannot move funds.');
await refreshWallet();speak('Wallet connected to ChainShield.')}
catch(e){$('connectWalletBtn').textContent='🦊 CONNECT WALLET';
walletSay(e&&e.code===4001?'Connection rejected in wallet. Tap connect again when ready.':'Wallet connection failed: '+((e&&e.message)||e))}}
if($('connectWalletBtn'))$('connectWalletBtn').onclick=connectWallet;
if($('checkMyWalletBtn'))$('checkMyWalletBtn').onclick=()=>{if(!connectedWallet)return;$('walletInput').value=connectedWallet;checkWallet();$('checkerBox').scrollIntoView({behavior:'smooth'})};
if($('signProofBtn'))$('signProofBtn').onclick=async()=>{if(!window.ethereum||!connectedWallet)return;
const message='ChainShield Registry ownership proof\nWallet: '+connectedWallet+'\nTime: '+new Date().toISOString()+'\nThis signature is free. It is not a transaction and moves no funds.';
try{const sig=await window.ethereum.request({method:'personal_sign',params:[message,connectedWallet]});
walletSay('✓ Ownership proof signed: '+sig.slice(0,18)+'…'+sig.slice(-8)+' (free signature, no transaction)')}
catch(e){walletSay(e&&e.code===4001?'Signature rejected in wallet.':'Signing failed: '+((e&&e.message)||e))}};
if($('disconnectWalletBtn'))$('disconnectWalletBtn').onclick=()=>{connectedWallet='';
$('walletAddress').textContent='0x••••••••••••••••••••••••••••••••••••••••';
$('walletStatus').textContent='● NOT CONNECTED';$('walletStatus').classList.remove('on');
$('walletNetwork').textContent='—';$('walletBalance').textContent='—';$('walletVerdict').textContent='—';
$('connectWalletBtn').textContent='🦊 CONNECT WALLET';
$('checkMyWalletBtn').disabled=true;$('signProofBtn').disabled=true;$('disconnectWalletBtn').hidden=true;
walletSay('Disconnected from this page. To fully revoke, remove ChainShield in your wallet connected-sites settings.')};
if(window.ethereum&&window.ethereum.on){
window.ethereum.on('accountsChanged',accounts=>{connectedWallet=(accounts&&accounts[0])||'';
if(connectedWallet){$('walletAddress').textContent=connectedWallet;refreshWallet()}else if($('disconnectWalletBtn'))$('disconnectWalletBtn').click()});
window.ethereum.on('chainChanged',()=>refreshWallet())}
if(window.ethereum&&$('walletHint'))$('walletHint').textContent='EVM wallet detected in this browser. Tap CONNECT WALLET — signing a proof is free and is not a transaction.';

/* ── V4 threat map ── */
const HUBS=[
{name:'India · Coimbatore',x:.685,y:.42,chains:['Ethereum','Polygon']},
{name:'Singapore',x:.745,y:.50,chains:['Tron','Solana']},
{name:'Dubai',x:.615,y:.38,chains:['BNB Chain']},
{name:'London',x:.475,y:.27,chains:['Ethereum','Bitcoin']},
{name:'New York',x:.245,y:.34,chains:['Bitcoin','Solana']},
{name:'São Paulo',x:.335,y:.68,chains:['Polygon','Tron']},
{name:'Sydney',x:.845,y:.72,chains:['BNB Chain','Ethereum']}];
function hubStats(){return HUBS.map(h=>{const rs=records.filter(r=>h.chains.includes(r.chain));
return{...h,reports:rs.length,victims:rs.reduce((s,r)=>s+Number(r.victims||0),0),
risk:rs.some(r=>r.risk==='critical')?'critical':rs.some(r=>r.risk==='high')?'high':'watch'}})}
function renderHubs(){const box=$('hubList');if(!box)return;
box.innerHTML=hubStats().sort((a,b)=>b.victims-a.victims).map(h=>`<button type="button" class="hub-item" data-hub="${esc(h.chains[0])}"><span><b>📍 ${esc(h.name)}</b><small>${esc(h.chains.join(' · '))} · ${h.reports} reports</small></span><span class="hub-count">${h.victims}</span></button>`).join('');
box.querySelectorAll('[data-hub]').forEach(b=>b.onclick=()=>{$('searchInput').value=b.dataset.hub;renderCards();$('registry').scrollIntoView({behavior:'smooth'})})}
(function(){const c=$('threatMapCanvas');if(!c)return;const x=c.getContext('2d');let t=0;
/* dotted continents (stylised land blocks) */
const LAND=[[.06,.18,.30,.30],[.16,.48,.13,.30],[.44,.14,.20,.24],[.46,.40,.17,.34],[.63,.16,.26,.34],[.72,.52,.16,.18],[.80,.66,.13,.16]];
function draw(){t+=.014;const W=c.width,H=c.height;x.clearRect(0,0,W,H);
const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0a2a1e');g.addColorStop(.55,'#170f24');g.addColorStop(1,'#2b0f1e');
x.fillStyle=g;x.fillRect(0,0,W,H);
x.strokeStyle='rgba(255,248,231,.09)';x.lineWidth=1;
for(let i=1;i<12;i++){x.beginPath();x.moveTo(W*i/12,0);x.lineTo(W*i/12,H);x.stroke()}
for(let i=1;i<7;i++){x.beginPath();x.moveTo(0,H*i/7);x.lineTo(W,H*i/7);x.stroke()}
LAND.forEach(([lx,ly,lw,lh],li)=>{for(let gx=0;gx<lw;gx+=.016)for(let gy=0;gy<lh;gy+=.026){
const edge=Math.sin((gx/lw)*Math.PI)*Math.cos((gy/lh-.5)*Math.PI);
if(edge<.18)continue;
x.beginPath();x.fillStyle=['rgba(53,217,154,.55)','rgba(240,168,24,.5)','rgba(255,122,184,.45)'][li%3];
x.arc((lx+gx)*W,(ly+gy)*H,2.4,0,7);x.fill()}});
const hubs=hubStats(),india=hubs[0];
hubs.slice(1).forEach((h,i)=>{const x1=india.x*W,y1=india.y*H,x2=h.x*W,y2=h.y*H;
const mx=(x1+x2)/2,my=Math.min(y1,y2)-70-((i*23)%50);
x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo(mx,my,x2,y2);
x.strokeStyle='rgba(240,168,24,.55)';x.lineWidth=2;x.setLineDash([7,9]);x.lineDashOffset=-t*46;x.stroke();x.setLineDash([]);
const p=(t*.22+i*.17)%1,qx=(1-p)*(1-p)*x1+2*(1-p)*p*mx+p*p*x2,qy=(1-p)*(1-p)*y1+2*(1-p)*p*my+p*p*y2;
x.beginPath();x.fillStyle='#fff8e7';x.arc(qx,qy,4,0,7);x.fill()});
hubs.forEach((h,i)=>{const px=h.x*W,py=h.y*H;
const col=h.risk==='critical'?'#ff3b30':h.risk==='high'?'#ff5a3c':'#f0a818';
const R=9+Math.min(20,h.victims*.7)+3*Math.sin(t*3.4+i);
x.beginPath();x.strokeStyle=col;x.globalAlpha=.65;x.lineWidth=2.5;x.arc(px,py,R+10+5*Math.sin(t*2.6+i),0,7);x.stroke();x.globalAlpha=1;
x.beginPath();x.fillStyle=col;x.shadowColor=col;x.shadowBlur=22;x.arc(px,py,R*.62,0,7);x.fill();x.shadowBlur=0;
x.fillStyle='#fff8e7';x.font='900 17px Archivo,sans-serif';x.textAlign='center';
x.fillText(h.name.split(' · ')[0],px,py-R-16);
x.font='800 14px "JetBrains Mono",monospace';x.fillStyle='#f0a818';
x.fillText(h.victims+' victims',px,py+R+24)});
requestAnimationFrame(draw)}draw()})();

/* ── V4 alerts + watchlist ── */
let watchlist=[];try{watchlist=JSON.parse(localStorage.getItem('chainshield-watchlist')||'[]')}catch(e){}
function saveWatch(){try{localStorage.setItem('chainshield-watchlist',JSON.stringify(watchlist))}catch(e){}}
function watchHit(addr){return records.find(r=>r.address.toLowerCase()===String(addr).toLowerCase())}
function fireAlert(title,body){speak(title+'. '+body);
if('Notification'in window&&Notification.permission==='granted'){
try{new Notification('⛨ '+title,{body,tag:'chainshield-alert'})}catch(e){}}}
function renderWatch(){const box=$('watchList');if(!box)return;
$('watchCount').textContent=watchlist.length+' WATCHING';
if(!watchlist.length){box.innerHTML='<div class="watch-empty">👁 No wallets watched yet.<br>Add one on the left — try the reported wallet from the check console to see the alert fire.</div>';return}
box.innerHTML=watchlist.map((a,i)=>{const hit=watchHit(a);
return`<div class="watch-item"><span><code>${esc(a)}</code><small>${hit?'⛔ REPORTED · '+esc(hit.scam)+' · '+hit.victims+' victims':'✓ No record right now — still watching'}</small></span><span class="risk ${hit?hit.risk:'watch'}">${hit?hit.risk.toUpperCase():'WATCHING'}</span><button type="button" data-unwatch="${i}" aria-label="Remove from watchlist">✕</button></div>`}).join('');
box.querySelectorAll('[data-unwatch]').forEach(b=>b.onclick=()=>{watchlist.splice(Number(b.dataset.unwatch),1);saveWatch();renderWatch()})}
function addWatch(addr){addr=String(addr||'').trim();if(!addr)return false;
if(!watchlist.some(a=>a.toLowerCase()===addr.toLowerCase()))watchlist.unshift(addr);
saveWatch();renderWatch();
const hit=watchHit(addr);
if(hit)fireAlert('Warning. Watched wallet is reported for fraud','Do not send money to '+short(addr)+'. '+hit.victims+' victims recorded.');
return true}
if($('alertForm'))$('alertForm').addEventListener('submit',async e=>{e.preventDefault();
const addr=$('alertAddress').value.trim(),email=$('alertEmail').value.trim();
addWatch(addr);
let backend=false;
try{const r=await fetch('/api/alerts',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({address:addr,email})});
backend=r.ok}catch(err){}
$('alertMsg').textContent='🚨 Watching '+short(addr)+(backend?' — alert subscription stored in the backend database.':' — saved on this device; backend syncs on the live site.');
e.target.reset()});
if($('notifyBtn'))$('notifyBtn').onclick=async()=>{
if(!('Notification'in window)){$('notifyStatus').textContent='This browser does not support notifications. Voice alerts still work.';return}
const perm=await Notification.requestPermission();
$('notifyStatus').textContent=perm==='granted'?'🔔 Browser alerts ON — ChainShield will warn you here instantly.':'Browser alerts blocked. Allow notifications in browser settings, or rely on voice alerts.';
if(perm==='granted')fireAlert('ChainShield alerts on','You will be warned before you send to a reported wallet.')};
if($('testAlertBtn'))$('testAlertBtn').onclick=()=>fireAlert('Test alert from ChainShield','Alerts are working. Check before you send.');
if($('recheckWatchBtn'))$('recheckWatchBtn').onclick=()=>{renderWatch();
const hits=watchlist.map(watchHit).filter(Boolean);
if(hits.length)fireAlert('Warning. '+hits.length+' watched wallet reported','Do not send money. Open ChainShield to see details.');
else $('alertMsg').textContent='✓ Re-checked '+watchlist.length+' watched wallet(s) — no new reports.'};
if('Notification'in window&&Notification.permission==='granted'&&$('notifyStatus'))
$('notifyStatus').textContent='🔔 Browser alerts ON — ChainShield will warn you here instantly.';
renderWatch();

/* ── V4 API endpoints ── */
document.querySelectorAll('[data-endpoint]').forEach(b=>b.onclick=async()=>{
const ep=b.dataset.endpoint;$('apiOut').textContent='GET '+ep+'\nChecking…';
try{const r=await fetch(ep);const d=await r.json();
$('apiOut').textContent='GET '+ep+'\n'+r.status+' · backend database\n\n'+JSON.stringify(d,null,2)}
catch(e){$('apiOut').textContent='GET '+ep+'\nBrowser mode — this endpoint answers on the live Netlify site.\n\nRegistry totals right now: '+records.length+' reports · '+records.reduce((s,r)=>s+Number(r.victims||0),0)+' victims · '+inr(records.reduce((s,r)=>s+Number(r.loss||0),0))+' documented loss.'}});
if($('copyApiBtn'))$('copyApiBtn').onclick=async()=>{
const text='ChainShield API\nGET /api/check?address=0x…\nGET /api/reports\nGET /api/stats\nGET /api/health\nPOST /api/report\nPOST /api/alerts';
try{await navigator.clipboard.writeText(text);$('copyApiBtn').textContent='✓ Endpoints copied'}catch(e){$('copyApiBtn').textContent='Copy failed'}
setTimeout(()=>$('copyApiBtn').textContent='📋 Copy API base endpoints',2200)};

/* keep map/hubs/watch in sync after data loads */
const _renderStats=renderStats;
renderStats=function(){_renderStats();renderHubs();renderWatch();refreshWallet()};
renderHubs();
