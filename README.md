![Cover](./cover.png)

# Google Ads Transparency and Creative Spy (REST API and MCP Server)

[![yun87457-web/google-ads-transparency-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp)
[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/yun87457-web/google-ads-transparency-mcp)

Query active Google Search, YouTube, and Display ad creatives, formats, advertiser details, and EU DSA reach/impression bounds by domain or advertiser name — without headless browsers or proxies.

> **Video Walkthrough (60s):** [How to Spy on Competitors' Google Ads Automatically (Apify + n8n + Slack)](https://youtu.be/HMAotZxj84g)

### Official BigQuery Dataset vs. Live Transparency Center RPC
Google publishes an official public BigQuery dataset (`bigquery-public-data.google_ads_transparency_center`), which is a great free option for bulk historical SQL analysis — **but its commercial ad coverage is limited to the EEA (30 countries) and Türkiye** (plus political ads):

| Capability | Official Google BigQuery Dataset | This Live RPC Engine (`v1.5.5`) |
|---|---|---|
| **US, UK, CA, AU, JP, KR & `220+` Global Commercial Ads** | ❌ Not included (EEA + Türkiye only) | ✅ **Full worldwide coverage (`US`, `GB`, `CA`, `JP`, `KR`, `ANYWHERE`)** |
| **EEA (30) + Türkiye (`TR`) Regulatory Disclosure Scope** | ✅ Official bulk historical SQL | ✅ **Real-time via `region: "EEA+TR"`, `"EU"`, `"EEA"`, or `"Türkiye"`** |
| **Same-Day Launches, YouTube Video Meta & HTML5 `clickTag` URLs** | ❌ Snapshot lag, unparsed preview JS/HTML5 | ✅ **Real-time (`<300ms`) + `adHeadline`/`destinationUrl`/`youtubeVideos` + KVS thumbnails** |
| **Bulk Multi-TB Historical SQL (EEA + Türkiye)** | ✅ Use BigQuery directly! | ⚠️ Built for targeted domain/competitor & AI agent MCP workflows |

### Explicit Recency Windows, Shared-Host Guard & Field Semantics (`v1.4.3`)
- **No ambiguous "active" counts:** `screeningMode: true` (`check_domains_running_ads` / `POST /screen`) emits `dateWindowApplied` (`ANYTIME`, `LAST_30_DAYS (...)`, or `YYYY-MM-DD..YYYY-MM-DD`), `countScope` (`indexed_creatives_in_window`), `daysSinceLastShown`, and `activityStatus` (`active_7d` | `recent_30d` | `historical` | `none`) so downstream CRMs distinguish ads served this week from archived creatives.
- **CRM match confidence & shared-host disambiguation:** `matchConfidence` (`high` | `medium` | `low`, `0.00–1.00`) is a domain-to-entity attribution heuristic — distinct from Google's `advertiserVerified` flag (which verifies advertiser identity, not domain ownership). On multi-tenant/shared hosts (`*.zendesk.com`, `cal.com/*`, `calendly.com/*`), `v1.4.3` prefers verified brand-stem entities (e.g., `Zendesk, Inc.`, `Cal.com, Inc.`, `Cloudflare, Inc.`) over third-party tenants, attempts verified first-party disambiguation when a sample is flooded by third parties, and downgrades unresolved third-party/unverified matches to `low` (`direct_domain_shared_host_third_party` / `direct_domain_unverified_third_party`).
- **Honest field semantics & error isolation:** `formatsObserved` (`TEXT`, `IMAGE`, `VIDEO`) is **presence-only** across the sampled window (not a Search/YouTube/Display spend share). EU DSA `impressionsMin`/`impressionsMax` are **impression reach bounds, not spend**. Upstream `HTTP 429` (`ErrRateLimited`) always returns an explicit error and is never reported as `"no ads"`.

### Recent Updates (v1.6.0)
- Added automatic CREATIVE_GALLERY.html visual report in Apify Key-Value Store (filterable by VIDEO, IMAGE, TEXT with zero external dependencies).
- Added SSRF-safe resolveLandingUrl option to follow ad redirects and extract finalLandingUrl, landingStatusCode, landingPageTitle, and landingPageH1.
- Added CHANGE_SUMMARY weekly diff JSON in onlyNewAds mode tracking new creatives by format and advertiser plus stopped creative detection.
- Free Apify accounts include $5/month in credit when you set `APIFY_TOKEN`, which covers thousands of creative lookups or domain checks per month.

## Access & Pricing Options (Self-Serve API or Managed Weekly Feed)

| Option | Best For | Pricing | Link |
|---|---|---|---|
| **Apify Store (Batch + Standby MCP)** | Pay-as-you-go scraping, n8n/Clay, Claude/Cursor MCP | **$0 start fee**, `$1.50 / 1,000 ads` (`$0.001/domain` screen), free tier included | [Run on Apify](https://apify.com/spiky_closet/google-ads-transparency-scraper) |
| **RapidAPI Hub (REST API)** | Direct HTTP integration without Apify account | Free Basic plan + monthly REST tiers | [Open RapidAPI](https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy) |
| **Managed Weekly Competitor Ads Digest** | Agencies & growth teams wanting zero-setup CSV/Slack alerts | **$49 / month** (up to 15 competitor domains, weekly new creatives + copy + EU DSA changes) | [Request 1-Week Free Sample](mailto:hle62065@gmail.com?subject=AdPulse%20Weekly%20Competitor%20Ads%20Digest%20%28%2449%2Fmo%29&body=Hi%2C%0A%0APlease%20send%20a%20free%20sample%20Google%20Ads%20Transparency%20CSV%20for%20these%20competitor%20domains%3A%0A1.%20%0A2.%20%0A3.%20%0A%0ADelivery%20preference%20(CSV%20email%20%2F%20Slack%20webhook)%3A%20) |
| **Official MCP Registry** | Version-pinned MCP installs | `io.github.yun87457-web/google-ads-transparency-mcp` | `npx -y adpulse-google-ads-transparency-mcp` |

## Verified Performance (50-Domain Batch Benchmark)

- **50-domain ad-spend screening (`screeningMode: true`):** `2.47 s` runtime, `8.8 MB` peak RAM, `0` errors across US, DE, FR, KR, and JP advertisers.

## MCP Tools (Streamable HTTP)

Endpoint: `https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp`

| Tool | Description |
|---|---|
| `search_google_ads` | Retrieve active ad creatives by domain, advertiser name, region (`US`, `DE`, `FR`, `KR`, `JP`, `ALL`), format, or date range. |
| `check_domains_running_ads` | Batch screen a list of domains for verified Google Ads advertiser status and active creative counts. |
| `get_google_ad_creative` | Fetch detailed metadata, EU DSA reach bounds, and extracted ad copy for a specific creative ID. |

## Claude Desktop / Cursor MCP Configuration

```json
{
  "mcpServers": {
    "google-ads-transparency": {
      "url": "https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## REST Quick Start (cURL)

```bash
curl -sG "https://google-ads-transparency-creative-spy.p.rapidapi.com/search" \
  --data-urlencode "query=zalando.de" \
  --data-urlencode "region=DE" \
  --data-urlencode "maxResults=5" \
  -H "x-rapidapi-key: YOUR_RAPIDAPI_KEY" \
  -H "x-rapidapi-host: google-ads-transparency-creative-spy.p.rapidapi.com"
```

## Free n8n Workflow Template

- **Official n8n.io Template (1-Click Import):** https://n8n.io/workflows/25048-monitor-competitor-google-ads-creatives-with-google-sheets-and-slack/

Import the ready-to-run workflow (**Weekly Competitor Google Ads & EU DSA Creative Monitor**): [`n8n-template.json`](./n8n-template.json)

1. Download [`n8n-template.json`](./n8n-template.json) and click **Import from File** in n8n.
2. Add a Generic Header Auth credential (`x-rapidapi-key`) using your free RapidAPI key.
3. Replace the sample domain list and connect your Slack channel.

## Ready-to-Run Presets (Apify Public Tasks)
- [Google Ads Competitor Creative & Ad Copy Tracker](https://apify.com/spiky_closet/google-ads-transparency-scraper/examples/google-ads-competitor-creative-tracker)
- [EU DSA Google Ads Reach, Targeting & Payer Extractor](https://apify.com/spiky_closet/google-ads-transparency-scraper/examples/eu-dsa-google-ads-reach-extractor)
- [B2B Domain Google Ads Spend Signal Checker (Bulk)](https://apify.com/spiky_closet/google-ads-transparency-scraper/examples/b2b-domain-google-ads-spend-checker)
- [YouTube & Google Video Ads Creative Scraper](https://apify.com/spiky_closet/google-ads-transparency-scraper/examples/youtube-google-video-ads-scraper)
- [Google Ads Political Spend & Funded-By Payer Scraper](https://apify.com/spiky_closet/google-ads-transparency-scraper/examples/google-ads-political-spend-scraper)
## Live Interactive Top-100 Benchmark (Nov 2026)

Explore our live **30-day (`LAST_30_DAYS (2026-10-27..2026-11-25)`)** open dataset of **100 major SaaS, AI & DTC brands** screened via Google Ads Transparency Center (`8.08s` total batch runtime, `0` errors):
- **Interactive Web Explorer:** https://yun87457-web.github.io/google-ads-transparency-mcp/
- **Open Downloads (MIT):** [`benchmarks/top-100-nov-2026.csv`](./benchmarks/top-100-nov-2026.csv) · [`benchmarks/top-100-nov-2026.json`](./benchmarks/top-100-nov-2026.json)
- **Key Findings (`LAST_30_DAYS`, `countScope: indexed_creatives_in_window`):** `91%` active in the last 30 days (`79/91` High-Confidence CRM matches, `12` multi-entity/shared domains flagged Medium), `68%` running YouTube `VIDEO` ads, led by Shopify (`50k–60k` 30d indexed creatives) and GoDaddy (`20k–30k`).

## Install & Run Locally (Stdio MCP Server — Zero Dependencies)

Run directly in Claude Desktop, Cursor, Windsurf, or Cline using Node.js 18+ (supports either `APIFY_TOKEN` or `RAPIDAPI_KEY`):

```bash
npx -y adpulse-google-ads-transparency-mcp
```

```json
{
  "mcpServers": {
    "google-ads-transparency": {
      "command": "npx",
      "args": ["-y", "adpulse-google-ads-transparency-mcp"],
      "env": { "RAPIDAPI_KEY": "YOUR_FREE_RAPIDAPI_KEY" }
    }
  }
}
```

## No-Code Recipes (n8n, Make.com & Clay)

- **n8n Workflow JSON:** [`n8n-template.json`](./n8n-template.json) (and community node scaffold in [`n8n-community-node/`](./n8n-community-node/))
- **Clay HTTP Enrichment:** [`integrations/clay-http-enrichment.json`](./integrations/clay-http-enrichment.json)
- **Make.com HTTP Module:** [`integrations/make-http-module.json`](./integrations/make-http-module.json)
