# n8n-nodes-adpulse-google-ads

n8n community node for searching active Google Ads Transparency creatives, ad copy, landing URLs, YouTube video metadata, EU DSA impression reach, and competitor domain screening via RapidAPI.

## Installation

Install `n8n-nodes-adpulse-google-ads` in n8n under **Settings → Community Nodes → Install**.

For self-hosted npm installations:

```bash
npm install n8n-nodes-adpulse-google-ads
```

## Credentials

1. Subscribe to [Google Ads Transparency (AdPulse) on RapidAPI](https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy) (the free plan includes monthly trial calls).
2. Copy your RapidAPI key.
3. In n8n, create a new **Google Ads Transparency (AdPulse) API** credential (`adPulseApi`), paste your **RapidAPI Key**, and click **Save**.
4. Saving verifies the connection with a live `GET /search?query=shopify&maxResults=1` check.

The credential automatically attaches `x-rapidapi-key` and `x-rapidapi-host: google-ads-transparency-creative-spy.p.rapidapi.com` headers.

## Operations

| Operation | Endpoint | Description | Required Parameters |
| :--- | :--- | :--- | :--- |
| **Search Creatives** (`search`) | `POST /search` | Fetch active ad creatives, structured copy, landing URLs, YouTube metadata, and EU DSA reach. | **Query or Domain** (default `shopify.com`) |
| **Screen Domains** (`screen`) | `POST /screen` | Batch check active Google Ads across **up to 10 comma-separated domains** per call. | **Domains** (default `shopify.com, hubspot.com`) |

## Available Options (Additional Fields)

### Search Creatives (`searchOptions`)

| Field | Default | Values / Range | Description |
| :--- | :--- | :--- | :--- |
| **Ad Text Keyword** (`adTextKeyword`) | `""` | String | Optional substring filter applied to extracted ad copy. |
| **Creative Format** (`format`) | `ALL` | `ALL`, `IMAGE`, `TEXT`, `VIDEO` | Filter creatives by ad format. |
| **Date Range Preset** (`dateRangePreset`) | `LAST_30_DAYS` | `ANYTIME`, `LAST_7_DAYS`, `LAST_14_DAYS`, `LAST_30_DAYS`, `LAST_90_DAYS`, `LAST_365_DAYS` | Rolling recency window for creative searches. |
| **Include Ad Copy** (`includeAdText`) | `true` | Boolean | Extract structured headlines, descriptions, and clickTag URLs. |
| **Include EU DSA Details** (`includeDetails`) | `false` | Boolean | Fetch EU DSA reach bounds, targeting, and payer metadata. |
| **Include Video Metadata** (`includeVideoMeta`) | `false` | Boolean | Enrich YouTube video ads with title, channel, and thumbnail. |
| **Max Results** (`maxResults`) | `10` | `1`–`100` | Maximum number of creative records to return. |
| **Political Ads Only** (`politicalAds`) | `false` | Boolean | Query political ads instead of commercial ads. |
| **Region** (`region`) | `ANYWHERE` | ISO code, macro, or `ANYWHERE` | ISO country code (`US`, `DE`, `GB`), macro (`EU`, `EEA`), or `ANYWHERE` (omitted when set to `ANYWHERE`). |
| **Resolve Landing URL** (`resolveLandingUrl`) | `false` | Boolean | Unwrap final destination landing URLs. |
| **Sort By** (`sortBy`) | `LAST_ACTIVITY_DATE` | `IMPRESSIONS`, `LAST_ACTIVITY_DATE`, `REVENUE` | Sort order for returned creatives. |

### Screen Domains (`screenOptions`)

| Field | Default | Values / Range | Description |
| :--- | :--- | :--- | :--- |
| **Creative Format** (`format`) | `ALL` | `ALL`, `IMAGE`, `TEXT`, `VIDEO` | Filter creatives by ad format. |
| **Date Range Preset** (`dateRangePreset`) | `LAST_30_DAYS` | `ANYTIME`, `LAST_7_DAYS`, `LAST_14_DAYS`, `LAST_30_DAYS`, `LAST_90_DAYS`, `LAST_365_DAYS` | Rolling recency window for domain screening. |
| **Political Ads Only** (`politicalAds`) | `false` | Boolean | Query political ads instead of commercial ads. |
| **Region** (`region`) | `ANYWHERE` | ISO code, macro, or `ANYWHERE` | ISO country code (`US`, `DE`, `GB`), macro (`EU`, `EEA`), or `ANYWHERE` (omitted when set to `ANYWHERE`). |

**Limit:** `Screen Domains` accepts up to **10 domains per call** (comma-separated, trimmed automatically). Split larger lists into batches of 10 using **Loop Over Items** before calling the node.

## Worked Examples

### Example 1: Search Creatives (`shopify.com`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Operation** | `Search Creatives` |
| **Query or Domain** | `shopify.com` |
| **Additional Fields → Region** | `US` |
| **Additional Fields → Creative Format** | `ALL` |
| **Additional Fields → Date Range Preset** | `LAST_30_DAYS` |
| **Additional Fields → Include Ad Copy** | `true` |
| **Additional Fields → Max Results** | `2` |

Abbreviated JSON output (trimmed from a live `POST /search` response):

```json
{
  "count": 2,
  "items": [
    {
      "advertiserId": "AR01625195283841286145",
      "advertiserName": "Shopify Inc.",
      "advertiserLegalName": "Shopify Inc.",
      "advertiserCountry": "CA",
      "advertiserVerified": true,
      "fundedBy": "Shopify Inc.",
      "creativeId": "CR17618622839433199617",
      "transparencyUrl": "https://adstransparency.google.com/advertiser/AR01625195283841286145/creative/CR17618622839433199617",
      "format": "TEXT",
      "adCategory": "GCB_10004",
      "domain": "shopify.com",
      "destinationUrl": null,
      "destinationUrlSource": "domain_only",
      "firstShownAt": "2022-08-13T07:00:00Z",
      "lastShownAt": "2026-12-26T21:30:43Z",
      "activeDays": 1404,
      "previewType": "image",
      "adTextKind": "search",
      "adHeadline": "Free Graphic Design Software: 8 Best Tools for 2026",
      "adDescription": "Free Graphic Design Software: 8 Best Tools for 2026 - Shopify UAE",
      "adDisplayUrl": "www.shopify.com/",
      "adBusinessName": "Shopify",
      "variationCount": 4,
      "matchedQuery": "shopify.com"
    }
  ]
}
```

### Example 2: Screen Domains (`shopify.com, stripe.com`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Operation** | `Screen Domains` |
| **Domains** | `shopify.com, stripe.com` |
| **Additional Fields → Date Range Preset** | `ANYTIME` |
| **Additional Fields → Region** | `ANYWHERE` |

Abbreviated JSON output (trimmed from a live `POST /screen` response):

```json
{
  "count": 2,
  "items": [
    {
      "input": "shopify.com",
      "normalizedTarget": "shopify.com",
      "hasActiveAds": true,
      "activityStatus": "active_7d",
      "dateWindowApplied": "ANYTIME",
      "daysSinceLastShown": 0,
      "matchConfidence": "high",
      "matchConfidenceScore": 0.94,
      "approxAdCountLow": 10000,
      "approxAdCountHigh": 20000,
      "advertiserId": "AR01625195283841286145",
      "advertiserName": "Shopify Inc.",
      "advertiserCountry": "CA",
      "advertiserVerified": true,
      "formatsObserved": ["IMAGE", "TEXT", "VIDEO"],
      "latestAdShownAt": "2026-12-26T21:30:43Z",
      "transparencyUrl": "https://adstransparency.google.com/advertiser/AR01625195283841286145"
    },
    {
      "input": "stripe.com",
      "normalizedTarget": "stripe.com",
      "hasActiveAds": true,
      "activityStatus": "active_7d",
      "dateWindowApplied": "ANYTIME",
      "daysSinceLastShown": 0,
      "matchConfidence": "high",
      "matchConfidenceScore": 0.94,
      "approxAdCountLow": 700,
      "approxAdCountHigh": 800,
      "advertiserId": "AR16951989901585285121",
      "advertiserName": "Stripe, Inc.",
      "advertiserCountry": "US",
      "advertiserVerified": true,
      "formatsObserved": ["TEXT", "VIDEO"],
      "latestAdShownAt": "2026-12-26T21:23:54Z",
      "transparencyUrl": "https://adstransparency.google.com/advertiser/AR16951989901585285121"
    }
  ]
}
```

Both operations return `{ count, items }`. Use n8n's **Split Out** node on `items` to process one creative or domain summary per workflow item.

## Error Handling

- `401` / `403`: Checks that your RapidAPI key is valid and actively subscribed to Google Ads Transparency (AdPulse).
- `429`: Indicates RapidAPI rate limit or monthly quota exhaustion.
- Enable **Continue On Fail** in node settings to emit `{ "error": "..." }` instead of stopping the workflow.

## AI Agent Support

`usableAsTool: true` is enabled so n8n AI Agent nodes can screen domains and inspect competitor creatives natively.

## Compatibility

- n8n Nodes API Version: `1` (`strict: true`)
- Node Name: `adPulse` (`Google Ads Transparency (AdPulse)`)
- Credential Name: `adPulseApi` (`Google Ads Transparency (AdPulse) API`)
- Source Repository: [yun87457-web/google-ads-transparency-mcp](https://github.com/yun87457-web/google-ads-transparency-mcp)

## License

MIT
