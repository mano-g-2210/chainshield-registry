// POST /api/login — checks admin login server-side and stores EVERY attempt in Netlify Blobs.
import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";
import { checkCredentials, json, makeSessionToken, sha256 } from "../lib/auth.mjs";
export default async (req, context) => {
  if (req.method !== "POST") return json({ok:false,error:"Method not allowed"},405);
  let body={}; try{ body=await req.json(); }catch{ return json({ok:false,error:"Invalid request"},400); }
  const userId=String(body.userId||"").trim().slice(0,80);
  const success=checkCredentials(userId,String(body.password||""));
  const ip=req.headers.get("x-nf-client-connection-ip")||(req.headers.get("x-forwarded-for")||"").split(",")[0].trim()||"";
  const record={id:randomUUID(),userId:userId||"(empty)",success,at:new Date().toISOString(),ipHash:ip?sha256(ip).slice(0,16):"",country:context?.geo?.country?.name||"",city:context?.geo?.city||"",userAgent:(req.headers.get("user-agent")||"").slice(0,180)};
  let stored=false;
  try{ await getStore("chainshield-logins").setJSON(`logins/${record.at}-${record.id}.json`,record); stored=true; }catch(e){ console.error("storage failed",e?.message||e); }
  if(!success) return json({ok:false,error:"Wrong User ID or Password. Please try again.",stored},401);
  return json({ok:true,token:makeSessionToken(),stored,at:record.at});
};
