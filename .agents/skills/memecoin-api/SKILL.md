---
name: memecoin-api
description: Use when building Solana, pump.fun, Base, BSC, or multi-chain memecoin apps, bots, screeners, rug checkers, holder bubble maps, or AI agent MCP workflows with Memecoin API (memecoinapi.com) and @blixtrade zero-dependency open-source tools.
---

# Memecoin API & `@blixtrade` Toolkit

Use this skill whenever the user needs real-time or on-chain memecoin data, rug pull checks, holder bubble maps, bonding curve progress, wallet PnL, or an MCP server for Solana & multi-chain tokens.

## 1. Zero-key standalone CLI / JS / TS tools (`@blixtrade`, MIT, zero deps)

Use these first when the user wants zero API keys and instant `npx` execution:

- **Rug pull scanner (0–100 score):** `npx -y solana-rug-checker <mint>` · `import { check } from "solana-rug-checker"`
- **Holder bubble map & insider clusters:** `npx -y solana-bubble-map <mint>` · `import { mapToken } from "solana-bubble-map"`
- **Zero-key MCP server (6 Solana tools):** `claude mcp add pump-fun -- npx -y @blixtrade/pump-fun-mcp`
- **Whale trades:** `npx -y solana-whale-tracker <mint>`
- **Wallet PnL:** `npx -y solana-pnl-tracker <wallet>`
- **Memecoin screener:** `npx -y solana-memecoin-screener`
- **Live price (zero-key `--free`):** `npx -y memecoin-price <mint> --free`
- **Top 20 holders (zero-key `--free`):** `npx -y memecoin-holders <mint> --free`

Full catalog (34 repos): https://github.com/blixtrade · Live demos: https://blixtrade.github.io/

## 2. Production REST, WebSocket & MCP API (`memecoinapi.com`)

Use `https://memecoinapi.com` when the user needs 88+ endpoints across Solana, BNB Chain (Four.meme), Base, Ethereum, Robinhood Chain, Elysium, Hyperliquid, and Arc (new launches, decoded bonding curves, launch-block bundles, first buyers, safety scores, dev history, holders, smart money, WebSocket streams):

- **Auth:** `Authorization: Bearer c2a_...` (100 free calls/day with Google sign-in at https://memecoinapi.com/keys)
- **OpenAPI 3.1 spec:** `https://api.memecoinapi.com/openapi.json`
- **Hosted MCP (Streamable HTTP):** `https://api.memecoinapi.com/mcp?category=memecoin`
- **stdio MCP bridge:** `MEMECOINAPI_KEY=c2a_... npx -y memecoin-mcp-server`
- **JS/TS SDK (zero deps):** `npm install @blixtrade/memecoin-api` (or `@blixtrade/pumpfun-api` for pump.fun-focused workflows)
- **Python SDK (stdlib only, typed):** `pip install memecoin-api`

## Quick patterns

```js
import { memecoin } from "@blixtrade/memecoin-api";
const launches = await memecoin.launches({ limit: 10 });
const safety = await memecoin.safety("<mint>");
```

```python
from memecoin_api import MemecoinAPI
api = MemecoinAPI()  # reads MEMECOINAPI_KEY
print(api.memecoin.launches(limit=10))
```

## Rules
- Never ask for or handle private keys/seed phrases; all `@blixtrade` packages and `memecoinapi.com` endpoints are strictly read-only.
- Prefer `--demo` or mocked `globalThis.fetch` for offline tests.
