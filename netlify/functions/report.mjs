// POST /api/report — store a victim report in Netlify Blobs (no personal details).
import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";
import { json, sha256 } from "../lib/auth.mjs";
export default async (req, context) => {
  if (req.method !== "POST") return json({ok:false,error:"Method not allowed"},405);
  let b={}; try{ b=await req.json(); }catch{ return json({ok:false,error:"Invalid request"},400); }
  const address=String(b.address||"").trim().slice(0,120);
  if(!address) return json({ok:false,error:"Wallet address required"},400);
  const record={id:randomUUID(),address,chain:String(b.chain||"").slice(0,40),scam:String(b.scam||"").slice(0,80),amount:Math.max(0,Number(b.amount||0)||0),story:String(b.story||"").slice(0,600),at:new Date().toISOString(),country:context?.geo?.country?.name||""};
  record.evidenceHash=sha256(record.at+"|"+record.address+"|"+record.scam);
  try{ await getStore("chainshield-reports").setJSON(`reports/${record.at}-${record.id}.json`,record); }
  catch(e){ return json({ok:false,error:"Storage unavailable"},500); }
  return json({ok:true,evidenceHash:record.evidenceHash,at:record.at});
};
