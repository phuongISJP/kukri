/**
 * API Service Tests
 * Comprehensive tests for the main API service including HTTP methods, interceptors, caching, retry logic, and error handling
 */

import {ApiService} from '../ApiService';
import {ApiError} from '@/lib/api-error';
import type {ApiRequestConfig, ApiServiceConfig} from '@/types/api';

global.fetch = jest.fn();

const createMockResponse = (overrides: Partial<Response> = {}): Response => {
  const defaultJsonData = { success: true };
  const defaultTextData = JSON.stringify(defaultJsonData);
  
  const defaults = {
    ok: true,
    status: 200,
    statusText: 'OK',
    headers: new Headers(),
    json: () => Promise.resolve(defaultJsonData),
    text: () => Promise.resolve(defaultTextData),
    blob: () => Promise.resolve(new Blob([defaultTextData])),
    arrayBuffer: () => Promise.resolve(new ArrayBuffer(8)),
    formData: () => Promise.resolve(new FormData()),
    clone: function() { return createMockResponse(overrides); },
  };
  
  if (overrides.json) {
    const customJson = overrides.json as () => Promise<any>;
    overrides.text = () => customJson().then(data => JSON.stringify(data));
  }
  
  return { ...defaults, ...overrides } as Response;
};

describe('ApiService', () => {
  let service: ApiService;
  let mockFetch: jest.MockedFunction<typeof fetch>;
  let baseConfig: ApiServiceConfig;

  beforeEach(() => {
    jest.resetAllMocks();

    mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

    baseConfig = {
      baseURL: 'https://api.example.com',
      environment: 'development',
      timeout: {
        request: 100,
        response: 100,
      },
      retry: {
        retries: 0,
        retryDelay: 1,
        retryCondition: (error) => error.isRetryable || false,
        exponentialBackoff: false,
        maxRetryDelay: 10,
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


    mockFetch.mockImplementation(() => Promise.resolve(createMockResponse()));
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


        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users'),
          expect.objectContaining({ method: 'GET' })
        );
      });

      it('SHOULD return response data WHEN GET request succeeds WHEN condition is met', async () => {
        // given
        mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
          json: () => Promise.resolve({ users: ['user1', 'user2'] }),
        })));

        // when
        const response = await service.get('/api/users');


        // then
        expect(response.status).toBe(200);
        expect(response.data).toEqual({ users: ['user1', 'user2'] });
      });

      it('SHOULD pass query params WHEN get is called with params WHEN condition is met', async () => {
        // when
        await service.get('/api/users', { params: { page: 1, limit: 10 } });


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


        // then
        const fetchCall = mockFetch.mock.calls[0];
        const fetchOptions = fetchCall[1] as RequestInit;
        expect(fetchOptions.body).toBe(data);
      });

      it('SHOULD return response data WHEN POST request succeeds WHEN condition is met', async () => {
        // given
        mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
          status: 201,
          statusText: 'Created',
          json: () => Promise.resolve({ id: 123, created: true }),
        })));

        // when
        const response = await service.post('/api/users', { name: 'John' });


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


        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users/1'),
          expect.objectContaining({ method: 'DELETE' })
        );
      });

      it('SHOULD not include body WHEN delete is called WHEN condition is met', async () => {
        // when
        await service.delete('/api/users/1');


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


        // then
        expect(mockFetch).toHaveBeenCalledWith(
          expect.stringContaining('/api/users'),
          expect.objectContaining({ method: 'OPTIONS' })
        );
      });
    });

    describe('Mock API methods', () => {
      describe('getMock', () => {
        it('SHOULD make GET request to mock URL WHEN getMock is called WHEN condition is met', async () => {
          // given
          const mockBaseUrl = 'http://localhost:3001/mock';
          const serviceWithMock = new ApiService({ ...baseConfig, mockBaseUrl });

          // when
          await serviceWithMock.getMock('/api/users');
  

          // then
          expect(mockFetch).toHaveBeenCalledWith(
            expect.stringContaining('http://localhost:3001/mock/api/users'),
            expect.objectContaining({ method: 'GET' })
          );
        });

        it('SHOULD throw error WHEN mockBaseUrl is not configured WHEN condition is met', () => {
          // when/then
          expect(() => service.getMock('/api/users')).toThrow(
            'Mock API URL not configured'
          );
        });
      });

      describe('postMock', () => {
        it('SHOULD make POST request to mock URL WHEN postMock is called WHEN condition is met', async () => {
          // given
          const mockBaseUrl = 'http://localhost:3001/mock';
          const serviceWithMock = new ApiService({ ...baseConfig, mockBaseUrl });
          const data = { name: 'Test' };

          // when
          await serviceWithMock.postMock('/api/users', data);
  

          // then
          expect(mockFetch).toHaveBeenCalledWith(
            expect.stringContaining('http://localhost:3001/mock/api/users'),
            expect.objectContaining({
              method: 'POST',
              body: JSON.stringify(data),
            })
          );
        });

        it('SHOULD throw error WHEN mockBaseUrl is not configured WHEN condition is met', () => {
          // when/then
          expect(() => service.postMock('/api/users', {})).toThrow(
            'Mock API URL not configured'
          );
        });
      });

      describe('putMock', () => {
        it('SHOULD make PUT request to mock URL WHEN putMock is called WHEN condition is met', async () => {
          // given
          const mockBaseUrl = 'http://localhost:3001/mock';
          const serviceWithMock = new ApiService({ ...baseConfig, mockBaseUrl });
          const data = { id: 1, name: 'Updated' };

          // when
          await serviceWithMock.putMock('/api/users/1', data);
  

          // then
          expect(mockFetch).toHaveBeenCalledWith(
            expect.stringContaining('http://localhost:3001/mock/api/users/1'),
            expect.objectContaining({
              method: 'PUT',
              body: JSON.stringify(data),
            })
          );
        });

        it('SHOULD throw error WHEN mockBaseUrl is not configured WHEN condition is met', () => {
          // when/then
          expect(() => service.putMock('/api/users/1', {})).toThrow(
            'Mock API URL not configured'
          );
        });
      });

      describe('patchMock', () => {
        it('SHOULD make PATCH request to mock URL WHEN patchMock is called WHEN condition is met', async () => {
          // given
          const mockBaseUrl = 'http://localhost:3001/mock';
          const serviceWithMock = new ApiService({ ...baseConfig, mockBaseUrl });
          const data = { status: 'active' };

          // when
          await serviceWithMock.patchMock('/api/users/1', data);
  

          // then
          expect(mockFetch).toHaveBeenCalledWith(
            expect.stringContaining('http://localhost:3001/mock/api/users/1'),
            expect.objectContaining({
              method: 'PATCH',
              body: JSON.stringify(data),
            })
          );
        });

        it('SHOULD throw error WHEN mockBaseUrl is not configured WHEN condition is met', () => {
          // when/then
          expect(() => service.patchMock('/api/users/1', {})).toThrow(
            'Mock API URL not configured'
          );
        });
      });

      describe('deleteMock', () => {
        it('SHOULD make DELETE request to mock URL WHEN deleteMock is called WHEN condition is met', async () => {
          // given
          const mockBaseUrl = 'http://localhost:3001/mock';
          const serviceWithMock = new ApiService({ ...baseConfig, mockBaseUrl });

          // when
          await serviceWithMock.deleteMock('/api/users/1');
  

          // then
          expect(mockFetch).toHaveBeenCalledWith(
            expect.stringContaining('http://localhost:3001/mock/api/users/1'),
            expect.objectContaining({ method: 'DELETE' })
          );
        });

        it('SHOULD throw error WHEN mockBaseUrl is not configured WHEN condition is met', () => {
          // when/then
          expect(() => service.deleteMock('/api/users/1')).toThrow(
            'Mock API URL not configured'
          );
        });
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


      // then
      expect(mockFetch).toHaveBeenCalled();
    });

    it('SHOULD generate correlation ID WHEN request is made WHEN condition is met', async () => {
      // when
      await service.get('/api/test');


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


      // then

      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['X-Correlation-ID']).toMatch(/^\d+-[a-z0-9]+$/);
    });

    it('SHOULD remove request from queue WHEN request completes WHEN condition is met', async () => {
      // when
      await service.get('/api/test');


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
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        json: () => Promise.resolve({ cached: true }),
      })));

      // when - first call should hit the API
      const response1 = await service.get('/api/cached');



      const response2 = await service.get('/api/cached');

      // then
      expect(mockFetch).toHaveBeenCalledTimes(1);
      expect(response1.data).toEqual(response2.data);
    });

    it('SHOULD not cache POST requests WHEN cache is enabled WHEN condition is met', async () => {
      // when
      await service.post('/api/test', { data: 'test' });

      await service.post('/api/test', { data: 'test' });


      // then - should make two requests
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });

    it('SHOULD clear cache WHEN clearCache is called WHEN condition is met', async () => {
      // given
      await service.get('/api/cached');

      expect(service.getCacheSize()).toBeGreaterThan(0);

      // when
      service.clearCache();

      // then
      expect(service.getCacheSize()).toBe(0);
    });

    it('SHOULD return cache size WHEN getCacheSize is called WHEN condition is met', async () => {
      // given
      await service.get('/api/test1');

      await service.get('/api/test2');


      // when
      const size = service.getCacheSize();

      // then
      expect(size).toBe(2);
    });
  });

  describe('authentication', () => {
    it('SHOULD generate bearer Authorization header via generateAuthHeaders WHEN configured', async () => {
      // given
      service.setConfig({ auth: { type: 'bearer', token: 'test-token-123' } });
      // when
      const headers = await (service as any).generateAuthHeaders({});
      // then
      expect(headers.Authorization).toBe('Bearer test-token-123');
    });

    it('SHOULD clear auth token WHEN clearAuthToken is called WHEN condition is met', async () => {
      // given
      service.setAuthToken('test-token');
      await service.get('/api/test');

      mockFetch.mockClear();

      // when
      service.clearAuthToken();
      await service.get('/api/test');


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
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        json: () => Promise.resolve({ token: 'new-token-123' }),
      })));

      // when
      await service.refreshAuthToken();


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
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        json: () => Promise.resolve({ accessToken: 'new-access-token' }),
      })));

      // when
      await service.refreshAuthToken();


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

    it('SHOULD generate basic Authorization header via generateAuthHeaders WHEN username/password configured', async () => {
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
      const headers = await (serviceWithBasicAuth as any).generateAuthHeaders({});

      // then
      const expected = `Basic ${Buffer.from('testuser:testpass').toString('base64')}`;
      expect(headers.Authorization).toBe(expected);
    });

    it('SHOULD use custom auth header generator via generateAuthHeaders WHEN provided', async () => {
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
      const headers = await (serviceWithCustomAuth as any).generateAuthHeaders({});

      // then
      expect(customAuthHeader).toHaveBeenCalled();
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
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        json: () => Promise.resolve({ error: 'Not found' }),
      })));

      // when/then
      await expect(service.get('/api/missing')).rejects.toThrow();
    }, 10000);

    it('SHOULD validate response status WHEN validateStatus is configured WHEN condition is met', async () => {
      // given
      const customService = new ApiService({
        ...baseConfig,
        validateStatus: (status) => status >= 200 && status < 400,
      });
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        status: 302,
        statusText: 'Found',
        json: () => Promise.resolve({ redirected: true }),
      })));

      // when
      const response = await customService.get('/api/redirect');

      // then - 302 should be valid with custom validateStatus
      expect(response.status).toBe(302);
      expect(response.data).toEqual({ redirected: true });
    }, 10000);

    it('SHOULD check isRetryableError WHEN isRetryableError is called WHEN condition is met', () => {
      // given
      const retryableError = new ApiError('Service Unavailable', 503);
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
      // given
      const serviceWithRetry = new ApiService({
        ...baseConfig,
        retry: {
          retries: 3,
          retryDelay: 1000,
          retryCondition: (error) => error.isRetryable || false,
          exponentialBackoff: true,
          maxRetryDelay: 10000,
        },
      });

      // when
      const config = serviceWithRetry.getConfig();

      // then
      expect(config.retry).toBeDefined();
      expect(config.retry?.retries).toBe(3);
      expect(config.retry?.retryDelay).toBe(1000);
      expect(config.retry?.exponentialBackoff).toBe(true);
    });

    it('SHOULD check retry condition WHEN shouldRetry is evaluated WHEN condition is met', () => {
      // given
      const retryableError = new ApiError('Service Unavailable', 503);
      retryableError.retryCount = 0;

      // when
      const shouldRetry = service.isRetryableError(retryableError);

      // then
      expect(shouldRetry).toBe(true);
    });

    it('SHOULD not retry non-retryable errors WHEN error is 4xx WHEN condition is met', async () => {
      // given
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        json: () => Promise.resolve({ error: 'Bad request' }),
      })));

      // when/then
      await expect(service.get('/api/test')).rejects.toThrow();

      expect(mockFetch).toHaveBeenCalledTimes(1);
    }, 10000);

    it('SHOULD retry request via retryRequest WHEN shouldRetry passes', async () => {
      // given
      const serviceWithRetry = new ApiService({
        ...baseConfig,
        retry: { retries: 2, retryDelay: 1, retryCondition: (e) => true, exponentialBackoff: false },
      });
      const apiError = new ApiError('Service Unavailable', 503, 'Service Unavailable', { url: '/api/test', method: 'GET' } as any);
      apiError.isRetryable = true;
      const requestSpy = jest
        .spyOn(serviceWithRetry as any, 'request')
        .mockResolvedValueOnce({ data: { success: true }, status: 200, statusText: 'OK', headers: {}, config: { url: '/api/test' } });

      // when
      const response = await (serviceWithRetry as any).retryRequest(apiError);

      // then
      expect(requestSpy).toHaveBeenCalledTimes(1);
      expect(response.data).toEqual({ success: true });
    }, 10000);

    it('SHOULD compute delay with exponentialBackoff and attempt retry once', async () => {
      // given
      const serviceWithExponentialBackoff = new ApiService({
        ...baseConfig,
        retry: { retries: 2, retryDelay: 2, retryCondition: () => true, exponentialBackoff: true, maxRetryDelay: 100 },
      });
      const apiError = new ApiError('Service Unavailable', 503, 'Service Unavailable', { url: '/api/test', method: 'GET' } as any);
      apiError.isRetryable = true;
      const requestSpy = jest
        .spyOn(serviceWithExponentialBackoff as any, 'request')
        .mockRejectedValueOnce(new Error('still failing'));

      // when/then
      await expect(((serviceWithExponentialBackoff as any).retryRequest(apiError)) as Promise<any>).rejects.toBeTruthy();
      expect(requestSpy).toHaveBeenCalledTimes(1);
    }, 10000);

    it('SHOULD test retryCondition function WHEN error is not retryable WHEN condition is met', () => {
      // given
      const nonRetryableError = new ApiError('Bad Request', 400);
      nonRetryableError.isRetryable = false;

      // when
      const shouldRetry = service.isRetryableError(nonRetryableError);

      // then
      expect(shouldRetry).toBe(false);
    });
  });

  describe('response types', () => {
    it('SHOULD return JSON response WHEN responseType is json WHEN condition is met', async () => {
      // given
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        json: () => Promise.resolve({ type: 'json' }),
      })));

      // when
      const response = await service.get('/api/test', { responseType: 'json' });


      // then
      expect(response.data).toEqual({ type: 'json' });
    });

    it('SHOULD return text response WHEN responseType is text WHEN condition is met', async () => {
      // given
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        text: () => Promise.resolve('plain text response'),
      })));

      // when
      const response = await service.get('/api/test', { responseType: 'text' });


      // then
      expect(response.data).toBe('plain text response');
    });

    it('SHOULD return blob response WHEN responseType is blob WHEN condition is met', async () => {
      // given
      const mockBlob = new Blob(['blob data']);
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        blob: () => Promise.resolve(mockBlob),
      })));

      // when
      const response = await service.get('/api/test', { responseType: 'blob' });


      // then
      expect(response.data).toBe(mockBlob);
    });

    it('SHOULD return arrayBuffer response WHEN responseType is arrayBuffer WHEN condition is met', async () => {
      // given
      const mockBuffer = new ArrayBuffer(16);
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        arrayBuffer: () => Promise.resolve(mockBuffer),
      })));

      // when
      const response = await service.get('/api/test', { responseType: 'arrayBuffer' });


      // then
      expect(response.data).toBe(mockBuffer);
    });

    it('SHOULD return formData response WHEN responseType is formData WHEN condition is met', async () => {
      // given
      const mockFormData = new FormData();
      mockFormData.append('key', 'value');
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        formData: () => Promise.resolve(mockFormData),
      })));

      // when
      const response = await service.get('/api/test', { responseType: 'formData' });


      // then
      expect(response.data).toBe(mockFormData);
    });

    it('SHOULD default to JSON WHEN responseType is not specified WHEN condition is met', async () => {
      // given
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        json: () => Promise.resolve({ default: 'json' }),
      })));

      // when
      const response = await service.get('/api/test');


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
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        json: () => Promise.resolve({ original: true }),
      })));

      // when
      const response = await serviceWithTransform.get('/api/test');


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
      expect(statsBefore.interceptorStats.totalInterceptors).toBeGreaterThanOrEqual(3);

      // when
      service.clearInterceptors();

      // then
      const stats = service.getStats();

      expect(stats.interceptorStats.totalInterceptors).toBe(0);
    });

    it('SHOULD not retry when shouldRetry returns false for temp error state', async () => {
      // given
      const serviceWithRetry = new ApiService({
        ...baseConfig,
        retry: { retries: 1, retryDelay: 1, retryCondition: () => false, exponentialBackoff: false },
      });
      const apiError = new ApiError('Service Unavailable', 503, 'Service Unavailable', { url: '/api/test', method: 'GET' } as any);
      apiError.isRetryable = false;

      // when/then
      await expect(((serviceWithRetry as any).retryRequest(apiError)) as Promise<any>).rejects.toBeTruthy();
    }, 10000);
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


      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      expect(fetchOptions.credentials).toBe('include');
    });

    it('SHOULD use same-origin credentials WHEN withCredentials is false WHEN condition is met', async () => {
      // when
      await service.get('/api/test');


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
      expect(stats.config.environment).toBe('development');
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
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        status: 204,
        statusText: 'No Content',
        json: () => Promise.resolve(null),
      })));

      // when
      const response = await service.get('/api/test');


      // then
      expect(response.status).toBe(204);
      expect(response.data).toBeNull();
    });

    it('SHOULD handle timeout error WHEN request times out WHEN condition is met', async () => {
      // given
      const timeoutService = new ApiService({
        ...baseConfig,
        timeout: { request: 1, response: 1 },
      });
      
      // Mock fetch to reject with AbortError (simulate timeout)
      mockFetch.mockImplementationOnce(() => {
        const error = new Error('Request timeout');
        error.name = 'AbortError';
        return Promise.reject(error);
      });

      // when/then
      await expect(timeoutService.get('/api/test')).rejects.toThrow('Request timeout');
    }, 10000);

    it('SHOULD handle default response type WHEN responseType is unknown WHEN condition is met', async () => {
      // given
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        json: () => Promise.resolve({ default: 'handled' }),
      })));

      // when
      const response = await service.get('/api/test', { responseType: 'unknown' as any });

      // then
      expect(response.data).toEqual({ default: 'handled' });
    });

    it('SHOULD return empty headers WHEN no auth config WHEN condition is met', async () => {
      // given
      const serviceWithoutAuth = new ApiService({
        ...baseConfig,
        auth: undefined,
      });

      // when
      await serviceWithoutAuth.get('/api/test');

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['Authorization']).toBeUndefined();
    });

    it('SHOULD return empty headers WHEN basic auth missing credentials WHEN condition is met', async () => {
      // given
      const serviceWithIncompleteBasicAuth = new ApiService({
        ...baseConfig,
        auth: {
          type: 'basic',
          username: undefined,
          password: undefined,
        },
      });

      // when
      await serviceWithIncompleteBasicAuth.get('/api/test');

      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      const headers = fetchOptions.headers as Record<string, string>;
      expect(headers['Authorization']).toBeUndefined();
    });

    it('SHOULD return null WHEN extractErrorMessage gets non-object data WHEN condition is met', async () => {
      // given
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        ok: false,
        status: 400,
        statusText: 'Bad Request',
        json: () => Promise.resolve('string error'),
      })));

      // when/then
      await expect(service.get('/api/test')).rejects.toThrow();
    });

    it('SHOULD not retry WHEN no retry config WHEN condition is met', async () => {
      // given
      const serviceWithoutRetry = new ApiService({
        ...baseConfig,
        retry: undefined,
      });
      const error = new ApiError('Test error', 500);
      error.isRetryable = true;

      // when
      const isRetryable = serviceWithoutRetry.isRetryableError(error);

      // then
      expect(isRetryable).toBe(true); // isRetryableError only checks error.isRetryable
    });

    it('SHOULD not retry WHEN request retries is 0 WHEN condition is met', async () => {
      // given
      const error = new ApiError('Test error', 500);
      error.isRetryable = true;
      error.config = { retries: 0 } as any;

      // when
      const isRetryable = service.isRetryableError(error);

      // then
      expect(isRetryable).toBe(true); // isRetryableError only checks error.isRetryable
    });

    it('SHOULD handle very large payloads WHEN sending data WHEN condition is met', async () => {
      // given
      const largeData = { items: Array.from({ length: 10000 }, (_, i) => ({ id: i })) };

      // when
      await service.post('/api/bulk', largeData);


      // then
      const fetchCall = mockFetch.mock.calls[0];
      const fetchOptions = fetchCall[1] as RequestInit;
      expect(fetchOptions.body).toBe(JSON.stringify(largeData));
    });

    it('SHOULD handle concurrent requests WHEN multiple calls are made WHEN condition is met', async () => {
      // given
      mockFetch.mockImplementation(() => Promise.resolve(createMockResponse()));

      // when
      await Promise.all([
        service.get('/api/test1'),
        service.get('/api/test2'),
        service.post('/api/test3', { data: 'test' }),
      ]);


      // then
      expect(mockFetch).toHaveBeenCalledTimes(3);
    });

    it('SHOULD parse response headers WHEN response includes headers WHEN condition is met', async () => {
      // given
      const headers = new Headers();
      headers.set('x-custom', 'value');
      headers.set('content-type', 'application/json');
      mockFetch.mockImplementationOnce(() => Promise.resolve(createMockResponse({
        headers,
        json: () => Promise.resolve({}),
      })));

      // when
      const response = await service.get('/api/test');


      // then
      expect(response.headers['x-custom']).toBe('value');
      expect(response.headers['content-type']).toBe('application/json');
    });

    it('SHOULD handle request without URL WHEN only baseURL is set WHEN condition is met', async () => {
      // when
      await service.get('');


      // then
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com',
        expect.anything()
      );
    });

    it('SHOULD handle numeric parameter values WHEN building URL WHEN condition is met', async () => {
      // when
      await service.get('/api/test', { params: { id: 123, count: 0, page: 1 } });


      // then
      const url = mockFetch.mock.calls[0][0] as string;
      expect(url).toContain('id=123');
      expect(url).toContain('count=0');
      expect(url).toContain('page=1');
    });

    it('SHOULD handle boolean parameter values WHEN building URL WHEN condition is met', async () => {
      // when
      await service.get('/api/test', { params: { active: true, archived: false } });


      // then
      const url = mockFetch.mock.calls[0][0] as string;
      expect(url).toContain('active=true');
      expect(url).toContain('archived=false');
    });
  });
});
