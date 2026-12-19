// POST /api/alerts — watchlist alert subscription (address + optional email hashed at rest for email).
// GET /api/alerts — public subscription count only.
import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";
import { json, sha256 } from "../lib/auth.mjs";
export default async (req, context) => {
  const store = getStore("chainshield-alerts");
  if (req.method === "GET") {
    try { const { blobs } = await store.list({ prefix: "alerts/" });
      return json({ ok: true, subscriptions: blobs.length }); }
    catch { return json({ ok: true, subscriptions: 0 }); }
  }
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);
  let b = {}; try { b = await req.json(); } catch { return json({ ok: false, error: "Invalid request" }, 400); }
  const address = String(b.address || "").trim().slice(0, 120);
  if (!address) return json({ ok: false, error: "Wallet address required" }, 400);
  const email = String(b.email || "").trim().toLowerCase().slice(0, 160);
  const record = { id: randomUUID(), address, emailHash: email ? sha256(email) : "",
    channel: email ? "email+browser" : "browser", at: new Date().toISOString(),
    country: context?.geo?.country?.name || "" };
  try { await store.setJSON(`alerts/${record.at}-${record.id}.json`, record); }
  catch { return json({ ok: false, error: "Storage unavailable" }, 500); }
  return json({ ok: true, id: record.id, watching: address, channel: record.channel, at: record.at });
};
