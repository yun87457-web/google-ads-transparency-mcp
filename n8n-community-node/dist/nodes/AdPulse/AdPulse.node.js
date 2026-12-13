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
                  "default": 10,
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
            },
            {
                  "displayName": "Region",
                  "name": "searchRegion",
                  "type": "string",
                  "default": "ANYWHERE",
                  "description": "ISO country code (US, DE, KR, GB), macro (EU, EEA, EEA+TR), or ANYWHERE",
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
                              "property": "region"
                        }
                  }
            },
            {
                  "displayName": "Creative Format",
                  "name": "format",
                  "type": "options",
                  "options": [
                        { "name": "All Formats", "value": "ALL" },
                        { "name": "Text", "value": "TEXT" },
                        { "name": "Image", "value": "IMAGE" },
                        { "name": "Video", "value": "VIDEO" }
                  ],
                  "default": "ALL",
                  "description": "Filter by Google Ads creative format",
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
                              "property": "format"
                        }
                  }
            },
            {
                  "displayName": "Date Range Preset",
                  "name": "dateRangePreset",
                  "type": "options",
                  "options": [
                        { "name": "Anytime", "value": "ANYTIME" },
                        { "name": "Last 7 Days", "value": "LAST_7_DAYS" },
                        { "name": "Last 14 Days", "value": "LAST_14_DAYS" },
                        { "name": "Last 30 Days", "value": "LAST_30_DAYS" },
                        { "name": "Last 90 Days", "value": "LAST_90_DAYS" }
                  ],
                  "default": "LAST_30_DAYS",
                  "description": "Rolling recency window for creative searches",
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
                              "property": "dateRangePreset"
                        }
                  }
            },
            {
                  "displayName": "Include Ad Copy & Landing URLs",
                  "name": "includeAdText",
                  "type": "boolean",
                  "default": true,
                  "description": "Extract structured adHeadline, adDescription, HTML5 clickTag and unwrapped destinationUrl",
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
                              "property": "includeAdText"
                        }
                  }
            },
            {
                  "displayName": "Include YouTube Video Metadata",
                  "name": "includeVideoMeta",
                  "type": "boolean",
                  "default": false,
                  "description": "Enrich YouTube video creatives with oEmbed title, channel author, and thumbnail URL",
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
                              "property": "includeVideoMeta"
                        }
                  }
            },
            {
                  "displayName": "Include EU DSA Reach & Details",
                  "name": "includeDetails",
                  "type": "boolean",
                  "default": false,
                  "description": "Fetch A/B variations, EU DSA impression bounds, audience targeting, and fundedBy payer",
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
                              "property": "includeDetails"
                        }
                  }
            }
      ]
};
  }
}

module.exports = { AdPulse };
