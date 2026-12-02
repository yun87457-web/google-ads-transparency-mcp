# n8n-nodes-adpulse-google-ads

Official n8n community node for **AdPulse** — Google Ads Transparency Center & EU DSA Creative Intelligence API.

## Installation

In n8n, open **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-adpulse-google-ads
```

## Credentials

1. Subscribe to the free Basic plan on RapidAPI (`google-ads-transparency-creative-spy`).
2. In n8n, create an **AdPulse RapidAPI** credential and paste your `x-rapidapi-key`.

## Operations

- **Screen Domains (`POST /screen`)**: Batch check which competitor domains currently run active Google Ads.
- **Search Creatives (`GET /search`)**: Pull active creatives, ad formats, and last-shown timestamps.

## Links

- GitHub & Ready-to-Import n8n Template: https://github.com/yun87457-web/google-ads-transparency-mcp
