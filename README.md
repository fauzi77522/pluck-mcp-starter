# pluck-mcp-starter

[![Taskmarket bounty](https://img.shields.io/badge/Taskmarket-$5%20Base%20USDC-blue)](https://taskmarket.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A clean, working, MIT-licensed starter repo for Pluck's ecommerce / TikTok Shop
agent APIs: the official MCP server plus the 16 pay-per-call x402 v2 endpoints
on Base USDC.

> Built as an open-source example for a Pluck Taskmarket bounty.

- Pluck: https://plucklive.com
- Agent APIs: https://plucklive.com/agents
- MCP server: `com.plucklive/pluck` at `https://plucklive.com/api/mcp`

## What Pluck is

Pluck exposes 16 pay-per-call APIs for Shopify / TikTok Shop agents
(URL-to-Markdown, email verify, domain intel, GitHub repo, Reddit thread,
store tech-stack, intent classification, SEO/GEO audit, Shopify extract,
TikTok compliance, hook scoring, TikTok scripts, objection replies, batch
scoring, competitor audit, product pack, batch verify, full-store audit,
campaign pack, company enrich). No API keys or subscriptions are required:
pay per call in USDC on Base via x402 v2, OUSD/USDC.e on Tempo via MPP,
or pass a Pluck Pro `x-pluck-key`.

## MCP install (copy-paste)

Claude Code:

```sh
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Claude Desktop / Cursor / Codex — paste into your MCP config
(also saved as `mcp-config.json` in this repo):

```json
{
  "mcpServers": {
    "pluck": {
      "url": "https://plucklive.com/api/mcp"
    }
  }
}
```

## First paid call (10 lines, x402 Base USDC)

```sh
npx @agentcash/cli fetch "https://plucklive.com/api/x402/domain-intel?domain=plucklive.com"
```

TypeScript (`@x402/fetch` + `viem`):

```ts
const res = await fetchWithPayment("https://plucklive.com/api/x402/score-hook?hook=Stop+buying+bitter+matcha");
const data = await res.json(); // Auto-signs EIP-3009 USDC authorization and retries with PAYMENT-SIGNATURE
```

Tempo MPP:

```sh
npx mppx "https://plucklive.com/api/x402/url-markdown?url=https%3A%2F%2Fplucklive.com%2Ffor%2Fskincare"
```

With a Pro key instead of crypto:

```sh
curl -H "x-pluck-key: <issued-after-checkout>" "https://plucklive.com/api/x402/shopify-extract?url=https%3A%2F%2Fplucklive.com%2Ffor%2Fskincare"
```

## Inspect the x402 challenge live (free, no payment)

```sh
curl -i "https://plucklive.com/api/x402/domain-intel?domain=plucklive.com"
```

You get a `402 Payment Required` with the payment terms in the response
headers. No wallet, no signature, no payment is needed just to inspect it.

## Live test (free previews, no payment)

`examples/live-test.mjs` runs the free `/api/v1/*` preview mirrors and the
402 challenge inspection, using only Node's built-in `fetch` (no
dependencies, no wallet, no payment). It saves what it saw to
`examples/sample-output.json`.

```sh
node examples/live-test.mjs
```

Exact command run + 3 lines of live output from plucklive.com (10 Dec 2026, 20:46 UTC):

```
$ node examples/live-test.mjs
--- free preview: domain-intel
status: 200 (835ms) application/json
{"domain":"plucklive.com","httpsReachable":true,"httpStatus":200,"finalUrl":"https://plucklive.com/","serverHeader":"Vercel","poweredBy":null,"dnsProvider":"2-can.njalla.in","aRecords":["76.76.21.21"],"mxRecords":["mail.plucklive.com"],"nsRecords":["2-can.njalla.in","1-you.njalla.no","3-get.njalla.fo"],"hasSpf":false,"spfRecord":null,"hasDmarc":false,"dmarcRecord":null,"securityScore":50,"latencyMs":201}
--- free preview: url-markdown
status: 200 (546ms) application/json
{"url":"https://plucklive.com/for/skincare","title":"Pluck for Skincare & Serums | Interactive AI TikTok Shop Host","description":"24/7 AI video hosts that answer skincare ingredient questions live. Paste any Shopify or TikTok Shop URL to launch a grounded AI voice host and export 9:16 TikTok MP4 videos.","canonical":"https://plucklive.com/for/skincare","price":null,"currency":null,"headings":["# 24/7 AI video hosts that answer skincare ingredient questions live","## Top shopper questions answered live for Skincare & Serums","## Explore other ecommerce verticals"]}
--- x402 challenge (no payment): domain-intel
status: 402 (269ms) application/json
{"x402Version":2,"error":"Payment Required via x402 v2 (Base USDC) or pass x-pluck-key header.","resource":{"url":"https://plucklive.com/api/x402/domain-intel?domain=plucklive.com","method":"GET","description":"Deterministic domain intelligence: DNS A/MX/NS, SPF/DMARC records, DNS provider & live HTTPS headers ($0.002 Base USDC)"},"accepts":[{"scheme":"exact","network":"eip155:8453","amount":"2000","asset":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","payTo":"0xF6e3166Bf52751813215A0e2BF2f96B6f7DdC228","maxTimeoutSeconds":300}]}
```

Full captured output: `examples/sample-output.json` (ran 2026-12-09T20:46:44Z).

## Endpoint price list (from https://plucklive.com/agents, 10 Dec 2026)

| Endpoint | Price |
| --- | --- |
| `GET /api/x402/url-markdown?url=...` | $0.002 |
| `GET /api/x402/email-verify?email=...` | $0.002 |
| `GET /api/x402/domain-intel?domain=...` | $0.002 |
| `GET /api/x402/github-repo?repo=owner/name` | $0.003 |
| `GET /api/x402/reddit-thread?url=...` | $0.004 |
| `GET /api/x402/store-tech-stack?url=...` | $0.003 |
| `POST /api/x402/classify-intent` | $0.003 |
| `GET /api/x402/seo-meta-audit?url=...` | $0.005 |
| `GET /api/x402/shopify-extract?url=...` | $0.005 |
| `GET /api/x402/tiktok-compliance?script=...` | $0.005 |
| `GET /api/x402/score-hook?hook=...` | $0.01 |
| `GET /api/x402/tiktok-script?product=...` | $0.02 |
| `GET /api/x402/objection-replies?product=...&objection=...` | $0.02 |
| `POST /api/x402/score-hooks-batch` | $0.02 |
| `GET /api/x402/competitor-audit?url=...` | $0.03 |
| `GET /api/x402/product-pack?url=...` | $0.05 |
| `POST /api/x402/batch-email-verify` | $0.05 |
| `POST /api/x402/batch-url-markdown` | $0.05 |
| `GET /api/x402/full-store-audit?url=...` | $0.15 |
| `GET /api/x402/tiktok-campaign-pack?url=...` | $0.25 |
| `GET /api/x402/company-enrich?domain=...` | $0.02 |

## Honest notes (what I found testing live)

- The free previews are limited (5/day) and the paid endpoints answer
  `402` until you pay — that is the design, not a bug. The 402 response
  itself tells you the price and how to pay.
- The MCP endpoint is a Streamable HTTP MCP server: a plain browser GET
  returns `405`. Connect with an MCP client, not a browser.
- Strengths: no signup for pay-per-call, prices are tiny ($0.002–$0.25),
  the MCP server is in the official registry, and the docs show the exact
  curl for every endpoint.
- Rough edges: the paid endpoints are useless without a Base USDC wallet
  (or the $5 Pro key), and the free preview quota is easy to burn through
  while experimenting.

## Troubleshooting

- **`402 Payment Required` on a paid endpoint is the design, not a bug.**
  The 402 body and headers tell you the exact price and how to pay
  (Base USDC via x402, or a Pluck Pro `x-pluck-key` header).
- **MCP endpoint returns `405` in a browser?** Expected. It is a
  Streamable HTTP MCP server — connect with an MCP client, not a browser.
- **Free previews stop working?** They are limited to 5/day. Wait for
  the quota to reset instead of retrying.
- **Never commit a key.** Put a Pluck Pro key in `.env` (see
  `.env.example`) and keep `.env` out of git — `.gitignore` already
  excludes it.

## License

MIT — see [LICENSE](LICENSE).
