import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsRuntimeSagemaker implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Runtime Sagemaker',
		name: 'N8nDevAmazonawsRuntimeSagemaker',
		icon: { light: 'file:./amazonaws-runtime-sagemaker.png', dark: 'file:./amazonaws-runtime-sagemaker.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Amazon SageMaker runtime API.',
		defaults: { name: 'Amazonaws Runtime Sagemaker' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsRuntimeSagemakerApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
