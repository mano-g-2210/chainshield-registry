// GET /api/reports — public list of stored reports (latest 100).
import { getStore } from "@netlify/blobs";
import { json } from "../lib/auth.mjs";
export default async (req) => {
  if (req.method !== "GET") return json({ok:false,error:"Method not allowed"},405);
  try{
    const store=getStore("chainshield-reports");
    const {blobs}=await store.list({prefix:"reports/"});
    const latest=blobs.map(b=>b.key).sort().reverse().slice(0,100);
    const reports=(await Promise.all(latest.map(k=>store.get(k,{type:"json"}).catch(()=>null)))).filter(Boolean);
    return json({ok:true,count:blobs.length,reports});
  }catch(e){ return json({ok:true,count:0,reports:[]}); }
};
