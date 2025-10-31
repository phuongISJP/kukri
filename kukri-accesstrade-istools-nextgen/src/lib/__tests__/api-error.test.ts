/**
 * API Error Tests
 * Tests ApiError class including retry logic, error creation, and JSON serialization
 */

import {ApiError} from '../api-error';
import type {ApiRequestConfig, ApiResponse} from '@/types/api';

describe('ApiError', () => {
  describe('constructor', () => {
    it('SHOULD create ApiError with message and status WHEN constructor is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Test error', 500, 'Internal Server Error');

      // then
      expect(error).toBeInstanceOf(ApiError);
      expect(error).toBeInstanceOf(Error);
      expect(error.name).toBe('ApiError');
      expect(error.message).toBe('Test error');
      expect(error.status).toBe(500);
      expect(error.statusText).toBe('Internal Server Error');
      expect(error.timestamp).toBeDefined();
    });

    it('SHOULD set correlation ID from response headers WHEN x-correlation-id exists WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: {},
        status: 500,
        statusText: 'Error',
        headers: { 'x-correlation-id': 'test-correlation-id' },
        config: {},
      };

      // when
      const error = new ApiError('Error', 500, 'Error', {}, null, response);

      // then
      expect(error.correlationId).toBe('test-correlation-id');
    });

    it('SHOULD set correlation ID from response headers WHEN X-Correlation-ID exists WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: {},
        status: 500,
        statusText: 'Error',
        headers: { 'X-Correlation-ID': 'test-correlation-id-upper' },
        config: {},
      };

      // when
      const error = new ApiError('Error', 500, 'Error', {}, null, response);

      // then
      expect(error.correlationId).toBe('test-correlation-id-upper');
    });

    it('SHOULD set isRetryable based on status code WHEN status is 5xx WHEN condition is met', () => {
      // when
      const error500 = new ApiError('Error', 500);
      const error502 = new ApiError('Error', 502);
      const error503 = new ApiError('Error', 503);
      const error504 = new ApiError('Error', 504);
      const error429 = new ApiError('Error', 429);
      const error599 = new ApiError('Error', 599);

      // then
      expect(error500.isRetryable).toBe(false);
      expect(error502.isRetryable).toBe(true);
      expect(error503.isRetryable).toBe(true);
      expect(error504.isRetryable).toBe(true);
      expect(error429.isRetryable).toBe(true);
      expect(error599.isRetryable).toBe(false);
    });

    it('SHOULD set isRetryable to false WHEN status is 4xx WHEN condition is met', () => {
      // when
      const error400 = new ApiError('Error', 400);
      const error404 = new ApiError('Error', 404);
      const error422 = new ApiError('Error', 422);

      // then
      expect(error400.isRetryable).toBe(false);
      expect(error404.isRetryable).toBe(false);
      expect(error422.isRetryable).toBe(false);
    });

    it('SHOULD set isRetryable to true WHEN status is undefined WHEN condition is met', () => {
      // when
      const error = new ApiError('Network error');

      // then
      expect(error.isRetryable).toBe(true);
    });

    it('SHOULD store config and request details WHEN provided WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'POST' as const,
        url: '/api/test',
        data: { test: 'data' },
      };
      const request = { url: '/api/test', method: 'POST' as const };

      // when
      const error = new ApiError('Error', 500, 'Error', config, request);

      // then
      expect(error.config).toEqual(config);
      expect(error.request).toEqual(request);
    });

    it('SHOULD store response details WHEN provided WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: { error: 'details' },
        status: 500,
        statusText: 'Error',
        headers: { 'content-type': 'application/json' },
        config: {},
      };

      // when
      const error = new ApiError('Error', 500, 'Error', {}, null, response);

      // then
      expect(error.response).toEqual(response);
    });

    it('SHOULD set timestamp WHEN error is created WHEN condition is met', () => {
      // given
      const before = Date.now();

      // when
      const error = new ApiError('Error');
      const after = Date.now();

      // then
      expect(error.timestamp).toBeGreaterThanOrEqual(before);
      expect(error.timestamp).toBeLessThanOrEqual(after);
    });
  });

  describe('checkIfRetryable', () => {
    it('SHOULD return false for status 500 WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Error', 500);

      // then
      // 500 Internal Server Error is NOT retryable (application error)
      expect(error.isRetryable).toBe(false);
    });

    it('SHOULD return true for status 503 WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Error', 503);

      // then
      expect(error.isRetryable).toBe(true);
    });

    it('SHOULD return false for status 400 WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Error', 400);

      // then
      expect(error.isRetryable).toBe(false);
    });

    it('SHOULD return false for status 403 WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Error', 403);

      // then
      expect(error.isRetryable).toBe(false);
    });

    it('SHOULD return false for status 404 WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Error', 404);

      // then
      expect(error.isRetryable).toBe(false);
    });

    it('SHOULD return true for no status WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Network error');

      // then
      expect(error.isRetryable).toBe(true);
    });

    it('SHOULD return false for status 200 WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Unexpected success', 200);

      // then
      expect(error.isRetryable).toBe(false);
    });

    it('SHOULD return false for status 301 WHEN checkIfRetryable is called WHEN condition is met', () => {
      // when
      const error = new ApiError('Redirect', 301);

      // then
      expect(error.isRetryable).toBe(false);
    });
  });

  describe('toJSON', () => {
    it('SHOULD serialize error to JSON WHEN toJSON is called WHEN condition is met', () => {
      // given
      const error = new ApiError('Test error', 500, 'Internal Server Error');
      error.code = 'TEST_CODE';
      error.correlationId = 'test-123';
      error.retryCount = 2;

      // when
      const json = error.toJSON();

      // then
      expect(json).toEqual({
        name: 'ApiError',
        message: 'Test error',
        status: 500,
        statusText: 'Internal Server Error',
        code: 'TEST_CODE',
        correlationId: 'test-123',
        isRetryable: false,
        retryCount: 2,
        timestamp: error.timestamp,
        config: undefined,
        response: {
          data: undefined,
          status: undefined,
          headers: undefined,
        },
        stack: error.stack,
      });
    });

    it('SHOULD include response data WHEN response exists WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: { error: 'Server error' },
        status: 500,
        statusText: 'Error',
        headers: { 'content-type': 'application/json' },
        config: {},
      };
      const error = new ApiError('Error', 500, 'Error', {}, null, response);

      // when
      const json = error.toJSON();

      // then
      expect(json.response).toEqual({
        data: { error: 'Server error' },
        status: 500,
        headers: { 'content-type': 'application/json' },
      });
    });

    it('SHOULD include config WHEN config exists WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'POST' as const,
        url: '/api/test',
        data: { test: 'data' },
      };
      const error = new ApiError('Error', 500, 'Error', config);

      // when
      const json = error.toJSON();

      // then
      expect(json.config).toEqual(config);
    });

    it('SHOULD include stack trace WHEN error has stack WHEN condition is met', () => {
      // given
      const error = new ApiError('Error', 500);

      // when
      const json = error.toJSON();

      // then
      expect(json.stack).toBeDefined();
      expect(typeof json.stack).toBe('string');
    });
  });

  describe('create', () => {
    it('SHOULD return same instance WHEN error is already ApiError WHEN condition is met', () => {
      // given
      const originalError = new ApiError('Original error', 500);

      // when
      const result = ApiError.create(originalError);

      // then
      expect(result).toBe(originalError);
    });

    it('SHOULD create ApiError from error with response WHEN response exists WHEN condition is met', () => {
      // given
      const errorWithResponse = {
        message: 'Request failed',
        response: {
          data: { error: 'Server error' },
          status: 500,
          statusText: 'Internal Server Error',
          headers: { 'content-type': 'application/json' },
          config: { method: 'POST' as const, url: '/api/test' },
        },
      };

      // when
      const result = ApiError.create(errorWithResponse);

      // then
      expect(result).toBeInstanceOf(ApiError);
      expect(result.message).toBe('Request failed');
      expect(result.status).toBe(500);
      expect(result.statusText).toBe('Internal Server Error');
      expect(result.response?.data).toEqual({ error: 'Server error' });
    });

    it('SHOULD create ApiError from error without response WHEN response missing WHEN condition is met', () => {
      // given
      const simpleError = {
        message: 'Network error',
      };

      // when
      const result = ApiError.create(simpleError);

      // then
      expect(result).toBeInstanceOf(ApiError);
      expect(result.message).toBe('Network error');
      expect(result.response).toBeUndefined();
    });

    it('SHOULD use default message WHEN error has no message WHEN condition is met', () => {
      // given
      const errorWithoutMessage = {};

      // when
      const result = ApiError.create(errorWithoutMessage);

      // then
      expect(result.message).toBe('An unexpected error occurred');
    });

    it('SHOULD set code WHEN error has code property WHEN condition is met', () => {
      // given
      const errorWithCode = {
        message: 'Error',
        code: 'NETWORK_ERROR',
      };

      // when
      const result = ApiError.create(errorWithCode);

      // then
      expect(result.code).toBe('NETWORK_ERROR');
    });

    it('SHOULD set request WHEN error has request property WHEN condition is met', () => {
      // given
      const errorWithRequest = {
        message: 'Error',
        request: { url: '/api/test', method: 'GET' as const },
      };

      // when
      const result = ApiError.create(errorWithRequest);

      // then
      expect(result.request).toEqual({ url: '/api/test', method: 'GET' as const });
    });

    it('SHOULD use provided config WHEN config is passed WHEN condition is met', () => {
      // given
      const error = { message: 'Error' };
      const config: ApiRequestConfig = {
        method: 'POST' as const,
        url: '/api/submit',
        data: { test: 'data' },
      };

      // when
      const result = ApiError.create(error, config);

      // then
      expect(result.config).toEqual(config);
    });

    it('SHOULD create ApiError from string WHEN error is string WHEN condition is met', () => {
      // given
      const errorString = 'Simple error string';

      // when
      const result = ApiError.create(errorString);

      // then
      expect(result).toBeInstanceOf(ApiError);
      expect(result.message).toBe('An unexpected error occurred');
    });

    it('SHOULD create ApiError from null WHEN error is null WHEN condition is met', () => {
      // given
      const nullError = null;

      // when
      const result = ApiError.create(nullError);

      // then
      expect(result).toBeInstanceOf(ApiError);
      expect(result.message).toBe('An unexpected error occurred');
    });

    it('SHOULD create ApiError from undefined WHEN error is undefined WHEN condition is met', () => {
      // given
      const undefinedError = undefined;

      // when
      const result = ApiError.create(undefinedError);

      // then
      expect(result).toBeInstanceOf(ApiError);
      expect(result.message).toBe('An unexpected error occurred');
    });

    it('SHOULD handle response without config WHEN response.config is missing WHEN condition is met', () => {
      // given
      const errorWithResponse = {
        message: 'Request failed',
        response: {
          data: { error: 'Server error' },
          status: 500,
          statusText: 'Internal Server Error',
          headers: {},

        },
      };

      // when
      const result = ApiError.create(errorWithResponse);

      // then
      expect(result).toBeInstanceOf(ApiError);
      expect(result.response?.config).toBeUndefined();
    });

    it('SHOULD prefer response.config over provided config WHEN response.config exists WHEN condition is met', () => {
      // given
      const responseConfig = { method: 'GET' as const, url: '/api/response' };
      const providedConfig = { method: 'POST' as const, url: '/api/provided' };
      const errorWithResponse = {
        message: 'Error',
        response: {
          data: {},
          status: 500,
          statusText: 'Error',
          headers: {},
          config: responseConfig,
        },
      };

      // when
      const result = ApiError.create(errorWithResponse, providedConfig);

      // then
      expect(result.response?.config).toEqual(responseConfig);
    });
  });

  describe('edge cases', () => {
    it('SHOULD handle error with circular reference WHEN creating from object WHEN condition is met', () => {
      // given
      const circular: { self?: unknown; message: string } = { message: 'Circular error' };
      circular.self = circular;

      // when/then
      expect(() => ApiError.create(circular)).not.toThrow();
      const result = ApiError.create(circular);
      expect(result).toBeInstanceOf(ApiError);
    });

    it('SHOULD handle very large error objects WHEN creating WHEN condition is met', () => {
      // given
      const largeError = {
        message: 'Large error',
        data: Array.from({ length: 10000 }, (_, i) => ({ id: i, value: `item-${i}` })),
      };

      // when/then
      expect(() => ApiError.create(largeError)).not.toThrow();
    });

    it('SHOULD preserve prototype chain WHEN creating ApiError WHEN condition is met', () => {
      // given
      const error = new ApiError('Test', 500);

      // when/then
      expect(error instanceof Error).toBe(true);
      expect(error instanceof ApiError).toBe(true);
      expect(Object.getPrototypeOf(error)).toBe(ApiError.prototype);
    });

    it('SHOULD handle error without status text WHEN creating WHEN condition is met', () => {
      // when
      const error = new ApiError('Error', 500);

      // then
      expect(error.statusText).toBeUndefined();
    });

    it('SHOULD handle status 0 WHEN network error occurs WHEN condition is met', () => {
      // when
      const error = new ApiError('Network error', 0);

      // then
      expect(error.status).toBe(0);

      expect(error.isRetryable).toBe(true);
    });

    it('SHOULD be JSON.stringify-able WHEN error is created WHEN condition is met', () => {
      // given
      const error = new ApiError('Test error', 500);

      // when/then
      expect(() => JSON.stringify(error)).not.toThrow();
      const json = JSON.parse(JSON.stringify(error));
      expect(json.message).toBe('Test error');
      expect(json.status).toBe(500);
    });

    it('SHOULD maintain retryCount WHEN manually set WHEN condition is met', () => {
      // given
      const error = new ApiError('Error', 500);

      // when
      error.retryCount = 3;

      // then
      expect(error.retryCount).toBe(3);
      expect(error.toJSON().retryCount).toBe(3);
    });

    it('SHOULD handle complex response data WHEN creating error WHEN condition is met', () => {
      // given
      const complexResponse: ApiResponse = {
        data: {
          errors: [
            { field: 'email', message: 'Invalid email' },
            { field: 'password', message: 'Too short' },
          ],
          meta: { timestamp: Date.now() },
        },
        status: 422,
        statusText: 'Unprocessable Entity',
        headers: { 'content-type': 'application/json' },
        config: {},
      };

      // when
      const error = new ApiError('Validation failed', 422, 'Unprocessable Entity', {}, null, complexResponse);

      // then
      expect(error.response?.data).toEqual(complexResponse.data);
      expect(error.isRetryable).toBe(false);
    });

    it('SHOULD handle error from fetch API WHEN creating WHEN condition is met', () => {
      // given
      const fetchError = new Error('Failed to fetch');
      fetchError.name = 'TypeError';

      // when
      const result = ApiError.create(fetchError);

      // then
      expect(result).toBeInstanceOf(ApiError);
      expect(result.message).toBe('Failed to fetch');
    });

    it('SHOULD handle timeout errors WHEN status is undefined WHEN condition is met', () => {
      // when
      const error = new ApiError('Request timeout');

      // then
      expect(error.status).toBeUndefined();
      expect(error.isRetryable).toBe(true);
    });
  });

  describe('extractErrorMessage', () => {
    it('SHOULD extract original message WHEN error has message property', () => {
      // given
      const error = { message: 'Original error message' };
      const response: ApiResponse = {
        data: { errorMessage: 'API error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Original error message');
    });

    it('SHOULD extract errorMessage from response WHEN no original message', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { errorMessage: 'API error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('API error message');
    });

    it('SHOULD extract message from response WHEN errorMessage not available', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { message: 'API message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('API message');
    });

    it('SHOULD extract error from response WHEN message not available', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { error: 'API error' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('API error');
    });

    it('SHOULD extract string response data WHEN object data not available', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: 'String error message',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('String error message');
    });

    it('SHOULD return fallback message WHEN no data available', () => {
      // given
      const error = { message: '' };

      // when
      const result = ApiError['extractErrorMessage'](error);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle empty string response data WHEN response data is empty', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: '',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle null response data WHEN response data is null', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: null,
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle non-object response data WHEN response data is not object', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: 123,
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle error with null message WHEN error message is null', () => {
      // given
      const error = { message: null };

      // when
      const result = ApiError['extractErrorMessage'](error);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle error with undefined message WHEN error message is undefined', () => {
      // given
      const error = {};

      // when
      const result = ApiError['extractErrorMessage'](error);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle error with whitespace message WHEN error message is whitespace', () => {
      // given
      const error = { message: '   ' };

      // when
      const result = ApiError['extractErrorMessage'](error);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle response data with whitespace strings WHEN response data has whitespace', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { errorMessage: '   ', message: '   ', error: '   ' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });
  });

  describe('extractErrorMessage', () => {
    it('SHOULD extract original message WHEN error has message property', () => {
      // given
      const error = { message: 'Original error message' };
      const response: ApiResponse = {
        data: { errorMessage: 'Response error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Original error message');
    });

    it('SHOULD extract errorMessage from response WHEN no original message', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { errorMessage: 'Response error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Response error message');
    });

    it('SHOULD extract message from response WHEN errorMessage not available', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { message: 'Response message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Response message');
    });

    it('SHOULD extract error from response WHEN message not available', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { error: 'Response error' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Response error');
    });

    it('SHOULD extract string response data WHEN object data not available', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: 'String error message',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('String error message');
    });

    it('SHOULD return fallback message WHEN no data available', () => {
      // given
      const error = { message: '' };

      // when
      const result = ApiError['extractErrorMessage'](error);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle empty string response data WHEN response data is empty', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: '',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle null response data WHEN response data is null', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: null,
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle non-object response data WHEN response data is not object', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: 123,
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle error with null message WHEN error message is null', () => {
      // given
      const error = { message: null };
      const response: ApiResponse = {
        data: { errorMessage: 'Response error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Response error message');
    });

    it('SHOULD handle error with undefined message WHEN error message is undefined', () => {
      // given
      const error = { message: undefined };
      const response: ApiResponse = {
        data: { errorMessage: 'Response error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Response error message');
    });

    it('SHOULD handle error with whitespace message WHEN error message is whitespace', () => {
      // given
      const error = { message: '   ' };
      const response: ApiResponse = {
        data: { errorMessage: 'Response error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('Response error message');
    });

    it('SHOULD handle response data with whitespace strings WHEN response data has whitespace', () => {
      // given
      const error = { message: '' };
      const response: ApiResponse = {
        data: { errorMessage: '   ', message: '   ', error: '   ' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = ApiError['extractErrorMessage'](error, response);

      // then
      expect(result).toBe('An unexpected error occurred');
    });
  });

  describe('integration scenarios', () => {
    it('SHOULD create complete error object for 500 error WHEN server fails WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'POST' as const,
        url: '/api/submit',
        headers: { 'Content-Type': 'application/json' },
        data: { name: 'test' },
      };
      const response: ApiResponse = {
        data: { error: 'Internal server error', code: 'SERVER_ERROR' },
        status: 500,
        statusText: 'Internal Server Error',
        headers: { 'content-type': 'application/json', 'x-correlation-id': 'abc-123' },
        config,
      };

      // when
      const error = new ApiError('Server error occurred', 500, 'Internal Server Error', config, {}, response);

      // then
      expect(error.message).toBe('Server error occurred');
      expect(error.status).toBe(500);
      expect(error.isRetryable).toBe(false); // 500 is not retryable - only 502/503/504/429 or no status
      expect(error.correlationId).toBe('abc-123');
      expect(error.config).toEqual(config);
      expect(error.response).toEqual(response);
    });

    it('SHOULD create error for 401 unauthorized WHEN authentication fails WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET' as const,
        url: '/api/protected',
        headers: { 'Authorization': 'Bearer invalid-token' },
      };
      const response: ApiResponse = {
        data: { error: 'Unauthorized' },
        status: 401,
        statusText: 'Unauthorized',
        headers: {},
        config,
      };

      // when
      const error = new ApiError('Authentication failed', 401, 'Unauthorized', config, {}, response);

      // then
      expect(error.status).toBe(401);
      expect(error.isRetryable).toBe(false);
    });

    it('SHOULD create error for network failure WHEN connection is lost WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET' as const,
        url: '/api/data',
      };

      // when
      const error = new ApiError('Network request failed', undefined, undefined, config);

      // then
      expect(error.message).toBe('Network request failed');
      expect(error.status).toBeUndefined();
      expect(error.isRetryable).toBe(true);
    });
  });
});
