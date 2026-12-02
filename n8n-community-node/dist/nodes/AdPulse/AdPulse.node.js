"use strict";

class AdPulse {
  constructor() {
    this.description = {
      "displayName": "AdPulse",
      "name": "adPulse",
      "icon": "file:adpulse.svg",
      "group": [
            "transform"
      ],
      "version": 1,
      "subtitle": "={{$parameter[\"operation\"]}}",
      "description": "Screen competitor domains for active Google Ads and fetch creatives & EU DSA reach",
      "defaults": {
            "name": "AdPulse"
      },
      "inputs": [
            "main"
      ],
      "outputs": [
            "main"
      ],
      "credentials": [
            {
                  "name": "adPulseApi",
                  "required": true
            }
      ],
      "requestDefaults": {
            "baseURL": "https://google-ads-transparency-creative-spy.p.rapidapi.com",
            "headers": {
                  "x-rapidapi-host": "google-ads-transparency-creative-spy.p.rapidapi.com",
                  "Content-Type": "application/json"
            }
      },
      "properties": [
            {
                  "displayName": "Operation",
                  "name": "operation",
                  "type": "options",
                  "noDataExpression": true,
                  "options": [
                        {
                              "name": "Screen Domains",
                              "value": "screen",
                              "action": "Screen domains for active Google Ads",
                              "description": "Batch check active Google Ads across domains via POST /screen"
                        },
                        {
                              "name": "Search Creatives",
                              "value": "search",
                              "action": "Search active Google Ads creatives",
                              "description": "Fetch top active ad creatives for a domain via GET /search"
                        }
                  ],
                  "default": "screen"
            },
            {
                  "displayName": "Domains (Comma-Separated)",
                  "name": "domains",
                  "type": "string",
                  "default": "shopify.com, hubspot.com",
                  "required": true,
                  "description": "Comma-separated competitor domains to screen",
                  "displayOptions": {
                        "show": {
                              "operation": [
                                    "screen"
                              ]
                        }
                  },
                  "routing": {
                        "request": {
                              "method": "POST",
                              "url": "/screen"
                        },
                        "send": {
                              "type": "body",
                              "property": "domains",
                              "value": "={{ $value.split(',').map(s => s.trim()).filter(Boolean) }}"
                        }
                  }
            },
            {
                  "displayName": "Region",
                  "name": "region",
                  "type": "string",
                  "default": "ALL",
                  "description": "Region code (e.g., ALL, US, DE)",
                  "displayOptions": {
                        "show": {
                              "operation": [
                                    "screen"
                              ]
                        }
                  },
                  "routing": {
                        "send": {
                              "type": "body",
                              "property": "region"
                        }
                  }
            },
            {
                  "displayName": "Query / Domain",
                  "name": "query",
                  "type": "string",
                  "default": "shopify.com",
                  "required": true,
                  "description": "Domain or advertiser name to search creatives for",
                  "displayOptions": {
                        "show": {
                              "operation": [
                                    "search"
                              ]
                        }
                  },
                  "routing": {
                        "request": {
                              "method": "GET",
                              "url": "/search"
                        },
                        "send": {
                              "type": "query",
                              "property": "query"
                        }
                  }
            },
            {
                  "displayName": "Max Results",
                  "name": "maxResults",
                  "type": "number",
                  "default": 5,
                  "description": "Maximum number of creatives to return",
                  "displayOptions": {
                        "show": {
                              "operation": [
                                    "search"
                              ]
                        }
                  },
                  "routing": {
                        "send": {
                              "type": "query",
                              "property": "maxResults"
                        }
                  }
            }
      ]
};
  }
}

module.exports = { AdPulse };
