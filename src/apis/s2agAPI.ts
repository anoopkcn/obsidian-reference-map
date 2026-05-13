import _ from 'lodash';
import { requestUrl } from 'obsidian'
import { SEMANTIC_FIELDS, SEMANTIC_SCHOLAR_API_URL } from 'src/constants'
import { Reference } from './s2agTypes';

export const SEMANTIC_SCHOLAR_BATCH_URL = 'https://api.semanticscholar.org/graph/v1/paper/batch'
// Get details for multiple papers at once
const apiKeyHeaders = (apiKey: string) =>
	apiKey ? { 'x-api-key': apiKey } : {}

export const getBatchItems = async (paperIds: string[], debugMode = false, apiKey = ''): Promise<Reference[]> => {
	const data = {
		ids: paperIds,
		fields: SEMANTIC_FIELDS.join(','),
	};

	const response = await requestUrl({
		url: SEMANTIC_SCHOLAR_BATCH_URL,
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			...apiKeyHeaders(apiKey),
		},
		body: JSON.stringify(data),
	});
	if (response.status !== 200) {
		if (debugMode) console.log(`Error ${response.status}`); //TODO: better error handling
		return [];
	}
	return response.json.data;
}


export const getIndexItem = async (paperId: string, debugMode = false, apiKey = ''): Promise<Reference | null> => {
	const url = `${SEMANTIC_SCHOLAR_API_URL}/paper/${paperId}?fields=${SEMANTIC_FIELDS.join(',')}`;
	const response = await requestUrl({ url, headers: apiKeyHeaders(apiKey) });
	if (response.status !== 200) {
		if (debugMode) console.log(`Error ${response.status}`); //TODO: better error handling
		return null;
	}
	return response.json as Reference;
};

export const getReferenceItems = async (paperId: string, limit = 100, debugMode = false, apiKey = ''): Promise<Reference[]> => {
	const url = `${SEMANTIC_SCHOLAR_API_URL}/paper/${paperId}/references?limit=${limit}&fields=${SEMANTIC_FIELDS.join(',')}`;
	const response = await requestUrl({ url, headers: apiKeyHeaders(apiKey) });
	if (response.status !== 200) {
		if (debugMode) console.log(`Error ${response.status}`); //TODO: better error handling
		return [];
	}
	return _.map(response.json.data, 'citedPaper');
};

export const getCitationItems = async (paperId: string, limit = 100, debugMode = false, apiKey = ''): Promise<Reference[]> => {
	const url = `${SEMANTIC_SCHOLAR_API_URL}/paper/${paperId}/citations?limit=${limit}&fields=${SEMANTIC_FIELDS.join(',')}`;
	const response = await requestUrl({ url, headers: apiKeyHeaders(apiKey) });
	if (response.status !== 200) {
		if (debugMode) console.log(`Error ${response.status}`); //TODO: better error handling
		return [];
	}
	return _.map(response.json.data, 'citingPaper');
};

export const getSearchItems = async (
	query: string,
	limit: number,
	debugMode = false,
	apiKey = ''
): Promise<Reference[]> => {
	const url = `${SEMANTIC_SCHOLAR_API_URL}/paper/search?query=${query}&fields=${SEMANTIC_FIELDS.join(',')}&offset=0&limit=${limit}`;
	const response = await requestUrl({ url, headers: apiKeyHeaders(apiKey) });
	if (response.status !== 200) {
		if (debugMode) console.log(`Error ${response.status}`); //TODO: better error handling
		return [];
	}
	return response.json.data;
};