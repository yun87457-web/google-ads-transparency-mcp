import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

const RAPIDAPI_HOST = 'google-ads-transparency-creative-spy.p.rapidapi.com';

export class AdPulseApi implements ICredentialType {
	name = 'adPulseApi';

	displayName = 'Google Ads Transparency (AdPulse) API';

	icon: Icon = { light: 'file:adpulse.svg', dark: 'file:adpulse.dark.svg' };

	documentationUrl = 'https://rapidapi.com/HYunLe/api/google-ads-transparency-creative-spy';

	properties: INodeProperties[] = [
		{
			displayName: 'RapidAPI Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your RapidAPI key subscribed to Google Ads Transparency (AdPulse). The free plan includes monthly trial calls.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-rapidapi-key': '={{$credentials.apiKey}}',
				'x-rapidapi-host': RAPIDAPI_HOST,
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: `https://${RAPIDAPI_HOST}`,
			url: '/suggest',
			method: 'GET',
			qs: {
				query: 'shopify',
				maxResults: 1,
			},
		},
	};
}
