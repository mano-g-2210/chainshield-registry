# ChainShield Registry

**Check before you send.** A public fraud-wallet evidence ledger: victims report scam
wallet addresses, each report is hashed and time-stamped into a tamper-proof chain,
and anyone can check a wallet in seconds before sending money.

Created by **MANO G** · Rathinam Technical Campus · Batch 2026–2030

## Run it (no terminal needed)

1. Extract the zip.
2. Open the `chainshield-registry` folder in VS Code.
3. Open `index.html` and click **Go Live** (Live Server). No `npm` commands — there is
   no `package.json`, this is plain HTML/CSS/JavaScript.

## What works in this version

- **Wallet checker** — paste any address; a reported wallet triggers a red
  DO-NOT-SEND warning with victim count, documented loss and evidence hash,
  plus a spoken voice alert.
- **Evidence ledger** — pre-filled sample registry (6 records) with search,
  risk filter and JSON export, so the list never opens empty.
- **Victim report form** — new reports are sealed with a real SHA-256 hash linked
  to the previous record (hash-chain), saved in the browser, and instantly
  searchable in the checker. Reporting an already-listed wallet updates its
  victim count and loss.
- **API demo** — shows the JSON response an exchange or wallet app would receive.

## Honest scope

This is a working front-end proof of concept. Sample records are demonstration
data, reports save only in your own browser (localStorage), and the hash-chain
runs locally. The production version moves the registry into a smart contract so
records are permanent and publicly verifiable on-chain, adds report verification,
and serves the paid API for exchanges and wallet apps. Basic public checking
stays free. ChainShield warns and preserves evidence — it does not promise
recovery of money already lost.
