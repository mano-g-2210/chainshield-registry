// GET /api/login-records — admin-only (Bearer session token from /api/login).
import { getStore } from "@netlify/blobs";
import { isValidSessionToken, json } from "../lib/auth.mjs";
export default async (req) => {
  if (req.method !== "GET") return json({ok:false,error:"Method not allowed"},405);
  const token=(req.headers.get("authorization")||"").replace(/^Bearer\s+/i,"");
  if(!isValidSessionToken(token)) return json({ok:false,error:"Unauthorized"},401);
  try{
    const store=getStore("chainshield-logins");
    const {blobs}=await store.list({prefix:"logins/"});
    const latest=blobs.map(b=>b.key).sort().reverse().slice(0,50);
    const records=(await Promise.all(latest.map(k=>store.get(k,{type:"json"}).catch(()=>null)))).filter(Boolean);
    return json({ok:true,count:blobs.length,records});
  }catch(e){ return json({ok:false,error:"Storage unavailable"},500); }
};
