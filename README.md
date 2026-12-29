# Google Ads Transparency Scraper & Real-Time MCP Server (`v2.0.0`, npm `1.6.5`)

[![yun87457-web/google-ads-transparency-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/google-ads-transparency-mcp)


## Quick Start (npm stdio MCP)

```json
{
  "mcpServers": {
    "google-ads-transparency": {
      "command": "npx",
      "args": ["-y", "adpulse-google-ads-transparency-mcp"],
      "env": {
        "APIFY_TOKEN": "<YOUR_APIFY_TOKEN>"
      }
    }
  }
}
```

Or connect via Streamable HTTP at `https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp` with `Authorization: Bearer <YOUR_APIFY_TOKEN>`. Omit `APIFY_TOKEN` for the rate-limited trial.

**Extract Google Ads creatives, YouTube video metadata & thumbnails, structured ad copy, HTML5 `clickTag` landing URLs, EU DSA reach & audience targeting, 7-year political spend, `fundedBy` agency end-payers, and batch B2B domain ad-spend signals in seconds — with zero residential proxies required and native `0s` cold-start Standby `/mcp`.**

Built from the ground up as a **`16 MB` static Go binary** (`CGO_ENABLED=0`, `128–256 MB` RAM) that talks directly to Google Ads Transparency Center (`adstransparency.google.com`) RPC endpoints. No Chromium startup, no bloated browser containers, and `$0` actor start fee.

> **Video Walkthrough (60s):** [How to Spy on Competitors' Google Ads Automatically (Apify + n8n + Slack)](https://youtu.be/HMAotZxj84g)

> *Independent tool, not affiliated with, endorsed by, or sponsored by Google LLC.*

Running this in production and need a specific field or hit an edge case? Open a ticket in the **Issues** tab and I typically ship patches within 24 hours. If it saves you time, an honest rating on Apify Store helps a lot.

### Quick Start & Cost at a Glance (`$0` Start Fee, No Proxy Needed)

1. Keep the prefilled target (`shopify.com`) or paste any domain, work email, brand name, `AR...` Advertiser ID, or Transparency URL.
2. Leave `region` at `ANYWHERE` (US + 220+ markets) or pick `US`, `GB`, `DE`, `JP`, `KR`, `EU`, `EEA`, or `EEA+TR`.
3. Click **Start** (`useApifyProxy: false` default, `256 MB` RAM, finishes in seconds).

| Event (Pay-Per-Event) | Active Today (until Jan 5, 2027) | Target After Jan 5, 2027 | Free `$5/mo` Credit Covers Today |
| :--- | :---: | :---: | :--- |
| `domain-screen` (`screeningMode: true`) | `$1.00 / 1K` Free (`$0.70` Gold) | **`$0.10 / 1K` Free (`$0.07` Gold)** | **5,000 domains** |
| `ad-result` (all-in creative row) | `$1.50 / 1K` Free (`$1.00` Gold) | **`$0.20 / 1K` Free (`$0.15` Gold)** | **3,333 creatives** |
| `ad-text`, `video-meta`, landing page & EU DSA | **`$0` (bundled)** | **`$0` (bundled)** | Included inside `ad-result` |
| `video-archive` (`downloadVideos: true`, Batch-only) | Direct egress | Planned `$0.002/video` Free (`$0.001` Gold) | Magic-byte verified MP4/WebM |

> *Pricing lock note:* Apify locks Store pricing updates until `2027-01-05T14:21:27.213Z`. `creative-detail`, `ad-text`, `video-meta`, and landing-page enrichment are already bundled at `$0` extra inside `ad-result`.

```json
{
  "advertiserId": "AR16951989901585285121",
  "advertiserName": "Stripe, Inc.",
  "format": "TEXT",
  "domain": "stripe.com",
  "destinationUrl": "https://stripe.com/payments",
  "adHeadline": "Stripe Official Site - Accept Payments Online",
  "lastShownAt": "2026-11-14T22:10:00Z",
  "fundedBy": "Stripe, Inc."
}
```

With `includeVideoMeta: true` on `VIDEO` creatives, you also get flat top-level CSV/Sheets fields (`youtubeVideoTitle`, `youtubeVideoChannel`, `youtubeWatchUrl`, `youtubeThumbnailUrl`) alongside `youtubeVideos[]`:

```json
{
  "format": "VIDEO",
  "youtubeVideoTitle": "Mr Beast 2026 - Brand - Standard - Creator - US - English - Barriers - 15s - 16x9 - subs",
  "youtubeVideoChannel": "Shopify",
  "youtubeWatchUrl": "https://www.youtube.com/watch?v=RPX2VYZJ6vk",
  "youtubeThumbnailUrl": "https://i.ytimg.com/vi/RPX2VYZJ6vk/hqdefault.jpg"
}
```

> **中文快速简介：** 免无头浏览器、免代理的 Google 广告透明度中心抓取工具与实时 MCP 服务器（Go 单二进制，128–256 MB 内存，`$0` 启动费）。支持输入域名、企业邮箱、品牌名（含中日韩字符）、`AR...` 广告主 ID 或链接，提取全球（含美国及 220+ 国家/地区）投放广告、搜索文案、YouTube 视频信息、HTML5 `clickTag` 落地页、EU DSA 展示量区间及批量域名投放筛选。Apify 免费账户每月 `$5` 额度可筛选 5,000 个域名或抓取 3,333 条广告；未命中或去重记录不计费。

---

## Why Teams Switch to This Scraper (Named Competitor Comparison & Cloud Benchmarks)

![Google Ads Transparency Scraper v2.0 vs named Apify competitors](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/adpulse-v20-comparison.png)

All pricing, RAM, Standby & MCP columns reflect live Apify Store API data (Dec 24, 2026); speed and RAM figures below were captured directly on live **Apify Cloud** runs:

| Workload | This Actor (Go `v1.5`) | Standard Node.js / Browser Store Scrapers | Measured Advantage |
| :--- | :--- | :--- | :--- |
| **Search Ads + Structured Copy**<br>(`shopify.com`, `US`, 15 ads) | **`2.49s`**, **`8.3 MB`** avg RAM (`8.29 MB`), **`0.00017 CU`** + `adBusinessName` & unwrapped `destinationUrl` via Google Wiz JSON | **`14.76s`**, **`68.6 MB`** avg RAM on a leading Node.js Store scraper | **5.9× faster, 8.3× lower memory** |
| **Multi-Entity Brand Search**<br>(`"Nike"`, `DE`, 20 ads + Full Details) | **`4.91s`**, **`8.1 MB`** avg RAM (`8.07 MB`), **`0.00034 CU`**, **3 verified Nike entities** via round-robin, **0 false positives**, **20/20 `fundedBy` end-payers** | **`105.91s`**, **`74.3 MB`** avg RAM, unrelated substring accounts & `0` `fundedBy` | **21.6× faster, 9.2× lower memory** |
| **Batch B2B Domain Ad-Spend Screening**<br>(5 SaaS domains, `screeningMode: true`) | **`1.31s`**, **1 clean deterministic row per domain** (strict 0-ad domain guard) | **`114.63s`**, fragmented multi-row output (missing 0-ad edge cases) | **87.5× faster** |
| **High-Volume EU DSA Endurance**<br>(`shopify.com`, `DE`, 220 ads + `includeDetails` + `includeAdText`) | **`23.39s`**, **`11.9 MB`** avg RAM (`16.6 MB` peak), **`0.00162 CU`**, **204/220 EU DSA reach**, **220/220 `regionStats` & `audienceSelection`**, **0 rate-limit errors** | Standard Node.js / Browser runners require far higher RAM and proxy retries at scale | **0 rate-limit errors, 220/220 `regionStats` & `audienceSelection`** |
| **7-Year Political & Election Archive**<br>(`politicalAds: true`, 15 ads) | **`1.16s–2.06s`**, **15/15 `spendMin`/`spendMax` (`USD`)** + explicit **age, gender, and 52-region geo targeting** | Often missing or unavailable in standard commercial Store scrapers | **15/15 spend bounds & 52-region targeting** |
| **Container Footprint & AI Agent Latency** | **`16 MB`** static Go (`CGO_ENABLED=0`) container image, **`256 MB`** default runtime (`128 MB` min) + **`0s` cold start Standby `/mcp` & REST** | **`322–541 MB`** Node.js / Playwright containers (`512–4,096 MB` default RAM, batch-only) | **20×–34× smaller image, `0s` Standby MCP** |

**How it stays this fast and reliable:** A single `16 MB` static Go binary executes bounded goroutine worker pools over Google's `adstransparency.google.com` RPC endpoints with persistent HTTP connection reuse, strict word-boundary entity matching, and Google Wiz `<c-wiz data-p>` structured copy extraction — eliminating headless Chromium startup overhead and residential proxy bottlenecks.

---

## Feature Comparison Matrix

| Feature | This Actor (`v1.5`) | Standard RPC Store Scrapers | Headless Browser Scrapers |
| :--- | :---: | :---: | :---: |
| **Zero-Proxy Free Start** (`useApifyProxy: false` default) | ✅ | ⚠️ Often proxy-required | ❌ Residential proxy needed |
| **1-Field Universal Auto-Detect** (`domain` / `work email` / `brand` / `CJK` / `AR-ID` / `URL` + `creativeIds`) | ✅ | ⚠️ Multi-field / strict | ⚠️ URL-only |
| **Standby MCP (`/mcp`) & Real-Time REST (`/search`, `/screen`)** | ✅ | ❌ Batch-only | ❌ Batch-only |
| **Agency End-Payer (`fundedBy`) & Rebrand History (`advertiserPreviousNames`)** | ✅ | ❌ | ❌ |
| **AI Synthetic Media Flag (`containsSyntheticMedia`)** | ✅ | ❌ | ❌ |
| **Nonprofit Ad Grants Flag (`isGoogleGrantsAccount`)** | ✅ | ❌ | ❌ |
| **7-Year Political Spend (`spendMin`/`Max`) & Age/Gender/Geo Targeting** | ✅ | ⚠️ Partial / absent | ❌ |
| **Server-Side `adTextKeyword` & `sortBy` (`LAST_ACTIVITY_DATE`, `IMPRESSIONS`, `REVENUE`)** | ✅ | ⚠️ Sort only | ❌ |
| **246 GeoTargets + `"EU"` (27), `"EEA"` (30) & `"EEA+TR"` (31) Regional Macros** | ✅ | ⚠️ Country codes only | ⚠️ Country codes only |
| **Rolling `dateRangePreset`** (`TODAY`, `LAST_7_DAYS`, `LAST_30_DAYS`, `THIS_MONTH`, etc.) | ✅ | ⚠️ Rare | ❌ |
| **Incremental Monitor Mode (`onlyNewAds` + Named KV Store)** | ✅ | ⚠️ Rare | ❌ |
| **Permanent Signed KVS Image Archiving (`downloadAssets` -> `storedImageUrl`)** | ✅ | ⚠️ Rare | ❌ |
| **Batch Domain Screening (`screeningMode`: 1 row/domain, 0-ad guard)** | ✅ | ⚠️ Fragmented multi-row | ❌ Too slow |
| **Atomic `maxResults` Hard Cap (Zero Over-Billing)** | ✅ | ⚠️ Frequent over-delivery | ⚠️ Page-level overshoot |
| **Drop-In JSON Compatibility Across Common Store Payloads** | ✅ | ❌ | ❌ |

---

## Official BigQuery Dataset vs. Live Transparency Center RPC

Google publishes an official public BigQuery dataset for Ads Transparency (`bigquery-public-data.google_ads_transparency_center`). It is an excellent **free** option for bulk historical SQL analysis, **but its commercial ad coverage is geographically restricted**:

| Capability | Official Google BigQuery Dataset | This Actor / Live RPC (`v1.5`) |
| :--- | :---: | :---: |
| **Commercial Ads in US, UK, CA, AU, JP, KR & Global (`220+` countries)** | ❌ Not included (EEA + Türkiye + political only) | ✅ **Full worldwide coverage (`US`, `GB`, `CA`, `JP`, `KR`, `ANYWHERE`)** |
| **EEA (30) + Türkiye (`TR`) Regulatory Disclosure Scope** | ✅ Official historical SQL archive | ✅ **Real-time via `region: "EEA+TR"` (or `"EU"`, `"EEA"`, `"Türkiye"`)** |
| **Real-Time Live Creative Status & Same-Day Ad Launches** | ⚠️ Batch snapshot lag | ✅ **Real-time (`<300ms` via Standby `/mcp` & REST)** |
| **Structured Search Copy (`adHeadline`, `adDescription`) & Unwrapped `destinationUrl`** | ❌ Not parsed from preview scripts | ✅ **Parsed from Google preview JS (`includeAdText: true`)** |
| **Bulk Multi-Terabyte Historical SQL Aggregations (EEA + Türkiye)** | ✅ Best choice (use BigQuery!) | ⚠️ Designed for targeted competitor & domain workflows |

**Rule of thumb:** If you are running macro regulatory research across **EEA + Türkiye** or political ads in SQL, start with Google's official BigQuery dataset. If you need **US/global commercial ads**, real-time competitor monitoring (`onlyNewAds`), structured search copy & landing URLs, B2B domain ad-spend screening, or an AI agent `/mcp` tool, use this live RPC engine.

---

## 10-Second Drop-In Migration (No Code Rewrite Needed)

Switching from another Google Ads Transparency scraper in `apify-client`, **Make**, **Zapier**, or **n8n**? Keep your existing JSON payload as-is — this Actor automatically normalizes legacy and third-party field names under the hood:

| Your Existing Input Key | Normalized Behavior in This Actor |
| :--- | :--- |
| `domains`, `advertiserIds`, `startUrls` (`["..."]` or `[{"url":"..."}]`), `urlsFromFile`, `searchQuery`, `domain`, `search` | Merged automatically with `query` / `queries` (deduplicated, order-preserved). |
| `creativeIds` or `advertiserId`/`advertiser_id` + `creativeId`/`creative_id` | Targets exact creatives (`CR...` paired with `AR...`, or `AR.../CR...` shorthand). |
| `adFormat` / `platform` | Mapped to `format` (`ALL`, `TEXT`, `IMAGE`, `VIDEO`) and `platforms` (`SEARCH`, `YOUTUBE`, `SHOPPING`, `MAPS`, `PLAY`). |
| `dateFrom` / `dateTo` / `customStartDate` / `customEndDate` / `start_date` / `end_date` | Mapped to `startDate` / `endDate` (`YYYY-MM-DD`, overriding `dateRangePreset` when set). |
| `maxItems` / `ads_count` / `count` / `maxAdsPerSearch` | Enforced via atomic global `maxResults` / per-target caps with **zero over-delivery**. |
| `resultType: "advertisers"` | Automatically enables `screeningMode: true` (1 deterministic summary row per domain). |
| `includeDetails` / `detail` / `politicalAds` / `political` / `maxAdvertisersPerQuery` / `max_advertisers` | Normalized seamlessly into detail enrichment, 7-year political archive, and regional brand expansion. |
| `onlyNewAds` / `monitorStateName` | Persists seen `creativeId`s in `monitorStoreName` so scheduled runs emit `0` duplicates. |
| `downloadAssets` / `downloadPreviews` | Archives creative images to Apify Key-Value Store and emits signed `storedImageUrl` links. |
| `detailConcurrency` / `minDelay` / `maxRequestRetries` | Mapped directly to bounded worker `concurrency` (`1–32`), `requestDelayMs`, and `maxRetries`. |

---

## 5 Copy-Paste JSON Recipes

### 1. Competitor Search Copy & Unwrapped Landing URLs (Last 30 Days)
Extracts structured `adHeadline`, `adDescription`, `adDisplayUrl`, `adBusinessName`, `adTextLines`, and unwrapped `destinationUrl` from dynamic search ads shown over the last 30 days:

```json
{
  "query": "shopify.com",
  "region": "US",
  "dateRangePreset": "LAST_30_DAYS",
  "includeAdText": true,
  "maxResults": 50
}
```

### 2. Fast B2B Lead-Gen Ad-Spend Screening (with Recency Window & CRM Match Confidence)
Returns exactly **1 row per domain** with explicit CRM gating fields — `hasActiveAds`, `activityStatus` (`active_7d` | `recent_30d` | `historical` | `none`), `dateWindowApplied`, `daysSinceLastShown`, `countScope` (`indexed_creatives_in_window`), `matchConfidence` (`high` | `medium` | `low`), `matchConfidenceScore` (`0.00–1.00`), `matchReason`, `primaryAdvertiserShare`, `approxAdCountLow`/`High`, verified legal entity, `advertisersObserved`, `latestAdShownAt`, and `formatsObserved`. Ideal for Clay, HubSpot, Apollo, or outbound lead qualification — pair with `dateRangePreset: "LAST_30_DAYS"` when you only want recently served creatives rather than full archive counts. Dirty website URLs (`https://www.stripe.com/pricing?utm=1`) and work emails (`ceo@linear.app`, `mailto:ops@vercel.com`) are automatically normalized to clean company domains:

```json
{
  "domains": ["stripe.com", "ceo@linear.app", "https://www.vercel.com/pricing", "figma.com", "notion.so"],
  "screeningMode": true,
  "dateRangePreset": "LAST_30_DAYS",
  "region": "US"
}
```

### 3. EU DSA Reach, Audience & Agency `fundedBy` Audit
Expands verified regional entities across all 27 EU member states, sorts by highest EU reach, and extracts `impressionsMin`/`Max`, per-country `regionStats`, `audienceSelection`, `targeting`, `fundedBy` end-payers, and AI/Grants flags:

```json
{
  "query": "Nike",
  "region": "EU",
  "sortBy": "IMPRESSIONS",
  "includeDetails": true,
  "maxResults": 40
}
```

### 4. Automated Weekly Competitor Watch (`onlyNewAds`)
Pair with an Apify Schedule (weekly or daily cron). Remembers seen `creativeId`s in `monitorStoreName` (`SEEN_CREATIVES`) so recurring runs only emit and bill genuinely new creatives:

```json
{
  "queries": ["stripe.com", "adyen.com"],
  "onlyNewAds": true,
  "monitorStoreName": "payments-competitor-watch",
  "dateRangePreset": "LAST_7_DAYS",
  "includeAdText": true,
  "maxResults": 100
}
```

### 5. Permanent KVS Image Asset Archiving (`downloadAssets`)
Downloads static ad creative images directly into your default Apify Key-Value Store and attaches permanent signed `storedImageUrl` links alongside original `imageUrl` values:

```json
{
  "query": "shopify.com",
  "format": "IMAGE",
  "downloadAssets": true,
  "maxAssetSizeKb": 10240,
  "maxResults": 50
}
```

---

## Real-Time AI Agents (`/mcp` Standby) & Programmatic API

### Connect via Streamable HTTP MCP (`/mcp`)
Natively implements **Streamable HTTP MCP (`2025-03-26` / `2025-06-18` / `2024-11-05`)** at `/mcp` with zero cold-start latency and three structured tools:

1. **`search_google_ads`** — Real-time creative & structured copy lookup with `region` (`EU`/`EEA`/ISO), `format`, `platforms`, `sortBy`, `adTextKeyword`, `politicalAds`, and date filters (up to `200` creatives per call).
2. **`check_domains_running_ads`** — Parallel B2B ad-spend signal check across up to `100` domains per call.
3. **`get_google_ad_creative`** — Full A/B variations, optional structured ad copy, EU DSA reach/audience, and intelligence flags for a specific `creativeUrl` or `advertiserId` + `creativeId`.

Add to Claude Code, Cursor, or any MCP client:

```json
{
  "mcpServers": {
    "google-ads-transparency": {
      "type": "http",
      "url": "https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer <APIFY_TOKEN>"
      }
    }
  }
}
```

### Standby REST Endpoints (`/search` & `/screen`)
- `GET /search?query=shopify.com&region=US&dateRangePreset=LAST_30_DAYS&includeAdText=true&maxResults=25`
- `POST /search` (full JSON input payload, up to `200` creatives per call)
- `POST /screen` (parallel B2B ad-spend check for up to `1,000` domains, URLs, or work emails per call)
- `GET /healthz` (lightweight readiness check)

### JavaScript (`apify-client`)

```javascript
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const run = await client.actor('spiky_closet/google-ads-transparency-scraper').call({
  query: 'shopify.com',
  region: 'EU',
  dateRangePreset: 'LAST_30_DAYS',
  includeDetails: true,
  includeAdText: true,
  maxResults: 25,
});

const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

### Python (`apify-client`)

```python
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run = client.actor("spiky_closet/google-ads-transparency-scraper").call(run_input={
    "domains": ["stripe.com", "ceo@linear.app", "https://www.vercel.com/pricing"],
    "screeningMode": True,
    "region": "US",
})

items = client.dataset(run["defaultDatasetId"]).list_items().items
print(items)
```

---

## Transparent `$0`-Start-Fee Pay-Per-Event (PPE) Billing

Unified across Batch runs and Standby (`/mcp`, `/search`, `/screen`) with **zero actor start fee** and **zero billing on empty results**. See the Apify Store **Pricing** tab for current per-tier USD event rates. Free-tier users (`APIFY_USER_IS_PAYING=0`) are safely capped at `80` items per run.

| Event Name | Trigger Condition |
| :--- | :--- |
| `ad-result` | Charged per emitted ad creative record (`0` if target/creative does not exist). |
| `creative-detail` | Charged **only** when `includeDetails: true` enriches variations, EU DSA reach/targeting, and disclosures. |
| `ad-text` | Charged **only** when `includeAdText: true` actually extracts non-empty copy (`adHeadline`, `adDescription`, or `adTextLines`) from dynamic preview scripts or HTML5 iframe banners. Static image ads without copy incur `$0` `ad-text` fee. |
| `video-meta` | Charged **only** when `includeVideoMeta: true` resolves public YouTube video metadata (`title`, `authorName`, `watchUrl`, `thumbnailUrl`, optional KVS `storedThumbnailUrl`). Unavailable/private videos and non-video ads cost `$0`. |
| `domain-screen` | Charged per screened domain/company summary row in `screeningMode: true` (`/screen` or `check_domains_running_ads`). |

---

## Output Schema Sample & Platform Transparency Note

### Creative Search Record (`includeDetails: true`, `includeAdText: true`)

```json
{
  "advertiserId": "AR16951989901585285121",
  "advertiserName": "Stripe, Inc.",
  "advertiserLegalName": "Stripe, Inc.",
  "advertiserCountry": "US",
  "advertiserVerified": true,
  "fundedBy": "Stripe, Inc.",
  "creativeId": "CR15274085619446317057",
  "transparencyUrl": "https://adstransparency.google.com/advertiser/AR16951989901585285121/creative/CR15274085619446317057",
  "format": "TEXT",
  "adVertical": "COMMERCIAL",
  "domain": "stripe.com",
  "destinationUrl": "https://stripe.com/payments",
  "destinationUrlSource": "preview_js",
  "firstShownAt": "2026-02-10T08:15:00Z",
  "lastShownAt": "2026-11-14T22:10:00Z",
  "activeDays": 245,
  "previewType": "script",
  "googleCustomerId": "4771748616",
  "containsSyntheticMedia": false,
  "isGoogleGrantsAccount": false,
  "adTextKind": "search",
  "adHeadline": "Stripe Official Site - Accept Payments Online",
  "adDescription": "Financial infrastructure for the internet. Build global checkout in minutes.",
  "adDisplayUrl": "www.stripe.com/payments",
  "adBusinessName": "Stripe",
  "adTextLines": [
    "www.stripe.com/payments",
    "Stripe Official Site - Accept Payments Online",
    "Financial infrastructure for the internet. Build global checkout in minutes."
  ],
  "variationCount": 1,
  "matchedQuery": "Stripe"
}
```

When `"downloadAssets": true` is enabled on image creatives, `storedImageUrl` is populated alongside the preserved `imageUrl`:

```json
{
  "format": "IMAGE",
  "previewType": "image",
  "imageUrl": "https://tpc.googlesyndication.com/archive/simgad/example",
  "storedImageUrl": "https://api.apify.com/v2/key-value-stores/<STORE_ID>/records/asset-CR15274085619446317057.png?signature=..."
}
```

### Honest Note on `destinationUrl` vs `domain`
When Google's creative detail payload includes a direct landing page URL, `destinationUrl` is populated automatically (`"destinationUrlSource": "landing_page_rpc"`). For dynamic preview scripts (`displayads-formats.googleusercontent.com/ads/preview/content.js`), enabling `"includeAdText": true` extracts unwrapped click URLs (`"destinationUrlSource": "preview_js"`), `adBusinessName`, `adDisplayUrl`, YouTube video IDs, and structured ad copy when present; for HTML5 iframe banners (`previewIframeUrl`), it extracts `clickTag`/`exitUrl` destinations (`"destinationUrlSource": "preview_iframe"`), visible banner copy, and embedded YouTube IDs. For archived static image creatives (`tpc.googlesyndication.com/archive/simgad/...`) where Google's public registry omits click-through paths, `domain` is populated and `destinationUrl` is explicitly `null` (`"destinationUrlSource": "domain_only"`).

---

## FAQ

**Why are `impressionsMin`/`Max`, `regionStats`, and `audienceSelection` populated on EU/EEA ads?**
Under the EU Digital Services Act (DSA), Google publishes impression ranges, per-country reach, surface breakdowns (`platformImpressions`), and targeting category disclosures (`audienceSelection`) for ads served in the 27 EU / 30 EEA countries. Set `"region": "EU"` (or `"EEA"`) and `"includeDetails": true` to retrieve them, or `"politicalAds": true` for US/regional 7-year political spend (`spendMin`/`spendMax`/`spendCurrency`) and explicit demographic/geo targeting.

**Do I need Apify Residential Proxies?**
No. `proxyConfiguration` defaults to `useApifyProxy: false`, and standard runs execute cleanly over direct Go HTTP connections. For ultra-high-volume batch scraping, you can optionally raise `requestDelayMs` (e.g. `100–250 ms`), adjust `maxRetries` (`1–10`), or attach proxy rotation.

**How should I schedule recurring competitor monitoring?**
Enable `"onlyNewAds": true`, assign a unique `"monitorStoreName"` per competitor/watchlist, and pair with a rolling `"dateRangePreset"` (e.g. `"LAST_7_DAYS"`). Seen `creativeId`s are persisted in your named Apify Key-Value Store (`SEEN_CREATIVES`), ensuring recurring cron runs emit `0` duplicates and avoid re-billing previously captured creatives.

**Do Google creative image URLs expire?**
Upstream Google preview links can change or expire over time. Set `"downloadAssets": true` to archive creative images into your default Apify Key-Value Store and emit permanent signed `"storedImageUrl"` links (oversized assets above `maxAssetSizeKb` — default `10,240 KB` / `10 MB` — are safely skipped fail-open while keeping the original `"imageUrl"`).
---

## How to Use Google Ads Transparency Scraper (Step-by-Step Tutorial)

1. **Open the Actor in Apify Console** and keep the prefilled sample target (`shopify.com`), or enter any domain (`stripe.com`), work email (`ceo@shopify.com`), brand name (`Nike`), Advertiser ID (`AR...`), or Transparency URL.
2. **Choose your region and date window** — leave `region` at `ANYWHERE` for global ads, or pick `US`, `GB`, `EU`, `EEA`, `EEA+TR`, or `Türkiye`, and set `dateRangePreset` (`LAST_30_DAYS` for active spend screening).
3. **Toggle optional enrichment** — enable `screeningMode: true` for 1 deterministic CRM row per domain, or `includeDetails` / `includeAdText` for EU DSA reach and structured search headlines.
4. **Click Start** — runs complete in seconds (`256 MB` RAM, zero proxies required).
5. **Export or automate** — download results as **CSV, JSON, Excel, or HTML**, schedule recurring runs with `onlyNewAds: true`, or connect via **Apify API, n8n, Make, Zapier, or Streamable HTTP MCP (`/mcp`)**.

## How Much Does It Cost to Scrape Google Ads Transparency Center?

- **Start fee:** `$0` (Pay-Per-Event billing).
- **Free tier (`$5/mo` included credit):** Extract up to **3,333 ad creatives** (`$0.0015/ad`) or **5,000 screened domains** (`$0.0010/domain`) per month at `$0` out of pocket.
- **Volume tier discounts:** Automatic discounts apply across Apify **Bronze, Silver, Gold, Platinum, and Diamond** plans (down to `$1.00 / 1K` Gold+ today, `$0.15 / 1K` target after the `2027-01-05` lock lifts; `domain-screen` `$0.70 / 1K` Gold+ today, `$0.07 / 1K` target).
- **Zero wasted spend:** Empty searches, filtered-out rows, and previously seen ads in `onlyNewAds: true` mode are never billed (`$0`).

---

## Support & Feedback

Using this Actor in production and need an extra field, a specific filter, or hit a bug? Open an issue in the **Issues** tab and I typically ship fixes within 24 hours. If this Actor is saving your team time, an honest rating or review on Apify Store helps a lot.

---

## Related Actors

Explore other fast, browserless Go data & MCP Actors built on the same low-memory architecture:

- **[Google Ads Transparency Scraper & MCP](https://apify.com/spiky_closet/google-ads-transparency-scraper)** — Extract active Google Search, YouTube & Display ads, EU/EEA+TR DSA reach, and B2B ad-spend screening.
- **[Website Tech Stack, GTM Ad Pixels & DNS SaaS Detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)** — Detect 292 unique HTTP & DNS technologies (226 HTTP + 88 TXT/SPF + 10 MX rules), unpack static `gtm.js` containers for ad pixel IDs, and verify 67 unique SaaS tools via DNS TXT.
- **[RoleSignal — Unified 17-ATS Jobs, Salary & Hiring Intelligence](https://apify.com/spiky_closet/ats-jobs-hiring-intel)** — 17 proxy-free ATS platforms plus 699,617 live jobs across 13,763 indexed portals with salary normalization, velocity deltas, and freshness scoring.
- **[Website Contacts, SaaS Pricing & /llms.txt Extractor](https://apify.com/spiky_closet/website-contacts-pricing-intel)** — Extract role-classified business emails, 12+ socials, live `/pricing` tiers, DNS MX/SPF, and `/llms.txt` briefs.
- **[SEC EDGAR Startup Funding (Form D), Insider Buys (Form 4) & 8-K](https://apify.com/spiky_closet/sec-funding-insider-mcp)** — Query official SEC filings with SPV filtering, VWAP insider cluster buys, and `EX-99.1` press releases.
