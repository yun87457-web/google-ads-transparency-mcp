#!/usr/bin/env node
/**
 * AdPulse — Google Ads Transparency MCP Server (Zero-Dependency Node.js 18+ MCP stdio Server)
 *
 * Run locally via:
 *   npx -y adpulse-google-ads-transparency-mcp
 *
 * Authentication (choose one):
 *   - APIFY_TOKEN   (Apify Standby Streamable HTTP MCP backend — Free tier available)
 *   - RAPIDAPI_KEY  (RapidAPI REST backend — Free Basic plan available)
 */
import { readFileSync } from "node:fs";
import readline from "node:readline";

const SERVER_NAME = "adpulse-google-ads-transparency-mcp";
const SERVER_VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const APIFY_MCP_URL = process.env.MCP_ENDPOINT_OVERRIDE || "https://spiky-closet--google-ads-transparency-scraper.apify.actor/mcp";
const APIFY_URL = "https://apify.com/spiky_closet/google-ads-transparency-scraper";
const RAPIDAPI_URL = "https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy";
const RAPIDAPI_HOST = "google-ads-transparency-creative-spy.p.rapidapi.com";
const REST_BASE_URL = process.env.REST_BASE_OVERRIDE || `https://${RAPIDAPI_HOST}`;
const TOOLS = [
  {
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Search Google Ads Transparency Creatives"
    },
    "description": "Search active and historical ads from the Google Ads Transparency Center in real time (<300ms). Accepts a domain ('shopify.com', 'müller.de'), brand name ('Shopify', '삼성전자'), advertiser ID ('AR...'), or pasted Google Ads Transparency URL. Supports server-side filtering by country/EU macro, creative format, Google platform (YOUTUBE, SEARCH, SHOPPING, MAPS, PLAY), ad-copy keyword, sort order, political archive, and date window. Returns ISO-8601 UTC dates, exact format, verified legal entity name, ad account/adGroup clustering IDs, optional structured ad copy (adHeadline, adDescription, destinationUrl), YouTube video oEmbed metadata, and EU DSA reach, targeting, fundedBy end-payer, AI synthetic-media disclosure, and Google Ad Grants status. Defaults: format='ALL', maxResults=20 (range 1-200), maxAdvertisersPerQuery=5 (range 1-20). Routing: Use search_google_ads when you need creative records, ad copy, video metadata, or EU DSA disclosures. Use check_domains_running_ads instead when screening up to 100 domains for active ad-spend signals (1 row per domain). Use get_google_ad_creative instead when fetching full A/B variations for a single known creative URL or AR.../CR... pair. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event ad-result billing with $0 on empty results), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on invalid IDs, upstream HTTP errors, or request timeouts (45s).",
    "inputSchema": {
      "properties": {
        "adTextKeyword": {
          "description": "Optional server-side keyword filter matched against ad copy.",
          "type": "string"
        },
        "dateRangePreset": {
          "description": "Optional relative date window preset (ignored when startDate/endDate are provided).",
          "enum": [
            "ANYTIME",
            "TODAY",
            "YESTERDAY",
            "LAST_7_DAYS",
            "LAST_14_DAYS",
            "LAST_30_DAYS",
            "LAST_90_DAYS",
            "LAST_365_DAYS",
            "THIS_MONTH",
            "THIS_YEAR",
            "CUSTOM"
          ],
          "type": "string"
        },
        "endDate": {
          "description": "Optional end date filter (YYYY-MM-DD, inclusive).",
          "type": "string"
        },
        "format": {
          "description": "Filter by creative format. Defaults to ALL.",
          "enum": [
            "ALL",
            "TEXT",
            "IMAGE",
            "VIDEO"
          ],
          "type": "string"
        },
        "includeAdText": {
          "description": "Set true to extract structured adHeadline, adDescription, adTextLines, YouTube video IDs, and unwrapped destinationUrl from dynamic preview scripts and HTML5 iframe banners.",
          "type": "boolean"
        },
        "includeDetails": {
          "description": "Set true to include A/B creative variations, per-country dates, EU DSA impression bounds & audience targeting, fundedBy end-payer, AI synthetic media disclosure, and Google Grants flag.",
          "type": "boolean"
        },
        "includeVideoMeta": {
          "description": "Set true to enrich YouTube video ads with public oEmbed metadata (title, channel authorName/authorUrl, watchUrl, embedUrl, thumbnailUrl, dimensions).",
          "type": "boolean"
        },
        "maxAdvertisersPerQuery": {
          "description": "For brand keyword queries, expand up to N matching regional advertiser entities (1-20, default 5).",
          "type": "integer"
        },
        "maxResults": {
          "description": "Maximum number of creatives to return (1-200, default 20).",
          "type": "integer"
        },
        "platforms": {
          "description": "Optional Google surfaces to filter by (e.g. ['YOUTUBE', 'SEARCH']).",
          "items": {
            "enum": [
              "YOUTUBE",
              "SEARCH",
              "SHOPPING",
              "MAPS",
              "PLAY"
            ],
            "type": "string"
          },
          "type": "array"
        },
        "politicalAds": {
          "description": "Set true to query Google's 7-year Political & Election Ads archive (includes spend bounds and age/gender/geo targeting).",
          "type": "boolean"
        },
        "query": {
          "description": "Domain ('stripe.com'), work email ('ceo@stripe.com'), brand name ('Stripe'), advertiser ID ('AR16951989901585285121'), AR.../CR... shorthand, or full adstransparency.google.com URL.",
          "type": "string"
        },
        "region": {
          "description": "Optional ISO-3166-1 alpha-2 country code ('US', 'GB', 'DE', 'TR', 'KR'), macro ('EU', 'EEA', 'EEA+TR'), English/Unicode country name ('Germany', 'T\u00fcrkiye'), or 'ANYWHERE'. Unlike Google's official BigQuery dataset (EEA + T\u00fcrkiye only), this RPC engine supports US and 220+ global markets.",
          "type": "string"
        },
        "resolveLandingUrl": {
          "description": "Set true to follow ad click redirects (SSRF-safe, browserless) and extract finalLandingUrl, landingStatusCode, landingPageTitle, and landingPageH1.",
          "type": "boolean"
        },
        "sortBy": {
          "description": "Optional server-side sort order (use IMPRESSIONS in EU/EEA for highest-reach creatives or LAST_ACTIVITY_DATE for newest).",
          "enum": [
            "DEFAULT",
            "LAST_ACTIVITY_DATE",
            "IMPRESSIONS",
            "REVENUE"
          ],
          "type": "string"
        },
        "startDate": {
          "description": "Optional start date filter (YYYY-MM-DD, inclusive).",
          "type": "string"
        }
      },
      "required": [
        "query"
      ],
      "type": "object"
    },
    "name": "search_google_ads",
    "rapidapi": {
      "method": "POST",
      "path": "/search"
    },
    "outputSchema": {
      "type": "object",
      "required": ["count", "ads"],
      "properties": {
        "query": { "type": "string", "description": "Original query submitted." },
        "count": { "type": "integer", "description": "Number of ad creatives returned in ads." },
        "ads": {
          "type": "array",
          "description": "Matching Google Ads Transparency creative records.",
          "items": {
            "type": "object",
            "properties": {
              "advertiserId": { "type": "string" },
              "advertiserName": { "type": "string" },
              "advertiserLegalName": { "type": "string" },
              "advertiserCountry": { "type": "string" },
              "advertiserVerified": { "type": "boolean" },
              "creativeId": { "type": "string" },
              "transparencyUrl": { "type": "string" },
              "format": { "type": "string" },
              "domain": { "type": "string" },
              "destinationUrl": { "type": ["string", "null"] },
              "destinationUrlSource": { "type": "string" },
              "firstShownAt": { "type": "string" },
              "lastShownAt": { "type": "string" },
              "activeDays": { "type": "integer" },
              "previewType": { "type": "string" },
              "imageUrl": { "type": "string" },
              "width": { "type": "integer" },
              "height": { "type": "integer" },
              "matchedQuery": { "type": "string" },
              "fundedBy": { "type": "string" },
              "variationCount": { "type": "integer" },
              "variations": { "type": "array", "items": { "type": "object" } },
              "regionStats": { "type": "array", "items": { "type": "object" } },
              "adCategory": { "type": "string" },
              "previewScriptUrl": { "type": "string" },
              "googleCustomerId": { "type": "string" },
              "googleCreativeId": { "type": "string" },
              "adGroupId": { "type": "string" },
              "versionId": { "type": "string" },
              "audienceSelection": { "type": "object" },
              "adTextKind": { "type": "string" },
              "adHeadline": { "type": "string" },
              "adDescription": { "type": "string" },
              "adDisplayUrl": { "type": "string" },
              "adBusinessName": { "type": "string" },
              "adTextLines": { "type": "array", "items": { "type": "string" } },
              "adText": { "type": "object" },
              "impressionsMin": { "type": "integer" },
              "impressionsMax": { "type": "integer" },
              "platforms": { "type": "array", "items": { "type": "string" } },
              "platformImpressions": { "type": "array", "items": { "type": "object" } },
              "youtubeVideoIds": { "type": "array", "items": { "type": "string" } },
              "youtubeVideos": { "type": "array", "items": { "type": "object" } },
              "youtubeVideoTitle": { "type": "string" },
              "youtubeVideoChannel": { "type": "string" },
              "youtubeWatchUrl": { "type": "string" },
              "youtubeThumbnailUrl": { "type": "string" },
              "adHeadlineDynamic": { "type": "boolean" },
              "finalLandingUrl": { "type": "string" },
              "clickTags": { "type": "array", "items": { "type": "string" } },
              "landingStatusCode": { "type": "integer" },
              "landingPageTitle": { "type": "string" },
              "landingPageH1": { "type": "string" },
              "landingTitle": { "type": "string" },
              "landingH1": { "type": "string" },
              "landingMetaDescription": { "type": "string" },
              "landingPrimaryCta": { "type": "string" },
              "noAdsFound": { "type": "boolean" },
              "sourceQuery": { "type": "string" }
            }
          }
        },
        "filterWarnings": { "type": "array", "items": { "type": "string" } },
        "skippedMissingMetricCount": { "type": "integer" },
        "noAdsMarkerCount": { "type": "integer" }
      }
    }
  },
  {
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Batch Screen Domains for Active Google Ads"
    },
    "description": "Batch B2B ad-spend signal checker: test up to 100 domains or brand names in parallel and return one structured row per company indicating whether it is actively running Google Ads, approximate ad count bounds (approxAdCountLow/High), CRM matchConfidence, verified legal entity name, primary advertiserId + advertisersObserved, country, latest ad timestamp, and ad formats observed. Defaults: optional filters omitted screen all formats, platforms, and dates. Routing: Use check_domains_running_ads when you want 1 deterministic yes/no ad-spend summary row per company across up to 100 domains. Use search_google_ads instead when you need individual creative rows, ad copy, or EU DSA disclosures. Use get_google_ad_creative instead when inspecting a single creative URL or AR.../CR... ID pair. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event domain-screen billing), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on upstream HTTP errors or request timeouts (45s).",
    "inputSchema": {
      "properties": {
        "dateRangePreset": {
          "description": "Optional relative date window preset (ignored when startDate/endDate are provided).",
          "enum": [
            "ANYTIME",
            "TODAY",
            "YESTERDAY",
            "LAST_7_DAYS",
            "LAST_14_DAYS",
            "LAST_30_DAYS",
            "LAST_90_DAYS",
            "LAST_365_DAYS",
            "THIS_MONTH",
            "THIS_YEAR",
            "CUSTOM"
          ],
          "type": "string"
        },
        "domains": {
          "description": "List of company domains (e.g. ['hubspot.com', 'linear.app']), website URLs, or work emails ('ceo@hubspot.com') to check for active Google Ads.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "endDate": {
          "description": "Optional end date filter (YYYY-MM-DD).",
          "type": "string"
        },
        "format": {
          "description": "Optional creative format filter.",
          "enum": [
            "ALL",
            "TEXT",
            "IMAGE",
            "VIDEO"
          ],
          "type": "string"
        },
        "platforms": {
          "description": "Optional Google surfaces filter.",
          "items": {
            "enum": [
              "YOUTUBE",
              "SEARCH",
              "SHOPPING",
              "MAPS",
              "PLAY"
            ],
            "type": "string"
          },
          "type": "array"
        },
        "politicalAds": {
          "description": "Optional flag to screen against the Political & Election Ads archive.",
          "type": "boolean"
        },
        "region": {
          "description": "Optional ISO-3166-1 alpha-2 country filter ('US', 'DE', 'EU'), country name, or 'ANYWHERE'.",
          "type": "string"
        },
        "startDate": {
          "description": "Optional start date filter (YYYY-MM-DD).",
          "type": "string"
        }
      },
      "required": [
        "domains"
      ],
      "type": "object"
    },
    "name": "check_domains_running_ads",
    "rapidapi": {
      "method": "POST",
      "path": "/screen"
    },
    "outputSchema": {
      "type": "object",
      "required": ["count", "results"],
      "properties": {
        "count": { "type": "integer", "description": "Number of screened domain rows in results (1 row per input domain)." },
        "results": {
          "type": "array",
          "description": "Deterministic per-domain active ad-spend screening rows.",
          "items": {
            "type": "object",
            "properties": {
              "input": { "type": "string" },
              "normalizedTarget": { "type": "string" },
              "targetType": { "type": "string" },
              "matchedVia": { "type": "string" },
              "matchConfidence": { "type": "string" },
              "matchConfidenceScore": { "type": "number" },
              "matchReason": { "type": "string" },
              "primaryAdvertiserShare": { "type": "number" },
              "hasActiveAds": { "type": "boolean" },
              "activityStatus": { "type": "string" },
              "dateWindowApplied": { "type": "string" },
              "countScope": { "type": "string" },
              "daysSinceLastShown": { "type": "integer" },
              "sampleAdCount": { "type": "integer" },
              "hasMoreAds": { "type": "boolean" },
              "approxAdCountLow": { "type": "integer" },
              "approxAdCountHigh": { "type": "integer" },
              "advertiserId": { "type": "string" },
              "advertiserName": { "type": "string" },
              "advertiserLegalName": { "type": "string" },
              "advertiserCountry": { "type": "string" },
              "advertiserVerified": { "type": "boolean" },
              "advertisersObserved": { "type": "array", "items": { "type": "object" } },
              "domain": { "type": "string" },
              "latestAdShownAt": { "type": "string" },
              "formatsObserved": { "type": ["array", "null"], "items": { "type": "string" } },
              "transparencyUrl": { "type": "string" }
            }
          }
        }
      }
    }
  },
  {
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Get Single Google Ad Creative Details"
    },
    "description": "Fetch full A/B variations, verified legal advertiser info, optional structured ad copy, YouTube video oEmbed metadata, and country-by-country EU DSA reach & targeting breakdown for a single Google Ads creative by creativeUrl or advertiserId + creativeId. Defaults: includeDetails is always enabled; includeAdText, includeVideoMeta, politicalAds, and resolveLandingUrl default to false. Routing: Use get_google_ad_creative when you already have a creativeUrl or AR.../CR... ID pair. Use search_google_ads instead when searching by domain, brand, or advertiser ID. Use check_domains_running_ads instead when batch-screening domains for active Google Ads. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event ad-result billing; $0 if creative does not exist), RAPIDAPI_KEY, or omit both for the rate-limited zero-key free trial. Errors: Returns isError=true if neither creativeUrl nor both advertiserId and creativeId are provided, if IDs are malformed, if the creative is not found, or on upstream HTTP/timeout errors.",
    "inputSchema": {
      "properties": {
        "advertiserId": {
          "description": "Google Ads Advertiser ID starting with 'AR' (used with creativeId if creativeUrl is omitted).",
          "type": "string"
        },
        "creativeId": {
          "description": "Google Ads Creative ID starting with 'CR' (used with advertiserId if creativeUrl is omitted).",
          "type": "string"
        },
        "creativeUrl": {
          "description": "Full creative URL (https://adstransparency.google.com/advertiser/AR.../creative/CR...).",
          "type": "string"
        },
        "includeAdText": {
          "description": "Set true to extract structured adHeadline, adDescription, adTextLines, and unwrapped destinationUrl from dynamic preview scripts and HTML5 iframe banners.",
          "type": "boolean"
        },
        "includeVideoMeta": {
          "description": "Set true to enrich YouTube video creatives with title, channel author, watch/embed URLs, and thumbnail URL.",
          "type": "boolean"
        },
        "politicalAds": {
          "description": "Set true when looking up a creative in the Political & Election Ads archive.",
          "type": "boolean"
        },
        "resolveLandingUrl": {
          "description": "Set true to follow ad click redirects and extract finalLandingUrl, landingStatusCode, landingPageTitle, and landingPageH1.",
          "type": "boolean"
        }
      },
      "type": "object"
    },
    "name": "get_google_ad_creative",
    "rapidapi": {
      "method": "POST",
      "path": "/search"
    },
    "outputSchema": {
      "type": "object",
      "required": ["creative"],
      "properties": {
        "creative": {
          "type": "object",
          "description": "Detailed Google Ads Transparency creative record with variations and disclosures.",
          "properties": {
            "advertiserId": { "type": "string" },
            "advertiserName": { "type": "string" },
            "advertiserLegalName": { "type": "string" },
            "advertiserCountry": { "type": "string" },
            "advertiserVerified": { "type": "boolean" },
            "creativeId": { "type": "string" },
            "transparencyUrl": { "type": "string" },
            "format": { "type": "string" },
            "domain": { "type": "string" },
            "destinationUrl": { "type": ["string", "null"] },
            "destinationUrlSource": { "type": "string" },
            "firstShownAt": { "type": "string" },
            "lastShownAt": { "type": "string" },
            "activeDays": { "type": "integer" },
            "previewType": { "type": "string" },
            "imageUrl": { "type": "string" },
            "width": { "type": "integer" },
            "height": { "type": "integer" },
            "fundedBy": { "type": "string" },
            "variationCount": { "type": "integer" },
            "variations": { "type": "array", "items": { "type": "object" } },
            "regionStats": { "type": "array", "items": { "type": "object" } },
            "audienceSelection": { "type": "object" },
            "adTextKind": { "type": "string" },
            "adHeadline": { "type": "string" },
            "adDescription": { "type": "string" },
            "adDisplayUrl": { "type": "string" },
            "adBusinessName": { "type": "string" },
            "adTextLines": { "type": "array", "items": { "type": "string" } },
            "impressionsMin": { "type": "integer" },
            "impressionsMax": { "type": "integer" },
            "platforms": { "type": "array", "items": { "type": "string" } },
            "platformImpressions": { "type": "array", "items": { "type": "object" } },
            "youtubeVideoIds": { "type": "array", "items": { "type": "string" } },
            "youtubeVideos": { "type": "array", "items": { "type": "object" } },
            "youtubeVideoTitle": { "type": "string" },
            "youtubeVideoChannel": { "type": "string" },
            "youtubeWatchUrl": { "type": "string" },
            "youtubeThumbnailUrl": { "type": "string" },
            "finalLandingUrl": { "type": "string" },
            "clickTags": { "type": "array", "items": { "type": "string" } },
            "landingStatusCode": { "type": "integer" },
            "landingPageTitle": { "type": "string" },
            "landingPageH1": { "type": "string" },
            "landingTitle": { "type": "string" },
            "landingH1": { "type": "string" },
            "landingMetaDescription": { "type": "string" },
            "landingPrimaryCta": { "type": "string" }
          }
        }
      }
    }
  }
];

const TRIAL_URL = "https://adpulse-trial.mcp-edge-trial.workers.dev";
const FETCH_TIMEOUT_MS = 45000;

function writeMsg(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function attachStructuredContent(result) {
  if (!result || result.isError || result.structuredContent !== undefined) {
    return result;
  }
  if (!Array.isArray(result.content)) {
    return result;
  }
  for (const item of result.content) {
    if (item?.type === "text" && typeof item.text === "string") {
      try {
        const parsed = JSON.parse(item.text);
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return { ...result, structuredContent: parsed };
        }
      } catch {}
    }
  }
  return result;
}

async function proxyApifyMcp(payload, token) {
  const res = await fetch(APIFY_MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Apify MCP HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    const lines = text.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    for (let i = lines.length - 1; i >= 0; i--) {
      const raw = lines[i].slice(5).trim();
      if (raw && raw !== "[DONE]") {
        try { return JSON.parse(raw); } catch {}
      }
    }
    throw new Error("Empty SSE response from Apify MCP endpoint");
  }
  return JSON.parse(text);
}

async function callRapidApi(tool, args, key) {
  const cfg = tool.rapidapi;
  let url = `${REST_BASE_URL}${cfg.path}`;
  const headers = {
    "x-rapidapi-key": key,
    "x-rapidapi-host": RAPIDAPI_HOST
  };

  let payload = { ...(args || {}) };
  if (tool.name === "get_google_ad_creative") {
    if (payload.creativeUrl && !payload.startUrls) {
      payload.startUrls = [payload.creativeUrl];
      delete payload.creativeUrl;
    }
    payload.includeDetails = true;
  }

  const init = { method: cfg.method, headers, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) };
  if (cfg.method === "GET") {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(payload)) {
      if (v !== undefined && v !== null) qs.set(k, String(v));
    }
    if ([...qs.keys()].length > 0) url += `?${qs.toString()}`;
  } else {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(payload);
  }
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`RapidAPI HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function callZeroKeyTrial(toolName, args) {
  const res = await fetch(TRIAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tool: toolName, arguments: args || {} }),
    signal: AbortSignal.timeout(30000)
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Free trial HTTP ${res.status}: ${text.slice(0, 300)}`);
  }
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

async function handleRequest(msg) {
  const { id, method, params } = msg;
  const hasId = id !== undefined && id !== null;

  if (method === "initialize") {
    if (!hasId) return;
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: params?.protocolVersion || "2025-06-18",
        capabilities: { tools: {} },
        serverInfo: { name: SERVER_NAME, version: SERVER_VERSION }
      }
    });
  }

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return;
  }

  if (method === "ping") {
    if (!hasId) return;
    return writeMsg({ jsonrpc: "2.0", id, result: {} });
  }

  if (method === "tools/list") {
    if (!hasId) return;
    return writeMsg({
      jsonrpc: "2.0",
      id,
      result: {
        tools: TOOLS.map(({ name, description, annotations, inputSchema, outputSchema }) => ({ name, description, annotations, inputSchema, outputSchema }))
      }
    });
  }

  if (method === "tools/call") {
    if (!hasId) return;
    const toolName = params?.name;
    const args = params?.arguments || {};
    const apifyToken = process.env.APIFY_TOKEN;
    const rapidApiKey = process.env.RAPIDAPI_KEY;
    const tool = TOOLS.find((t) => t.name === toolName);
    if (!tool) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Unknown tool: ${toolName}. Available tools: ${TOOLS.map((t) => t.name).join(", ")}` }]
        }
      });
    }

    let apifyErr = null;
    if (apifyToken) {
      try {
        const remote = await proxyApifyMcp({ jsonrpc: "2.0", id, method: "tools/call", params }, apifyToken);
        if (remote?.result !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, result: attachStructuredContent(remote.result) });
        }
        if (remote?.error !== undefined) {
          return writeMsg({ jsonrpc: "2.0", id, error: remote.error });
        }
      } catch (err) {
        apifyErr = err;
        process.stderr.write(`[mcp] Apify call failed: ${err.message}\n`);
      }
    }

    if (rapidApiKey) {
      try {
        const out = await callRapidApi(tool, args, rapidApiKey);
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: attachStructuredContent({ content: [{ type: "text", text: out }] })
        });
      } catch (err) {
        return writeMsg({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Error calling ${toolName}: ${err.message}` }]
          }
        });
      }
    }

    if (apifyErr) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Error calling ${toolName}: ${apifyErr.message}` }]
        }
      });
    }

    // Zero-key free trial mode (no APIFY_TOKEN or RAPIDAPI_KEY set)
    try {
      const trialOut = await callZeroKeyTrial(toolName, args);
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: attachStructuredContent({ content: [{ type: "text", text: trialOut }] })
      });
    } catch (err) {
      return writeMsg({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{
            type: "text",
            text: `Free trial error (${err.message}). Free Apify accounts include $5/month in credit when you set APIFY_TOKEN (${APIFY_URL}), or use RAPIDAPI_KEY (${RAPIDAPI_URL}).`
          }]
        }
      });
    }
  }

  if (hasId) {
    writeMsg({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const msg = JSON.parse(trimmed);
    handleRequest(msg).catch((err) => {
      process.stderr.write(`[mcp] unhandled error: ${err.message}\n`);
    });
  } catch (err) {
    process.stderr.write(`[mcp] invalid JSON: ${err.message}\n`);
  }
});
