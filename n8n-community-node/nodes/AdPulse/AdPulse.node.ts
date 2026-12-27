import type {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

const RAPIDAPI_HOST = 'google-ads-transparency-creative-spy.p.rapidapi.com';
const BASE_URL = `https://${RAPIDAPI_HOST}`;

function parseList(value: unknown): string[] {
	if (typeof value !== 'string') return [];
	return value
		.split(',')
		.map((item) => item.trim())
		.filter((item) => item.length > 0);
}

function formatErrorMessage(error: unknown): string {
	const err = error as { httpCode?: number | string; message?: string };
	const code = Number(err?.httpCode);
	if (code === 401 || code === 403) {
		return 'Authentication failed. Check your RapidAPI key and active subscription to Google Ads Transparency (AdPulse).';
	}
	if (code === 429) {
		return 'Rate limit or monthly quota reached on RapidAPI. Wait briefly or upgrade your plan.';
	}
	return err?.message || 'Google Ads Transparency (AdPulse) request failed';
}

export class AdPulse implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Google Ads Transparency (AdPulse)',
		name: 'adPulse',
		icon: { light: 'file:adpulse.svg', dark: 'file:adpulse.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Search active Google Ads Transparency creatives, ad copy, YouTube metadata, and EU DSA reach',
		defaults: {
			name: 'Google Ads Transparency (AdPulse)',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'adPulseApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Screen Domains',
						value: 'screen',
						action: 'Screen domains for active google ads',
						description: 'Batch check active Google Ads across up to 10 domains',
					},
					{
						name: 'Search Creatives',
						value: 'search',
						action: 'Search active google ads creatives',
						description: 'Fetch active ad creatives, copy, landing URLs, and EU DSA reach',
					},
					{
						name: 'Suggest Advertisers',
						value: 'suggest',
						action: 'Autocomplete advertisers and domains',
						description: 'Look up verified advertiser names and domains in Google Ads Transparency',
					},
				],
				default: 'search',
			},
			{
				displayName: 'Domains',
				name: 'domains',
				type: 'string',
				default: 'shopify.com, hubspot.com',
				required: true,
				description: 'Comma-separated competitor domains to screen (up to 10)',
				displayOptions: {
					show: {
						operation: ['screen'],
					},
				},
			},
			{
				displayName: 'Query or Domain',
				name: 'query',
				type: 'string',
				default: 'shopify.com',
				required: true,
				description: 'Advertiser name or domain to search creatives for',
				displayOptions: {
					show: {
						operation: ['search'],
					},
				},
			},
			{
				displayName: 'Prefix',
				name: 'prefix',
				type: 'string',
				default: 'shopify',
				required: true,
				description: 'Partial advertiser name or domain prefix to autocomplete',
				displayOptions: {
					show: {
						operation: ['suggest'],
					},
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'searchOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['search'],
					},
				},
				options: [
					{
						displayName: 'Ad Text Keyword',
						name: 'adTextKeyword',
						type: 'string',
						default: '',
						description: 'Optional substring filter applied to extracted ad copy',
					},
					{
						displayName: 'Creative Format',
						name: 'format',
						type: 'options',
						options: [
							{ name: 'All Formats', value: 'ALL' },
							{ name: 'Image', value: 'IMAGE' },
							{ name: 'Text', value: 'TEXT' },
							{ name: 'Video', value: 'VIDEO' },
						],
						default: 'ALL',
						description: 'Filter creatives by ad format',
					},
					{
						displayName: 'Date Range Preset',
						name: 'dateRangePreset',
						type: 'options',
						options: [
							{ name: 'Anytime', value: 'ANYTIME' },
							{ name: 'Last 14 Days', value: 'LAST_14_DAYS' },
							{ name: 'Last 30 Days', value: 'LAST_30_DAYS' },
							{ name: 'Last 365 Days', value: 'LAST_365_DAYS' },
							{ name: 'Last 7 Days', value: 'LAST_7_DAYS' },
							{ name: 'Last 90 Days', value: 'LAST_90_DAYS' },
						],
						default: 'LAST_30_DAYS',
						description: 'Rolling recency window for creative searches',
					},
					{
						displayName: 'Include Ad Copy',
						name: 'includeAdText',
						type: 'boolean',
						default: true,
						description: 'Whether to extract structured headlines, descriptions, and clickTag URLs',
					},
					{
						displayName: 'Include EU DSA Details',
						name: 'includeDetails',
						type: 'boolean',
						default: false,
						description: 'Whether to fetch EU DSA reach bounds, targeting, and payer metadata',
					},
					{
						displayName: 'Include Video Metadata',
						name: 'includeVideoMeta',
						type: 'boolean',
						default: false,
						description: 'Whether to enrich YouTube video ads with title, channel, and thumbnail',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 10,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Political Ads Only',
						name: 'politicalAds',
						type: 'boolean',
						default: false,
						description: 'Whether to query political ads instead of commercial ads',
					},
					{
						displayName: 'Region',
						name: 'region',
						type: 'string',
						default: 'ANYWHERE',
						description: 'ISO country code (US, DE, GB), macro (EU, EEA), or ANYWHERE',
					},
					{
						displayName: 'Resolve Landing URL',
						name: 'resolveLandingUrl',
						type: 'boolean',
						default: false,
						description: 'Whether to unwrap final destination landing URLs',
					},
					{
						displayName: 'Sort By',
						name: 'sortBy',
						type: 'options',
						options: [
							{ name: 'Impressions', value: 'IMPRESSIONS' },
							{ name: 'Last Activity Date', value: 'LAST_ACTIVITY_DATE' },
							{ name: 'Revenue', value: 'REVENUE' },
						],
						default: 'LAST_ACTIVITY_DATE',
						description: 'Sort order for returned creatives',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'screenOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['screen'],
					},
				},
				options: [
					{
						displayName: 'Creative Format',
						name: 'format',
						type: 'options',
						options: [
							{ name: 'All Formats', value: 'ALL' },
							{ name: 'Image', value: 'IMAGE' },
							{ name: 'Text', value: 'TEXT' },
							{ name: 'Video', value: 'VIDEO' },
						],
						default: 'ALL',
						description: 'Filter creatives by ad format',
					},
					{
						displayName: 'Date Range Preset',
						name: 'dateRangePreset',
						type: 'options',
						options: [
							{ name: 'Anytime', value: 'ANYTIME' },
							{ name: 'Last 14 Days', value: 'LAST_14_DAYS' },
							{ name: 'Last 30 Days', value: 'LAST_30_DAYS' },
							{ name: 'Last 365 Days', value: 'LAST_365_DAYS' },
							{ name: 'Last 7 Days', value: 'LAST_7_DAYS' },
							{ name: 'Last 90 Days', value: 'LAST_90_DAYS' },
						],
						default: 'LAST_30_DAYS',
						description: 'Rolling recency window for domain screening',
					},
					{
						displayName: 'Political Ads Only',
						name: 'politicalAds',
						type: 'boolean',
						default: false,
						description: 'Whether to query political ads instead of commercial ads',
					},
					{
						displayName: 'Region',
						name: 'region',
						type: 'string',
						default: 'ANYWHERE',
						description: 'ISO country code (US, DE, GB), macro (EU, EEA), or ANYWHERE',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'suggestOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['suggest'],
					},
				},
				options: [
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 10,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of suggestions to return',
					},
					{
						displayName: 'Political Ads Only',
						name: 'politicalAds',
						type: 'boolean',
						default: false,
						description: 'Whether to query political ads instead of commercial ads',
					},
					{
						displayName: 'Region',
						name: 'region',
						type: 'string',
						default: 'ANYWHERE',
						description: 'ISO country code (US, DE, GB), macro (EU, EEA), or ANYWHERE',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const operation = this.getNodeParameter('operation', i) as string;
				const body: IDataObject = {};
				let path = '/search';

				switch (operation) {
					case 'search': {
						path = '/search';
						const opts = this.getNodeParameter('searchOptions', i, {}) as IDataObject;
						body.query = (this.getNodeParameter('query', i) as string).trim();
						const region = typeof opts.region === 'string' ? opts.region.trim() : '';
						if (region.length > 0 && region.toUpperCase() !== 'ANYWHERE') body.region = region;
						body.format = String(opts.format ?? 'ALL');
						body.dateRangePreset = String(opts.dateRangePreset ?? 'LAST_30_DAYS');
						body.sortBy = String(opts.sortBy ?? 'LAST_ACTIVITY_DATE');
						body.maxResults = Number(opts.maxResults ?? 10);
						body.includeAdText = opts.includeAdText ?? true;
						body.includeVideoMeta = opts.includeVideoMeta ?? false;
						body.includeDetails = opts.includeDetails ?? false;
						body.resolveLandingUrl = opts.resolveLandingUrl ?? false;
						body.politicalAds = opts.politicalAds ?? false;
						const adTextKeyword =
							typeof opts.adTextKeyword === 'string' ? opts.adTextKeyword.trim() : '';
						if (adTextKeyword.length > 0) body.adTextKeyword = adTextKeyword;
						break;
					}
					case 'screen': {
						path = '/screen';
						const opts = this.getNodeParameter('screenOptions', i, {}) as IDataObject;
						body.domains = parseList(this.getNodeParameter('domains', i) as string);
						const region = typeof opts.region === 'string' ? opts.region.trim() : '';
						if (region.length > 0 && region.toUpperCase() !== 'ANYWHERE') body.region = region;
						body.format = String(opts.format ?? 'ALL');
						body.dateRangePreset = String(opts.dateRangePreset ?? 'LAST_30_DAYS');
						body.politicalAds = opts.politicalAds ?? false;
						break;
					}
					case 'suggest': {
						path = '/suggest';
						const opts = this.getNodeParameter('suggestOptions', i, {}) as IDataObject;
						const prefix = (this.getNodeParameter('prefix', i) as string).trim();
						body.prefix = prefix;
						body.query = prefix;
						const region = typeof opts.region === 'string' ? opts.region.trim() : '';
						if (region.length > 0 && region.toUpperCase() !== 'ANYWHERE') body.region = region;
						body.politicalAds = opts.politicalAds ?? false;
						body.maxResults = Number(opts.maxResults ?? 10);
						break;
					}
					default:
						throw new NodeOperationError(this.getNode(), `Unsupported operation: ${operation}`, {
							itemIndex: i,
						});
				}

				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'adPulseApi',
					{
						method: 'POST',
						url: `${BASE_URL}${path}`,
						body,
						headers: {
							'x-rapidapi-host': RAPIDAPI_HOST,
							'Content-Type': 'application/json',
						},
						json: true,
					},
				)) as IDataObject | IDataObject[];

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(response),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: formatErrorMessage(error) },
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), formatErrorMessage(error), {
					itemIndex: i,
				});
			}
		}

		return [returnData];
	}
}
