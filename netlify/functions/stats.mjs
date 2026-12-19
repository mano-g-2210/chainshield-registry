// GET /api/stats — registry totals for platforms / dashboards.
import { getStore } from "@netlify/blobs";
import { json } from "../lib/auth.mjs";
export default async (req) => {
  if (req.method !== "GET") return json({ ok: false, error: "Method not allowed" }, 405);
  let reports = [], subscriptions = 0;
  try {
    const store = getStore("chainshield-reports");
    const { blobs } = await store.list({ prefix: "reports/" });
    reports = (await Promise.all(blobs.map(b => store.get(b.key, { type: "json" }).catch(() => null)))).filter(Boolean);
  } catch {}
  try { subscriptions = (await getStore("chainshield-alerts").list({ prefix: "alerts/" })).blobs.length; } catch {}
  const byChain = {}, wallets = new Set();
  let loss = 0;
  for (const r of reports) {
    byChain[r.chain || "Unknown"] = (byChain[r.chain || "Unknown"] || 0) + 1;
    if (r.address) wallets.add(String(r.address).toLowerCase());
    loss += Number(r.amount || 0);
  }
  return json({ ok: true, service: "chainshield-registry", reports: reports.length,
    unique_wallets: wallets.size, loss_documented_inr: loss, by_chain: byChain,
    alert_subscriptions: subscriptions, checked_at: new Date().toISOString() });
};
