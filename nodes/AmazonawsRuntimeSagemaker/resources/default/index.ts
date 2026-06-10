import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Invoke Endpoint",
					"value": "Invoke Endpoint",
					"action": "Invoke Endpoint",
					"description": "<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint. </p> <p>For an overview of Amazon SageMaker, see <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works.html\">How It Works</a>. </p> <p>Amazon SageMaker strips all POST headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax. </p> <p>Calls to <code>InvokeEndpoint</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html\">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p> <p>A customer's model containers must respond to requests within 60 seconds. The model itself can have a maximum processing time of 60 seconds before responding to invocations. If your model is going to take 50-60 seconds of processing time, the SDK socket timeout should be set to be 70 seconds.</p> <note> <p>Endpoints are scoped to an individual account, and are not public. The URL does not contain the account ID, but Amazon SageMaker determines the account ID from the authentication token that is supplied by the caller.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/endpoints/{{$parameter[\"EndpointName\"]}}/invocations"
						}
					}
				},
				{
					"name": "Invoke Endpoint Async",
					"value": "Invoke Endpoint Async",
					"action": "Invoke Endpoint Async",
					"description": "<p>After you deploy a model into production using Amazon SageMaker hosting services, your client applications use this API to get inferences from the model hosted at the specified endpoint in an asynchronous manner.</p> <p>Inference requests sent to this API are enqueued for asynchronous processing. The processing of the inference request may or may not complete before you receive a response from this API. The response from this API will not contain the result of the inference request but contain information about where you can locate it.</p> <p>Amazon SageMaker strips all <code>POST</code> headers except those supported by the API. Amazon SageMaker might add additional headers. You should not rely on the behavior of headers outside those enumerated in the request syntax.</p> <p>Calls to <code>InvokeEndpointAsync</code> are authenticated by using Amazon Web Services Signature Version 4. For information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/API/sig-v4-authenticating-requests.html\">Authenticating Requests (Amazon Web Services Signature Version 4)</a> in the <i>Amazon S3 API Reference</i>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/endpoints/{{$parameter[\"EndpointName\"]}}/async-invocations#X-Amzn-SageMaker-InputLocation"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /endpoints/{EndpointName}/invocations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Name",
			"name": "EndpointName",
			"required": true,
			"description": "The name of the endpoint that you specified when you created the endpoint using the <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/API_CreateEndpoint.html\">CreateEndpoint</a> API. ",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"description": "The MIME type of the input data in the request body.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"description": "The desired MIME type of the inference in the response.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Custom Attributes",
			"name": "X-Amzn-SageMaker-Custom-Attributes",
			"description": "<p>Provides additional information about a request for an inference submitted to a model hosted at an Amazon SageMaker endpoint. The information is an opaque value that is forwarded verbatim. You could use this value, for example, to provide an ID that you can use to track a request or to provide other metadata that a service endpoint was programmed to process. The value must consist of no more than 1024 visible US-ASCII characters as specified in <a href=\"https://tools.ietf.org/html/rfc7230#section-3.2.6\">Section 3.3.6. Field Value Components</a> of the Hypertext Transfer Protocol (HTTP/1.1). </p> <p>The code in your model is responsible for setting or updating any custom attributes in the response. If your code does not set this value in the response, an empty value is returned. For example, if a custom attribute represents the trace ID, your model can prepend the custom attribute with <code>Trace ID:</code> in your post-processing function.</p> <p>This feature is currently supported in the Amazon Web Services SDKs but not in the Amazon SageMaker Python SDK.</p>",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Custom-Attributes": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Target Model",
			"name": "X-Amzn-SageMaker-Target-Model",
			"description": "The model to request for inference when invoking a multi-model endpoint.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Target-Model": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Target Variant",
			"name": "X-Amzn-SageMaker-Target-Variant",
			"description": "<p>Specify the production variant to send the inference request to when invoking an endpoint that is running two or more variants. Note that this parameter overrides the default behavior for the endpoint, which is to distribute the invocation traffic based on the variant weights.</p> <p>For information about how to use variant targeting to perform a/b testing, see <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/model-ab-testing.html\">Test models in production</a> </p>",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Target-Variant": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Target Container Hostname",
			"name": "X-Amzn-SageMaker-Target-Container-Hostname",
			"description": "If the endpoint hosts multiple containers and is configured to use direct invocation, this parameter specifies the host name of the container to invoke.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Target-Container-Hostname": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Inference ID",
			"name": "X-Amzn-SageMaker-Inference-Id",
			"description": "If you provide a value, it is added to the captured data when you enable data capture on the endpoint. For information about data capture, see <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-capture.html\">Capture Data</a>.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Inference-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Enable Explanations",
			"name": "X-Amzn-SageMaker-Enable-Explanations",
			"description": "An optional JMESPath expression used to override the <code>EnableExplanations</code> parameter of the <code>ClarifyExplainerConfig</code> API. See the <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-online-explainability-create-endpoint.html#clarify-online-explainability-create-endpoint-enable\">EnableExplanations</a> section in the developer guide for more information. ",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Enable-Explanations": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Body",
			"name": "Body",
			"type": "string",
			"default": "",
			"description": "<p>Provides input data, in the format specified in the <code>ContentType</code> request header. Amazon SageMaker passes all of the data in the body to the model. </p> <p>For information about the format of the request body, see <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/cdf-inference.html\">Common Data Formats-Inference</a>.</p>",
			"routing": {
				"send": {
					"property": "Body",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint"
					]
				}
			}
		},
		{
			"displayName": "POST /endpoints/{EndpointName}/async-invocations#X-Amzn-SageMaker-InputLocation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "Endpoint Name",
			"name": "EndpointName",
			"required": true,
			"description": "The name of the endpoint that you specified when you created the endpoint using the <a href=\"https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateEndpoint.html\"> <code>CreateEndpoint</code> </a> API.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Content Type",
			"name": "X-Amzn-SageMaker-Content-Type",
			"description": "The MIME type of the input data in the request body.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Accept",
			"name": "X-Amzn-SageMaker-Accept",
			"description": "The desired MIME type of the inference in the response.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Custom Attributes",
			"name": "X-Amzn-SageMaker-Custom-Attributes",
			"description": "<p>Provides additional information about a request for an inference submitted to a model hosted at an Amazon SageMaker endpoint. The information is an opaque value that is forwarded verbatim. You could use this value, for example, to provide an ID that you can use to track a request or to provide other metadata that a service endpoint was programmed to process. The value must consist of no more than 1024 visible US-ASCII characters as specified in <a href=\"https://datatracker.ietf.org/doc/html/rfc7230#section-3.2.6\">Section 3.3.6. Field Value Components</a> of the Hypertext Transfer Protocol (HTTP/1.1). </p> <p>The code in your model is responsible for setting or updating any custom attributes in the response. If your code does not set this value in the response, an empty value is returned. For example, if a custom attribute represents the trace ID, your model can prepend the custom attribute with <code>Trace ID</code>: in your post-processing function. </p> <p>This feature is currently supported in the Amazon Web Services SDKs but not in the Amazon SageMaker Python SDK. </p>",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Custom-Attributes": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Inference ID",
			"name": "X-Amzn-SageMaker-Inference-Id",
			"description": "The identifier for the inference request. Amazon SageMaker will generate an identifier for you if none is specified. ",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-Inference-Id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Input Location",
			"name": "X-Amzn-SageMaker-InputLocation",
			"required": true,
			"description": "The Amazon S3 URI where the inference request payload is stored.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-InputLocation": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Request TTL Seconds",
			"name": "X-Amzn-SageMaker-RequestTTLSeconds",
			"description": "Maximum age in seconds a request can be in the queue before it is marked as expired. The default is 6 hours, or 21,600 seconds.",
			"default": 0,
			"type": "number",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-RequestTTLSeconds": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "X Amzn Sage Maker Invocation Timeout Seconds",
			"name": "X-Amzn-SageMaker-InvocationTimeoutSeconds",
			"description": "Maximum amount of time in seconds a request can be processed before it is marked as expired. The default is 15 minutes, or 900 seconds.",
			"default": 0,
			"type": "number",
			"routing": {
				"request": {
					"headers": {
						"X-Amzn-SageMaker-InvocationTimeoutSeconds": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Invoke Endpoint Async"
					]
				}
			}
		},
];
