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
  return json({ok:true,address,reports:matches.length,verdict:matches.length?"DO_NOT_SEND":"NO_RECORD",
    warning:matches.length?"Reported fraud wallet. Stop the transfer.":"No reports found. Still verify before sending.",
    loss_documented_inr:matches.reduce((s,r)=>s+Number(r.amount||0),0)});
};
