"use strict";

class AdPulseApi {
  constructor() {
    this.name = "adPulseApi";
    this.displayName = "AdPulse RapidAPI";
    this.documentationUrl = "https://github.com/yun87457-web/google-ads-transparency-mcp";
    this.properties = [
      {
        displayName: "RapidAPI Key",
        name: "apiKey",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
      },
    ];
    this.authenticate = {
      type: "generic",
      properties: {
        headers: {
          "x-rapidapi-key": "={$credentials.apiKey}",
        },
      },
    };
  }
}

module.exports = { AdPulseApi };
