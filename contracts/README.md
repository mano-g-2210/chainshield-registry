# ChainShield Registry — Smart Contract

`ChainShieldRegistry.sol` is the on-chain heart of ChainShield: a public,
append-only registry of victim-reported fraud wallets.

**Created by MANO G · Rathinam Technical Campus · Batch 2026–2030**

## What it does

| Function | What it does |
| --- | --- |
| `reportFraudWallet(wallet, chain, scamType, amountLost, evidenceHash)` | Seals a victim report forever. Hash-chained to the previous report. One report per reporter per wallet (anti-spam). |
| `checkWallet(wallet, chain)` | Free read-only check: reported?, risk level, recommendation (`NoRecord` / `Caution` / `DoNotSend`), report count, verified count, total loss, first/last report time. |
| `riskScore(wallet, chain)` | 0–100 score matching the website's risk gauge. |
| `getReport(id)` / `getReportsPage(offset, limit)` | Read sealed reports (page size capped at 50). |
| `getWalletReportIds(wallet, chain, offset, limit)` | All report ids against one wallet. |
| `setReportStatus(id, status)` | Moderator-only review label: `UnderReview` / `Verified` / `Disputed`. |
| `setModerator(address, enabled)` / `transferOwnership(address)` | Owner-only admin. |

## The guarantee

There is **no edit function and no delete function** — not even for the owner.
A moderator can only attach a review status. Every report stores the previous
report's hash, so rewriting history would break every later hash and expose
itself. EVM (`0x…`) addresses are lower-cased before hashing, so checksum
casing can never hide a reported wallet; other chains keep exact case.

Amounts are whole rupees (INR) as victims report them — evidence, not
payments. The contract holds no money and promises no recovery. Personal
details (names, phone numbers, UPI IDs) must never go on-chain; only the
SHA-256 `evidenceHash` of the off-chain story is stored.

`ChainShieldRegistry.abi.json` is the compiled ABI for front-end / API use.

## Deploy it yourself (Remix, ~5 minutes, testnet first)

1. Open <https://remix.ethereum.org> and create `ChainShieldRegistry.sol`.
2. Paste the contents of `contracts/ChainShieldRegistry.sol`.
3. **Solidity Compiler** tab → compiler `0.8.24` (or newer 0.8.x) →
   enable optimization → **Compile**.
4. **Deploy & Run** tab → Environment: **Injected Provider – MetaMask** →
   switch MetaMask to the **Sepolia testnet** (free test ETH from a faucet).
5. Click **Deploy**, confirm in MetaMask, and copy the contract address.
6. Demo it: call `reportFraudWallet` with a test wallet, then
   `checkWallet` / `riskScore` on the same wallet — the warning is now
   on-chain and nobody can erase it.
7. For production, repeat on the target network (e.g. Polygon / Base /
   Ethereum) — that step needs real gas funds in the deployer wallet.

## Verified

- Compiled clean with Solidity `0.8.28`, optimizer on (bytecode ≈ 9.6 KB).
- Runtime-tested on a local EVM: report → duplicate blocked → case-insensitive
  EVM check → risk escalates Watch → Critical as reports/loss grow → hash
  chain links verified → unknown wallet scores 0 → stranger cannot moderate →
  owner verification updates counts → pagination and non-EVM (Bitcoin) keys work.
