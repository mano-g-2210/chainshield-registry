// ChainShield Registry backend auth — Created by MANO G
// Password is never stored in code: only its SHA-256 hash is kept as fallback.
// Override in Netlify env: ADMIN_USER_ID, ADMIN_PASSWORD_HASH, SESSION_SECRET
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
const FALLBACK_USER_ID = "admin";
const FALLBACK_PASSWORD_HASH = "7e77f7b1a0fae60588eb74dd38365408a8dd1f4010b2f4907efe1b34fa6038fa";
export const sha256 = (v) => createHash("sha256").update(String(v)).digest("hex");
function env(n){ try { return Netlify.env.get(n) || process.env[n] || ""; } catch { return process.env[n] || ""; } }
export function adminUserId(){ return env("ADMIN_USER_ID") || FALLBACK_USER_ID; }
function adminPasswordHash(){ return (env("ADMIN_PASSWORD_HASH") || FALLBACK_PASSWORD_HASH).toLowerCase(); }
function safeEqual(a,b){ const ba=Buffer.from(String(a)),bb=Buffer.from(String(b)); return ba.length===bb.length && timingSafeEqual(ba,bb); }
export function checkCredentials(userId,password){ return safeEqual(String(userId||"").trim(),adminUserId()) && safeEqual(sha256(password||""),adminPasswordHash()); }
export function makeSessionToken(){ const secret=env("SESSION_SECRET")||adminPasswordHash(); return createHmac("sha256",secret).update(`chainshield:${adminUserId()}`).digest("hex"); }
export function isValidSessionToken(t){ return !!t && safeEqual(t,makeSessionToken()); }
export function json(body,status=200){ return new Response(JSON.stringify(body),{status,headers:{"content-type":"application/json","cache-control":"no-store"}}); }
