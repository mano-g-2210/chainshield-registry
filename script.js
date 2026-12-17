'use strict';
const SEED = [
  {address:'0x7a9F3cE81bD4026aF55C19e8D3bA6071fE294cD8',chain:'Ethereum',scam:'Fake investment group',victims:14,loss:486000,risk:'critical',date:'2026-11-28',status:'Verified'},
  {address:'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',chain:'Bitcoin',scam:'Double-your-money',victims:9,loss:312500,risk:'critical',date:'2026-12-02',status:'Verified'},
  {address:'TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE',chain:'Tron',scam:'Fake job / task scam',victims:6,loss:148000,risk:'high',date:'2026-12-05',status:'Verified'},
  {address:'0xB4c81dE07aF39C2e5D6a91F04b8E73cD2A65f190',chain:'BNB Chain',scam:'Impersonation',victims:4,loss:96500,risk:'high',date:'2026-12-09',status:'Verified'},
  {address:'7xKz9mPqR4tVw2Ys8Nd3Fh6Jc5Ba1Ge9Ui0Lo3Mn7Qr',chain:'Solana',scam:'Phishing link',victims:2,loss:41000,risk:'watch',date:'2026-12-12',status:'Under review'},
  {address:'0x51E6a0C9dB284F73eA1c5D09bF62a84E7c3D5f08',chain:'Polygon',scam:'Fake investment group',victims:3,loss:72000,risk:'watch',date:'2026-12-14',status:'Under review'}
];
let records = load();
function load(){
  try{
    const saved = JSON.parse(localStorage.getItem('chainshield-records') || 'null');
    if (Array.isArray(saved) && saved.length) return saved;
  }catch(e){/* fresh start */}
  return SEED.slice();
}
function save(){ try{ localStorage.setItem('chainshield-records', JSON.stringify(records)); }catch(e){} }
const $ = id => document.getElementById(id);
const inr = n => '₹' + Number(n||0).toLocaleString('en-IN');
const short = a => a.length > 18 ? a.slice(0,10) + '…' + a.slice(-6) : a;

async function sha256(text){
  if (crypto && crypto.subtle){
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  let h = 0; for (const c of text) h = ((h<<5)-h+c.charCodeAt(0))|0;
  return 'fallback-' + Math.abs(h).toString(16);
}
async function sealHashes(){
  let prev = 'GENESIS';
  for (const r of records){
    r.prevHash = prev;
    r.hash = await sha256(prev + '|' + r.address + '|' + r.scam + '|' + r.date + '|' + r.victims);
    prev = r.hash;
  }
  $('latestHash').textContent = prev;
}
function renderStats(){
  $('statReports').textContent = records.length;
  $('statVictims').textContent = records.reduce((s,r)=>s+Number(r.victims||0),0);
  $('statLoss').textContent = inr(records.reduce((s,r)=>s+Number(r.loss||0),0));
}
function renderCards(){
  const q = $('searchInput').value.trim().toLowerCase();
  const risk = $('riskFilter').value;
  const list = records.filter(r =>
    (risk==='all' || r.risk===risk) &&
    (!q || (r.address+' '+r.scam+' '+r.chain+' '+r.status).toLowerCase().includes(q)));
  $('cards').innerHTML = list.map(r => `
    <article class="card">
      <span class="risk ${r.risk}">${r.risk.toUpperCase()}</span>
      <h3>${r.scam}</h3>
      <div class="addr">${r.address}</div>
      <dl>
        <div><dt>Chain</dt><dd>${r.chain}</dd></div>
        <div><dt>Status</dt><dd>${r.status}</dd></div>
        <div><dt>Victims</dt><dd>${r.victims}</dd></div>
        <div><dt>Loss documented</dt><dd>${inr(r.loss)}</dd></div>
        <div><dt>First reported</dt><dd>${r.date}</dd></div>
        <div><dt>Verdict</dt><dd>⛔ Do not send</dd></div>
      </dl>
      <p class="hash">evidence #${(r.hash||'').slice(0,24)}…</p>
      <button type="button" data-check="${r.address}">Check this wallet</button>
    </article>`).join('');
  $('emptyMsg').hidden = list.length > 0;
  document.querySelectorAll('[data-check]').forEach(b =>
    b.addEventListener('click', () => { $('walletInput').value = b.dataset.check; checkWallet(); document.getElementById('check').scrollIntoView({behavior:'smooth'}); }));
}
function speak(text){
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-IN'; u.rate = 0.98;
  const v = speechSynthesis.getVoices().find(v=>/en[-_]IN/i.test(v.lang)) ||
            speechSynthesis.getVoices().find(v=>/female|zira|heera|veena/i.test(v.name));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
function checkWallet(){
  const addr = $('walletInput').value.trim();
  const box = $('verdict');
  if (!addr){
    box.className = 'verdict idle';
    $('verdictStamp').textContent = 'EMPTY';
    $('verdictTitle').textContent = 'Paste an address first';
    $('verdictText').textContent = 'The checker needs a wallet address to search the registry.';
    $('verdictMeta').innerHTML = '';
    return;
  }
  const hit = records.find(r => r.address.toLowerCase() === addr.toLowerCase());
  if (hit){
    box.className = 'verdict danger';
    $('verdictStamp').textContent = '⛔ WARNING';
    $('verdictTitle').textContent = 'Reported fraud wallet — do not send';
    $('verdictText').textContent = `${short(hit.address)} is on record for “${hit.scam}” on ${hit.chain}. This warning was sealed into the evidence ledger on ${hit.date} and cannot be erased.`;
    $('verdictMeta').innerHTML =
      `<span><b>${hit.victims}</b>victims</span><span><b>${inr(hit.loss)}</b>loss documented</span>` +
      `<span><b>${hit.status}</b>report status</span><span><b>${(hit.hash||'').slice(0,12)}…</b>evidence hash</span>`;
    speak('Warning. This wallet is reported for fraud. Do not send money.');
  } else {
    box.className = 'verdict safe';
    $('verdictStamp').textContent = 'NO RECORD';
    $('verdictTitle').textContent = 'No reports found — still stay careful';
    $('verdictText').textContent = `${short(addr)} has no report in this registry. That is not a guarantee of safety: verify the person, never trust guaranteed-profit promises, and send a tiny test amount first.`;
    $('verdictMeta').innerHTML = '<span><b>0</b>reports</span><span><b>—</b>risk unknown</span>';
  }
}
$('checkBtn').addEventListener('click', checkWallet);
$('walletInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkWallet(); });
document.querySelectorAll('.chip').forEach(c =>
  c.addEventListener('click', () => { $('walletInput').value = c.dataset.addr; checkWallet(); }));
$('searchInput').addEventListener('input', renderCards);
$('riskFilter').addEventListener('change', renderCards);
$('exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(records, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'chainshield-registry.json'; a.click();
  URL.revokeObjectURL(a.href);
});
$('copyHashBtn').addEventListener('click', async () => {
  const text = $('latestHash').textContent;
  try{ await navigator.clipboard.writeText(text); $('copyHashBtn').textContent = '✓ Copied'; }
  catch(e){ $('copyHashBtn').textContent = 'Copy failed — select manually'; }
  setTimeout(()=> $('copyHashBtn').textContent = 'Copy hash', 2000);
});
$('reportForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const address = String(f.get('address')).trim();
  const existing = records.find(r => r.address.toLowerCase() === address.toLowerCase());
  const amount = Number(f.get('amount') || 0);
  if (existing){
    existing.victims += 1; existing.loss += amount;
    if (existing.victims >= 8) existing.risk = 'critical';
    else if (existing.victims >= 4) existing.risk = 'high';
    $('formMsg').textContent = '✓ Added to the existing record — victim count and loss updated, evidence re-sealed.';
  } else {
    records.unshift({
      address, chain:String(f.get('chain')), scam:String(f.get('scam')),
      victims:1, loss:amount, risk:'watch',
      date:new Date().toISOString().slice(0,10), status:'Under review'
    });
    $('formMsg').textContent = '✓ Report sealed into the ledger. Anyone checking this wallet now sees your warning.';
  }
  await sealHashes(); save(); renderStats(); renderCards();
  $('walletInput').value = address; checkWallet();
  e.target.reset();
});
$('apiDemoBtn').addEventListener('click', () => {
  const r = records[0];
  $('apiOut').textContent =
`GET /v1/check/${short(r.address)}
200 OK · 38ms

{
  "address": "${r.address}",
  "risk": "${r.risk}",
  "verdict": "DO_NOT_SEND",
  "reports": ${r.victims},
  "loss_documented_inr": ${r.loss},
  "scam_type": "${r.scam}",
  "status": "${r.status}",
  "evidence_hash": "${(r.hash||'').slice(0,32)}…",
  "warning": "Reported fraud wallet. Stop the transfer."
}`;
});
$('voiceBtn').addEventListener('click', () =>
  speak('ChainShield Registry. Check the wallet before you send money. One report can save many families.'));
(async () => { await sealHashes(); renderStats(); renderCards(); })();
