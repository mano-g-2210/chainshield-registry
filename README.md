# ChainShield Registry

**Check before you send. Evidence cannot be erased.**

Created by **MANO G** · Rathinam Technical Campus, Coimbatore · Batch 2026–2030

ChainShield Registry stores victim-reported fraud wallet addresses as permanent, time-stamped, tamper-proof evidence. Before sending money, anyone can check an address in seconds and get a warning if it was reported for fraud.

## The Problem

Crypto fraud victims lose money to scam wallet addresses, but reports in private databases can be deleted, edited, or faked by whoever controls them. The next victim has no reliable way to know an address is dangerous before sending money.

## How It Works

1. **Report** — a victim reports a fraud wallet address with what happened.
2. **Hash** — the report is fingerprinted with SHA-256 and linked to the previous record.
3. **Check** — before sending money, anyone searches the address.
4. **Warn** — a reported wallet triggers a clear warning with victim count, documented loss and the evidence hash.

## Features

- Cinematic arrival (giant CHAIN/SHIELD typography + quote) → Admin login → Admin dashboard → Registry
- Top cinematic UI: rotating 3D shield with orbit rings, giant outline type, multi-colour vault theme (coral/gold/mint/pink/lime, no blue), particles, marquee, scroll reveals, 3D tilt cards, magnetic buttons, count-up stats
- Wallet check console with animated risk-score gauge, red WARNING stamp, voice alert, paste-from-clipboard and copy-warning-to-share
- Live Threat Radar (sweeping canvas, pulsing critical wallets), chain heatmap, most-dangerous list
- **Wallet Connect** — MetaMask / injected EVM wallet: connect, see network + balance, check your own address, sign a free ownership proof (message signature, never a transaction, never a seed phrase)
- **Global Threat Map** — animated dotted world map with reporting hubs, warning arcs and victim pulses; tap a hub to filter the ledger
- **Real-time Alerts + Watchlist** — watch any wallet, browser notifications + voice warning if it is reported, backend alert subscriptions
- Aurora Evidence Vault design background — animated aurora ribbons, topographic contour lines and grid over a maroon-plum-emerald vault
- AI Scam-Message Scanner — paste a WhatsApp/Telegram/SMS message, get a 0–100 risk score with the red flags found
- Evidence Chain blocks — tap any block to inspect its SHA-256 seal and previous-hash link
- Evidence ledger with search, risk filter, sorting and JSON export (pre-filled records, never opens empty)
- Victim story wall, private-database vs ledger comparison, pricing tiers, straight-answers FAQ
- Victim report form sealed with a SHA-256 hash chain
- Admin dashboard: totals, critical wallets, chain chart, live clock
- **Backend database (Netlify Functions + Netlify Blobs):**
  - `POST /api/login` — server-side admin login check; **every login attempt is stored**
  - `GET /api/login-records` — admin-only login records (session token required)
  - `POST /api/report` / `GET /api/reports` — victim reports stored in the database
  - `GET /api/check?address=…` — fraud-check API with risk score + recommendation for exchanges and wallet apps
  - `POST /api/alerts` / `GET /api/alerts` — watchlist alert subscriptions (email stored only as SHA-256 hash) + public count
  - `GET /api/stats` — registry totals: reports, unique wallets, documented loss, by-chain breakdown, alert subscriptions
  - `GET /api/health` — backend status
- Voice alert, fully responsive, reduced-motion respected
- **Solidity smart contract (`contracts/ChainShieldRegistry.sol`)** — the on-chain evidence registry:
  - `reportFraudWallet()` seals victim reports forever, hash-chained, one report per reporter per wallet
  - `checkWallet()` / `riskScore()` — free read-only warning check, 0–100 score matching the website gauge
  - `setReportStatus()` — moderator review labels only; **no edit or delete function exists, even for the owner**
  - Compiled clean with Solidity 0.8.28 (optimizer on, ≈9.6 KB bytecode), ABI in `contracts/ChainShieldRegistry.abi.json`, runtime-tested on a local EVM
  - Deploy guide (Remix + Sepolia testnet) in `contracts/README.md`

## Why Blockchain?

Without blockchain, fraud reports live in a private database its owner can delete, edit, or fake. Blockchain makes every report permanent, time-stamped, and verifiable by anyone — the evidence can never be erased. That is what makes it a public good: basic checking stays free for everyone, and exchanges / wallet apps pay for the high-volume API.

## Run Locally (VS Code)

Extract the zip → open the inner `chainshield-registry` folder in VS Code → open `index.html` → **Go Live**. No terminal, no npm. Hard-refresh `Ctrl + Shift + R` if an old version shows. Locally, login records mirror in the browser; on the live Netlify site they load from the backend database.

## Deploy (Netlify)

Connect this repository to a Netlify site (build publish `.`, functions `netlify/functions`) so the backend functions and `@netlify/blobs` install. Optional env vars: `ADMIN_USER_ID`, `ADMIN_PASSWORD_HASH` (SHA-256 hex), `SESSION_SECRET`.

## Honest Scope

ChainShield Registry is a warning and evidence system. It helps prevent future victims and preserves proof for investigation. It does not promise recovery of money already lost. The website stores reports and login records in the Netlify Blobs database and seals them with a SHA-256 hash chain, and the repository now includes the production Solidity smart contract (`contracts/ChainShieldRegistry.sol`) that writes the same evidence records to a public blockchain. The contract is compiled and runtime-tested; putting it on a live network is a one-time deploy step (Remix + MetaMask, testnet first — see `contracts/README.md`) that needs a wallet with gas funds.
