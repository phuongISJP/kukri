/**
 * API Service Tests
 * Comprehensive tests for the main API service including HTTP methods, interceptors, caching, retry logic, and error handling
 */

import {ApiService} from '../ApiService';
import {ApiError} from '@/lib/api-error';
import type {ApiRequestConfig, ApiServiceConfig} from '@/types/api';

global.fetch = jest.fn();

describe('ApiService', () => {
  let service: ApiService;
  let mockFetch: jest.MockedFunction<typeof fetch>;
  let baseConfig: ApiServiceConfig;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();

    mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

    baseConfig = {
      baseURL: 'https://api.example.com',
      environment: 'test',
      timeout: {
        request: 30000,
        response: 30000,
      },
      retry: {
        retries: 3,
        retryDelay: 1000,
        retryCondition: (error) => error.isRetryable || false,
        exponentialBackoff: true,
        maxRetryDelay: 10000,
      },
      logging: {
        enabled: false,
        logRequests: false,
        logResponses: false,
        logErrors: false,
        logLevel: 'info',
      },
      cache: {
        enabled: false,
        ttl: 300000,
        maxSize: 100,
      },
    };

    service = new ApiService(baseConfig);


    mockFetch.mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      headers: new Headers({ 'content-type': 'application/json' }),
      json: async () => ({ success: true }),
      text: async () => 'text response',
      blob: async () => new Blob(['blob data']),
      arrayBuffer: async () => new ArrayBuffer(8),
      formData: async () => new FormData(),
    } as Response);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('constructor', () => {
    it('SHOULD create ApiService instance WHEN valid config is provided WHEN condition is met', () => {
      // when
      const newService = new ApiService(baseConfig);

      // then
      expect(newService).toBeInstanceOf(ApiService);
      expect(newService.getConfig()).toBeDefined();
    });

    it('SHOULD merge config with defaults WHEN partial config is provided WHEN condition is met', () => {
      // given
      const minimalConfig: ApiServiceConfig = {
        baseURL: 'https://api.test.com',
        environment: 'development',
      };

      // when
      const newService = new ApiService(minimalConfig);
      const config = newService.getConfig();

      // then
      expect(config.timeout).toBeDefined();
      expect(config.retry).toBeDefined();
      expect(config.logging).toBeDefined();
    });

    it('SHOULD setup default interceptors WHEN instance is created WHEN condition is met', () => {
      // given
      const interceptorSpy = jest.spyOn(ApiService.prototype as any, 'setupDefaultInterceptors');

      // when
      const newService = new ApiService(baseConfig);

      // then - interceptors should be added
      const stats = newService.getStats();
      expect(stats.interceptorStats.totalInterceptors).toBeGreaterThan(0);
    });
  });

  describe('HTTP methods', () => {
    describe('get', () => {
      it('SHOULD make GET request WHEN get is called WHEN condition is met', async () => {
        // when
        await service.get('/api/users');
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users'),
          expect.objectContaining({ method: 'GET' })
        );
      });

      it('SHOULD return response data WHEN GET request succeeds WHEN condition is met', async () => {
        // given
        mockFetch.mockResolvedValueOnce({
          ok: true,
          status: 200,
          statusText: 'OK',
          headers: new Headers(),
          json: async () => ({ users: ['user1', 'user2'] }),
        } as Response);

        // when
        const response = await service.get('/api/users');
        jest.runAllTimers();

        // then
        expect(response.status).toBe(200);
        expect(response.data).toEqual({ users: ['user1', 'user2'] });
      });

      it('SHOULD pass query params WHEN get is called with params WHEN condition is met', async () => {
        // when
        await service.get('/api/users', { params: { page: 1, limit: 10 } });
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('page=1'),
          expect.anything()
        );
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('limit=10'),
          expect.anything()
        );
      });

      it('SHOULD merge headers WHEN get is called with custom headers WHEN condition is met', async () => {
        // when
        await service.get('/api/users', { headers: { 'X-Custom': 'value' } });
        jest.runAllTimers();

        // then
        const fetchCall = mockFetch.mock.calls[0];
        const fetchOptions = fetchCall[1] as RequestInit;
        expect(fetchOptions.headers).toMatchObject({ 'X-Custom': 'value' });
      });
    });

    describe('post', () => {
      it('SHOULD make POST request WHEN post is called WHEN condition is met', async () => {
        // given
        const data = { name: 'John' };

        // when
        await service.post('/api/users', data);
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users'),
          expect.objectContaining({
            method: 'POST',
            body: JSON.stringify(data),
          })
        );
      });

      it('SHOULD send JSON body WHEN post is called with object data WHEN condition is met', async () => {
        // given
        const data = { id: 1, name: 'Test', items: [1, 2, 3] };

        // when
        await service.post('/api/create', data);
        jest.runAllTimers();

        // then
        const fetchCall = mockFetch.mock.calls[0];
        const fetchOptions = fetchCall[1] as RequestInit;
        expect(fetchOptions.body).toBe(JSON.stringify(data));
      });

      it('SHOULD send string body WHEN post is called with string data WHEN condition is met', async () => {
        // given
        const data = 'raw string data';

        // when
        await service.post('/api/create', data);
        jest.runAllTimers();

        // then
        const fetchCall = mockFetch.mock.calls[0];
        const fetchOptions = fetchCall[1] as RequestInit;
        expect(fetchOptions.body).toBe(data);
      });

      it('SHOULD return response data WHEN POST request succeeds WHEN condition is met', async () => {
        // given
        mockFetch.mockResolvedValueOnce({
          ok: true,
          status: 201,
          statusText: 'Created',
          headers: new Headers(),
          json: async () => ({ id: 123, created: true }),
        } as Response);

        // when
        const response = await service.post('/api/users', { name: 'John' });
        jest.runAllTimers();

        // then
        expect(response.status).toBe(201);
        expect(response.data).toEqual({ id: 123, created: true });
      });
    });

    describe('put', () => {
      it('SHOULD make PUT request WHEN put is called WHEN condition is met', async () => {
        // given
        const data = { id: 1, name: 'Updated' };

        // when
        await service.put('/api/users/1', data);
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users/1'),
          expect.objectContaining({
            method: 'PUT',
            body: JSON.stringify(data),
          })
        );
      });
    });

    describe('patch', () => {
      it('SHOULD make PATCH request WHEN patch is called WHEN condition is met', async () => {
        // given
        const data = { name: 'Patched' };

        // when
        await service.patch('/api/users/1', data);
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users/1'),
          expect.objectContaining({
            method: 'PATCH',
            body: JSON.stringify(data),
          })
        );
      });
    });

    describe('delete', () => {
      it('SHOULD make DELETE request WHEN delete is called WHEN condition is met', async () => {
        // when
        await service.delete('/api/users/1');
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users/1'),
          expect.objectContaining({ method: 'DELETE' })
        );
      });

      it('SHOULD not include body WHEN delete is called WHEN condition is met', async () => {
        // when
        await service.delete('/api/users/1');
        jest.runAllTimers();

        // then
        const fetchCall = mockFetch.mock.calls[0];
        const fetchOptions = fetchCall[1] as RequestInit;
        expect(fetchOptions.body).toBeUndefined();
      });
    });

    describe('head', () => {
      it('SHOULD make HEAD request WHEN head is called WHEN condition is met', async () => {
        // when
        await service.head('/api/users/1');
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users/1'),
          expect.objectContaining({ method: 'HEAD' })
        );
      });
    });

    describe('options', () => {
      it('SHOULD make OPTIONS request WHEN options is called WHEN condition is met', async () => {
        // when
        await service.options('/api/users');
        jest.runAllTimers();

        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users'),
          expect.objectContaining({ method: 'OPTIONS' })
        );
      });
    });
  });

  describe('request', () => {
    it('SHOULD make request with custom config WHEN request is called WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET',
        url: '/api/test',
        headers: { 'X-Test': 'value' },
      };

      // when
      await service.request(config);
      jest.runAllTimers();

      // then
      expect(mockFetch).toHaveBeenCalled();
    });

    it('SHOULD generate correlation ID WHEN request is made WHEN condition is met', async () => {
      // when
      await service.get('/api/test');
      jest.runAllTimers();

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['X-Correlation-ID']).toBeDefined();
      expect(typeof headers['X-Correlation-ID']).toBe('string');
    });

    it('SHOULD handle correlation ID generation WHEN request is made WHEN condition is met', async () => {
      // when
      await service.get('/api/test');
      jest.runAllTimers();

      // then

      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['X-Correlation-ID']).toMatch(/^\d+-[a-z0-9]+$/);
    });

    it('SHOULD remove request from queue WHEN request completes WHEN condition is met', async () => {
      // when
      await service.get('/api/test');
      jest.runAllTimers();

      // then
      const stats = service.getStats();
      expect(stats.pendingRequests).toBe(0);
    });
  });

  describe('caching', () => {
    beforeEach(() => {

      service.setConfig({
        cache: {
          enabled: true,
          ttl: 300000,
          maxSize: 100,
        },
      });
    });

    it('SHOULD cache GET responses WHEN cache is enabled WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        json: async () => ({ cached: true }),
      } as Response);

      // when - first call should hit the API
      const response1 = await service.get('/api/cached');
      jest.runAllTimers();


      const response2 = await service.get('/api/cached');

      // then
      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(response1.data).toEqual(response2.data);
    });

    it('SHOULD not cache POST requests WHEN cache is enabled WHEN condition is met', async () => {
      // when
      await service.post('/api/test', { data: 'test' });
      jest.runAllTimers();
      await service.post('/api/test', { data: 'test' });
      jest.runAllTimers();

      // then - should make two requests
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });

    it('SHOULD clear cache WHEN clearCache is called WHEN condition is met', async () => {
      // given
      await service.get('/api/cached');
      jest.runAllTimers();
      expect(service.getCacheSize()).toBeGreaterThan(0);

      // when
      service.clearCache();

      // then
      expect(service.getCacheSize()).toBe(0);
    });

    it('SHOULD return cache size WHEN getCacheSize is called WHEN condition is met', async () => {
      // given
      await service.get('/api/test1');
      jest.runAllTimers();
      await service.get('/api/test2');
      jest.runAllTimers();

      // when
      const size = service.getCacheSize();

      // then
      expect(size).toBe(2);
    });
  });

  describe('authentication', () => {
    it('SHOULD add bearer token WHEN auth is configured with token WHEN condition is met', async () => {
      // given
      service.setAuthToken('test-token-123');

      // when
      await service.get('/api/protected');
      jest.runAllTimers();

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['Authorization']).toBe('Bearer test-token-123');
    });

    it('SHOULD clear auth token WHEN clearAuthToken is called WHEN condition is met', async () => {
      // given
      service.setAuthToken('test-token');
      await service.get('/api/test');
      jest.runAllTimers();
      mockFetch.mockClear();

      // when
      service.clearAuthToken();
      await service.get('/api/test');
      jest.runAllTimers();

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['Authorization']).toBeUndefined();
    });

    it('SHOULD refresh auth token WHEN refreshAuthToken is called WHEN condition is met', async () => {
      // given
      const onTokenRefresh = jest.fn();
      service.setConfig({
        auth: {
          type: 'bearer',
          tokenRefreshUrl: '/api/refresh',
          refreshToken: 'refresh-token',
          onTokenRefresh,
        },
      });
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        json: async () => ({ token: 'new-token-123' }),
      } as Response);

      // when
      await service.refreshAuthToken();
      jest.runAllTimers();

      // then
      expect(onTokenRefresh).toHaveBeenCalledWith('new-token-123');
      expect(service.getConfig().auth?.token).toBe('new-token-123');
    });

    it('SHOULD handle accessToken field WHEN refreshing token WHEN condition is met', async () => {
      // given
      service.setConfig({
        auth: {
          type: 'bearer',
          tokenRefreshUrl: '/api/refresh',
          refreshToken: 'refresh-token',
        },
      });
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        json: async () => ({ accessToken: 'new-access-token' }),
      } as Response);

      // when
      await service.refreshAuthToken();
      jest.runAllTimers();

      // then
      expect(service.getConfig().auth?.token).toBe('new-access-token');
    });

    it('SHOULD throw error WHEN token refresh is not configured WHEN condition is met', async () => {
      // when/then
      await expect(service.refreshAuthToken()).rejects.toThrow('Token refresh not configured');
    });

    it('SHOULD handle token refresh errors WHEN refresh fails WHEN condition is met', async () => {
      // given
      const noRetryService = new ApiService({
        ...baseConfig,
        retry: { retries: 0, retryDelay: 0, retryCondition: () => false },
      });
      const onAuthError = jest.fn();
      noRetryService.setConfig({
        auth: {
          type: 'bearer',
          tokenRefreshUrl: '/api/refresh',
          refreshToken: 'refresh-token',
          onAuthError,
        },
      });
      mockFetch.mockRejectedValueOnce(new Error('Refresh failed'));

      // when/then
      try {
        await noRetryService.refreshAuthToken();
      } catch (error) {
        expect(onAuthError).toHaveBeenCalled();
      }
    }, 10000);

    it('SHOULD use basic auth WHEN auth type is basic WHEN condition is met', async () => {
      // given
      const serviceWithBasicAuth = new ApiService({
        ...baseConfig,
        auth: {
          type: 'basic',
          username: 'testuser',
          password: 'testpass',
        },
      });

      // when
      await serviceWithBasicAuth.get('/api/test');
      jest.runAllTimers();

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['Authorization']).toContain('Basic');
      expect(headers['Authorization']).toBe(`Basic ${btoa('testuser:testpass')}`);
    });

    it('SHOULD use custom auth header WHEN customAuthHeader is provided WHEN condition is met', async () => {
      // given
      const customAuthHeader = jest.fn().mockResolvedValue({ 'X-Custom-Auth': 'custom-value' });
      const serviceWithCustomAuth = new ApiService({
        ...baseConfig,
        auth: {
          type: 'custom',
          customAuthHeader,
        },
      });

      // when
      await serviceWithCustomAuth.get('/api/test');
      jest.runAllTimers();

      // then
      expect(customAuthHeader).toHaveBeenCalled();
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['X-Custom-Auth']).toBe('custom-value');
    });
  });

  describe('error handling', () => {
    it('SHOULD throw ApiError WHEN request fails WHEN condition is met', async () => {
      // given
      const noRetryService = new ApiService({
        ...baseConfig,
        retry: { retries: 0, retryDelay: 0, retryCondition: () => false },
      });
      mockFetch.mockRejectedValueOnce(new Error('Network error'));

      // when/then
      await expect(noRetryService.get('/api/test')).rejects.toThrow();
    }, 10000);

    it('SHOULD throw ApiError for non-2xx status WHEN validateStatus fails WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        headers: new Headers(),
        json: async () => ({ error: 'Not found' }),
      } as Response);

      // when/then
      await expect(service.get('/api/missing')).rejects.toThrow();
    }, 10000);

    it('SHOULD validate response status WHEN validateStatus is configured WHEN condition is met', async () => {
      // given
      const customService = new ApiService({
        ...baseConfig,
        validateStatus: (status) => status >= 200 && status < 400,
      });
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 302,
        statusText: 'Found',
        headers: new Headers(),
        json: async () => ({ redirected: true }),
      } as Response);

      // when
      const response = await customService.get('/api/redirect');

      // then - 302 should be valid with custom validateStatus
      expect(response.status).toBe(302);
      expect(response.data).toEqual({ redirected: true });
    }, 10000);

    it('SHOULD check isRetryableError WHEN isRetryableError is called WHEN condition is met', () => {
      // given
      const retryableError = new ApiError('Server Error', 500);
      const nonRetryableError = new ApiError('Bad Request', 400);

      // when
      const isRetryable1 = service.isRetryableError(retryableError);
      const isRetryable2 = service.isRetryableError(nonRetryableError);

      // then
      expect(isRetryable1).toBe(true);
      expect(isRetryable2).toBe(false);
    });
  });

  describe('retry logic', () => {
    it('SHOULD have retry configuration WHEN service is created WHEN condition is met', () => {
      // when
      const config = service.getConfig();

      // then
      expect(config.retry).toBeDefined();
      expect(config.retry?.retries).toBe(3);
      expect(config.retry?.retryDelay).toBe(1000);
      expect(config.retry?.exponentialBackoff).toBe(true);
    });

    it('SHOULD check retry condition WHEN shouldRetry is evaluated WHEN condition is met', () => {
      // given
      const retryableError = new ApiError('Server Error', 500);
      retryableError.retryCount = 0;

      // when
      const shouldRetry = service.isRetryableError(retryableError);

      // then
      expect(shouldRetry).toBe(true);
    });

    it('SHOULD not retry non-retryable errors WHEN error is 4xx WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        headers: new Headers(),
        json: async () => ({ error: 'Bad request' }),
      } as Response);

      // when/then
      await expect(service.get('/api/test')).rejects.toThrow();

      expect(mockFetch).toHaveBeenCalledTimes(1);
    }, 10000);
  });

  describe('response types', () => {
    it('SHOULD return JSON response WHEN responseType is json WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        json: async () => ({ type: 'json' }),
      } as Response);

      // when
      const response = await service.get('/api/test', { responseType: 'json' });
      jest.runAllTimers();

      // then
      expect(response.data).toEqual({ type: 'json' });
    });

    it('SHOULD return text response WHEN responseType is text WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        text: async () => 'plain text response',
      } as Response);

      // when
      const response = await service.get('/api/test', { responseType: 'text' });
      jest.runAllTimers();

      // then
      expect(response.data).toBe('plain text response');
    });

    it('SHOULD return blob response WHEN responseType is blob WHEN condition is met', async () => {
      // given
      const mockBlob = new Blob(['blob data']);
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        blob: async () => mockBlob,
      } as Response);

      // when
      const response = await service.get('/api/test', { responseType: 'blob' });
      jest.runAllTimers();

      // then
      expect(response.data).toBe(mockBlob);
    });

    it('SHOULD return arrayBuffer response WHEN responseType is arrayBuffer WHEN condition is met', async () => {
      // given
      const mockBuffer = new ArrayBuffer(16);
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        arrayBuffer: async () => mockBuffer,
      } as Response);

      // when
      const response = await service.get('/api/test', { responseType: 'arrayBuffer' });
      jest.runAllTimers();

      // then
      expect(response.data).toBe(mockBuffer);
    });

    it('SHOULD return formData response WHEN responseType is formData WHEN condition is met', async () => {
      // given
      const mockFormData = new FormData();
      mockFormData.append('key', 'value');
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        formData: async () => mockFormData,
      } as Response);

      // when
      const response = await service.get('/api/test', { responseType: 'formData' });
      jest.runAllTimers();

      // then
      expect(response.data).toBe(mockFormData);
    });

    it('SHOULD default to JSON WHEN responseType is not specified WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        json: async () => ({ default: 'json' }),
      } as Response);

      // when
      const response = await service.get('/api/test');
      jest.runAllTimers();

      // then
      expect(response.data).toEqual({ default: 'json' });
    });
  });

  describe('transformers', () => {
    it('SHOULD transform request data WHEN transformRequest is configured WHEN condition is met', async () => {
      // given
      const transformRequest = jest.fn((data, headers) => {
        return JSON.stringify({ transformed: true, original: data });
      });
      const serviceWithTransform = new ApiService({
        ...baseConfig,
        transformRequest,
      });

      // when
      await serviceWithTransform.post('/api/test', { data: 'original' });
      jest.runAllTimers();

      // then
      expect(transformRequest).toHaveBeenCalledWith(
        { data: 'original' },
        expect.any(Object)
      );
    });

    it('SHOULD transform response data WHEN transformResponse is configured WHEN condition is met', async () => {
      // given
      const transformResponse = jest.fn((data) => ({
        ...data,
        transformed: true,
      }));
      const serviceWithTransform = new ApiService({
        ...baseConfig,
        transformResponse,
      });
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        json: async () => ({ original: true }),
      } as Response);

      // when
      const response = await serviceWithTransform.get('/api/test');
      jest.runAllTimers();

      // then
      expect(transformResponse).toHaveBeenCalledWith({ original: true });
      expect(response.data).toEqual({ original: true, transformed: true });
    });
  });

  describe('interceptors', () => {
    it('SHOULD add request interceptor WHEN addRequestInterceptor is called WHEN condition is met', () => {
      // given
      const interceptor = jest.fn((config) => config);

      // when
      const id = service.addRequestInterceptor({ onFulfilled: interceptor });

      // then
      expect(id).toBeDefined();
      expect(typeof id).toBe('string');
    });

    it('SHOULD remove request interceptor WHEN removeRequestInterceptor is called WHEN condition is met', () => {
      // given
      const id = service.addRequestInterceptor({ onFulfilled: (c) => c });

      // when
      const removed = service.removeRequestInterceptor(id);

      // then
      expect(removed).toBe(true);
    });

    it('SHOULD add response interceptor WHEN addResponseInterceptor is called WHEN condition is met', () => {
      // given
      const interceptor = jest.fn((response) => response);

      // when
      const id = service.addResponseInterceptor({ onFulfilled: interceptor });

      // then
      expect(id).toBeDefined();
      expect(typeof id).toBe('string');
    });

    it('SHOULD remove response interceptor WHEN removeResponseInterceptor is called WHEN condition is met', () => {
      // given
      const id = service.addResponseInterceptor({ onFulfilled: (r) => r });

      // when
      const removed = service.removeResponseInterceptor(id);

      // then
      expect(removed).toBe(true);
    });

    it('SHOULD clear all interceptors WHEN clearInterceptors is called WHEN condition is met', () => {
      // given
      service.addRequestInterceptor({ onFulfilled: (c) => c });
      service.addRequestInterceptor({ onFulfilled: (c) => c });
      service.addResponseInterceptor({ onFulfilled: (r) => r });
      const statsBefore = service.getStats();
      expect(statsBefore.interceptorStats.totalInterceptors).toBeGreaterThan(3);

      // when
      service.clearInterceptors();

      // then
      const stats = service.getStats();

      expect(stats.interceptorStats.totalInterceptors).toBe(0);
    });
  });

  describe('configuration', () => {
    it('SHOULD update config WHEN setConfig is called WHEN condition is met', () => {
      // given
      const newConfig = { baseURL: 'https://new-api.example.com' };

      // when
      service.setConfig(newConfig);

      // then
      const config = service.getConfig();
      expect(config.baseURL).toBe('https://new-api.example.com');
    });

    it('SHOULD return config copy WHEN getConfig is called WHEN condition is met', () => {
      // when
      const config1 = service.getConfig();
      const config2 = service.getConfig();

      // then
      expect(config1).not.toBe(config2);
      expect(config1).toEqual(config2);
    });

    it('SHOULD update cache config WHEN setConfig is called with cache WHEN condition is met', () => {
      // given
      const cacheConfig = { enabled: true, ttl: 60000, maxSize: 100 };

      // when
      service.setConfig({ cache: cacheConfig });

      // then
      const stats = service.getStats();
      expect(stats.cacheStats.enabled).toBe(true);
      expect(stats.cacheStats.ttl).toBe(60000);
    });

    it('SHOULD update logger config WHEN setConfig is called with logging WHEN condition is met', () => {
      // given
      const loggingConfig = { 
        enabled: true, 
        logRequests: true,
        logResponses: true,
        logErrors: true,
        logLevel: 'debug' as const 
      };

      // when
      service.setConfig({ logging: loggingConfig });

      // then
      const config = service.getConfig();
      expect(config.logging?.enabled).toBe(true);
      expect(config.logging?.logLevel).toBe('debug');
    });
  });

  describe('URL building', () => {
    it('SHOULD build URL with baseURL WHEN getUri is called WHEN condition is met', () => {
      // when
      const uri = service.getUri({ url: '/api/test' });

      // then
      expect(uri).toBe('https://api.example.com/api/test');
    });

    it('SHOULD build URL with query params WHEN getUri is called with params WHEN condition is met', () => {
      // when
      const uri = service.getUri({
        url: '/api/test',
        params: { page: 1, limit: 10, filter: 'active' },
      });

      // then
      expect(uri).toContain('page=1');
      expect(uri).toContain('limit=10');
      expect(uri).toContain('filter=active');
    });

    it('SHOULD handle existing query params WHEN getUri is called WHEN condition is met', () => {
      // when
      const uri = service.getUri({
        url: '/api/test?existing=value',
        params: { new: 'param' },
      });

      // then
      expect(uri).toContain('existing=value');
      expect(uri).toContain('new=param');
      expect(uri).toContain('&');
    });

    it('SHOULD skip null and undefined params WHEN building URL WHEN condition is met', () => {
      // when
      const uri = service.getUri({
        url: '/api/test',
        params: { valid: 'value', nullParam: null, undefinedParam: undefined },
      });

      // then
      expect(uri).toContain('valid=value');
      expect(uri).not.toContain('nullParam');
      expect(uri).not.toContain('undefinedParam');
    });
  });

  describe('request cancellation', () => {
    it('SHOULD create cancel token WHEN createCancelToken is called WHEN condition is met', () => {
      // when
      const token = service.createCancelToken();

      // then
      expect(token).toBeInstanceOf(AbortController);
      expect(token.signal).toBeDefined();
    });

    it('SHOULD clear request queue WHEN cancelAllRequests is called WHEN condition is met', () => {
      // when
      service.cancelAllRequests();

      // then
      const stats = service.getStats();
      expect(stats.pendingRequests).toBe(0);
    });

    it('SHOULD use custom abort signal WHEN provided in config WHEN condition is met', async () => {
      // given
      const customController = new AbortController();

      // when
      await service.get('/api/test', { signal: customController.signal });

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      expect(fetchOptions.signal).toBe(customController.signal);
    }, 10000);
  });

  describe('credentials', () => {
    it('SHOULD set withCredentials WHEN configured WHEN condition is met', async () => {
      // given
      const serviceWithCredentials = new ApiService({
        ...baseConfig,
        withCredentials: true,
      });

      // when
      await serviceWithCredentials.get('/api/test');
      jest.runAllTimers();

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      expect(fetchOptions.credentials).toBe('include');
    });

    it('SHOULD use same-origin credentials WHEN withCredentials is false WHEN condition is met', async () => {
      // when
      await service.get('/api/test');
      jest.runAllTimers();

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      expect(fetchOptions.credentials).toBe('same-origin');
    });
  });

  describe('getStats', () => {
    it('SHOULD return service statistics WHEN getStats is called WHEN condition is met', () => {
      // when
      const stats = service.getStats();

      // then
      expect(stats).toHaveProperty('pendingRequests');
      expect(stats).toHaveProperty('cacheStats');
      expect(stats).toHaveProperty('interceptorStats');
      expect(stats).toHaveProperty('config');
      expect(stats.config.baseURL).toBe('https://api.example.com');
      expect(stats.config.environment).toBe('test');
    });

    it('SHOULD show enabled features WHEN getStats is called WHEN condition is met', () => {
      // when
      const stats = service.getStats();

      // then
      expect(stats.config).toMatchObject({
        retryEnabled: true,
        cacheEnabled: false,
        loggingEnabled: false,
      });
    });
  });

  describe('edge cases', () => {
    it('SHOULD handle empty response body WHEN response has no content WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 204,
        statusText: 'No Content',
        headers: new Headers(),
        json: async () => null,
      } as Response);

      // when
      const response = await service.get('/api/test');
      jest.runAllTimers();

      // then
      expect(response.status).toBe(204);
      expect(response.data).toBeNull();
    });

    it('SHOULD handle very large payloads WHEN sending data WHEN condition is met', async () => {
      // given
      const largeData = { items: Array.from({ length: 10000 }, (_, i) => ({ id: i })) };

      // when
      await service.post('/api/bulk', largeData);
      jest.runAllTimers();

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      expect(fetchOptions.body).toBe(JSON.stringify(largeData));
    });

    it('SHOULD handle concurrent requests WHEN multiple calls are made WHEN condition is met', async () => {
      // given
      mockFetch.mockResolvedValue({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: new Headers(),
        json: async () => ({ success: true }),
      } as Response);

      // when
      await Promise.all([
        service.get('/api/test1'),
        service.get('/api/test2'),
        service.post('/api/test3', { data: 'test' }),
      ]);
      jest.runAllTimers();

      // then
      expect(mockFetch).toHaveBeenCalledTimes(3);
    });

    it('SHOULD parse response headers WHEN response includes headers WHEN condition is met', async () => {
      // given
      const headers = new Headers();
      headers.set('x-custom', 'value');
      headers.set('content-type', 'application/json');
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        statusText: 'OK',
        headers,
        json: async () => ({}),
      } as Response);

      // when
      const response = await service.get('/api/test');
      jest.runAllTimers();

      // then
      expect(response.headers['x-custom']).toBe('value');
      expect(response.headers['content-type']).toBe('application/json');
    });

    it('SHOULD handle request without URL WHEN only baseURL is set WHEN condition is met', async () => {
      // when
      await service.get('');
      jest.runAllTimers();

      // then
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com',
        expect.anything()
      );
    });

    it('SHOULD handle numeric parameter values WHEN building URL WHEN condition is met', async () => {
      // when
      await service.get('/api/test', { params: { id: 123, count: 0, page: 1 } });
      jest.runAllTimers();

      // then
      const url = mockFetch.mock.calls[0][0] as string;
      expect(url).toContain('id=123');
      expect(url).toContain('count=0');
      expect(url).toContain('page=1');
    });

    it('SHOULD handle boolean parameter values WHEN building URL WHEN condition is met', async () => {
      // when
      await service.get('/api/test', { params: { active: true, archived: false } });
      jest.runAllTimers();

      // then
      const url = mockFetch.mock.calls[0][0] as string;
      expect(url).toContain('active=true');
      expect(url).toContain('archived=false');
    });
  });
});
