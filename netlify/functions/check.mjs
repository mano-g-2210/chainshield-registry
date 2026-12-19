// GET /api/check?address=... — fraud-check API for exchanges / wallet apps.
import { getStore } from "@netlify/blobs";
import { json } from "../lib/auth.mjs";
export default async (req) => {
  const address=(new URL(req.url).searchParams.get("address")||"").trim();
  if(!address) return json({ok:false,error:"address query parameter required"},400);
  let matches=[];
  try{
    const store=getStore("chainshield-reports");
    const {blobs}=await store.list({prefix:"reports/"});
    const all=(await Promise.all(blobs.map(b=>store.get(b.key,{type:"json"}).catch(()=>null)))).filter(Boolean);
    matches=all.filter(r=>String(r.address).toLowerCase()===address.toLowerCase());
  }catch(e){}
  const loss=matches.reduce((s,r)=>s+Number(r.amount||0),0);
  const risk_score=matches.length?Math.min(99,55+matches.length*12+(loss>=100000?15:0)):12;
  return json({ok:true,address,reports:matches.length,risk_score,
    risk_level:risk_score>=85?"critical":risk_score>=65?"high":matches.length?"watch":"no_record",
    verdict:matches.length?"DO_NOT_SEND":"NO_RECORD",
    recommendation:matches.length?"Stop the transfer and warn the sender.":"No record is not a safety guarantee. Verify independently and test with a tiny amount.",
    warning:matches.length?"Reported fraud wallet. Stop the transfer.":"No reports found. Still verify before sending.",
    loss_documented_inr:loss,checked_at:new Date().toISOString()});
};
