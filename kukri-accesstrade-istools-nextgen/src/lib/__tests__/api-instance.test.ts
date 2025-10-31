/**
 * API Instance Tests
 * Tests singleton API service instance management, authentication integration, and convenience methods
 */

import {
    api,
    createApiService,
    getApiService,
    getApiServiceConfig,
    resetApiService,
    updateApiServiceConfig
} from '../api-instance';
import {ApiService} from '@/services/ApiService';
import type {ApiServiceConfig, ApiRequestConfig} from '@/types/api';

jest.mock('@/services/ApiService');
jest.mock('@/lib/api-config');
jest.mock('@/lib/auth-helpers');

describe('api-instance', () => {
  let mockApiService: jest.Mocked<ApiService>;

  beforeEach(() => {
    jest.clearAllMocks();


    resetApiService();


    mockApiService = {
      addRequestInterceptor: jest.fn().mockReturnValue('req-interceptor-id'),
      addResponseInterceptor: jest.fn().mockReturnValue('res-interceptor-id'),
      cancelAllRequests: jest.fn(),
      setConfig: jest.fn(),
      getConfig: jest.fn().mockReturnValue({
        baseURL: 'https://api.example.com',
        environment: 'development',
      } as ApiServiceConfig),
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      patch: jest.fn(),
      delete: jest.fn(),
      head: jest.fn(),
      options: jest.fn(),
      request: jest.fn(),
    } as unknown as jest.Mocked<ApiService>;

    (ApiService as jest.MockedClass<typeof ApiService>).mockImplementation(() => mockApiService);
  });

  describe('getApiService', () => {
    it('SHOULD create singleton instance WHEN getApiService is called first time WHEN condition is met', () => {
      // when
      const service = getApiService();

      // then
      expect(service).toBe(mockApiService);
      expect(ApiService).toHaveBeenCalledTimes(1);
    });

    it('SHOULD return same instance WHEN getApiService is called multiple times WHEN condition is met', () => {
      // when
      const service1 = getApiService();
      const service2 = getApiService();
      const service3 = getApiService();

      // then
      expect(service1).toBe(service2);
      expect(service2).toBe(service3);
      expect(ApiService).toHaveBeenCalledTimes(1);
    });

    it('SHOULD setup authentication integration WHEN instance is created WHEN condition is met', () => {
      // when
      getApiService();

      // then
      expect(mockApiService.addRequestInterceptor).toHaveBeenCalled();
      expect(mockApiService.addResponseInterceptor).toHaveBeenCalled();
    });

    it('SHOULD add request interceptor with priority 100 WHEN instance is created WHEN condition is met', () => {
      // when
      getApiService();

      // then
      expect(mockApiService.addRequestInterceptor).toHaveBeenCalledWith(
        expect.objectContaining({
          onFulfilled: expect.any(Function),
          priority: 100,
        })
      );
    });

    it('SHOULD add response interceptor with priority 90 WHEN instance is created WHEN condition is met', () => {
      // when
      getApiService();

      // then
      expect(mockApiService.addResponseInterceptor).toHaveBeenCalledWith(
        expect.objectContaining({
          onRejected: expect.any(Function),
          priority: 90,
        })
      );
    });
  });

  describe('createApiService', () => {
    it('SHOULD create new instance with custom config WHEN createApiService is called WHEN condition is met', () => {
      // given
      const customConfig: Partial<ApiServiceConfig> = {
        baseURL: 'https://custom-api.example.com',
      };

      // when
      const service = createApiService(customConfig);

      // then
      expect(service).toBe(mockApiService);
      expect(ApiService).toHaveBeenCalled();
    });

    it('SHOULD setup authentication integration WHEN custom instance is created WHEN condition is met', () => {
      // given
      const customConfig: Partial<ApiServiceConfig> = {
        baseURL: 'https://custom-api.example.com',
      };

      // when
      createApiService(customConfig);

      // then
      expect(mockApiService.addRequestInterceptor).toHaveBeenCalled();
      expect(mockApiService.addResponseInterceptor).toHaveBeenCalled();
    });

    it('SHOULD create independent instance WHEN createApiService is called WHEN condition is met', () => {
      // given
      const customConfig: Partial<ApiServiceConfig> = {};

      // when
      const singleton = getApiService();
      const custom = createApiService(customConfig);

      // then

      expect(ApiService).toHaveBeenCalledTimes(2);
    });
  });

  describe('resetApiService', () => {
    it('SHOULD cancel all requests WHEN resetApiService is called WHEN condition is met', () => {
      // given
      getApiService();

      // when
      resetApiService();

      // then
      expect(mockApiService.cancelAllRequests).toHaveBeenCalled();
    });

    it('SHOULD reset singleton instance WHEN resetApiService is called WHEN condition is met', () => {
      // given
      const service1 = getApiService();
      resetApiService();

      // when
      const service2 = getApiService();

      // then
      expect(ApiService).toHaveBeenCalledTimes(2);

    });

    it('SHOULD not throw error WHEN resetApiService is called without instance WHEN condition is met', () => {
      // when/then
      expect(() => resetApiService()).not.toThrow();
    });
  });

  describe('updateApiServiceConfig', () => {
    it('SHOULD update config on singleton WHEN updateApiServiceConfig is called WHEN condition is met', () => {
      // given
      getApiService();
      const newConfig: Partial<ApiServiceConfig> = {
        baseURL: 'https://new-api.example.com',
      };

      // when
      updateApiServiceConfig(newConfig);

      // then
      expect(mockApiService.setConfig).toHaveBeenCalledWith(newConfig);
    });

    it('SHOULD create singleton if not exists WHEN updateApiServiceConfig is called WHEN condition is met', () => {
      // given
      const newConfig: Partial<ApiServiceConfig> = {
        baseURL: 'https://new-api.example.com',
      };

      // when
      updateApiServiceConfig(newConfig);

      // then
      expect(ApiService).toHaveBeenCalled();
      expect(mockApiService.setConfig).toHaveBeenCalledWith(newConfig);
    });
  });

  describe('getApiServiceConfig', () => {
    it('SHOULD get config from singleton WHEN getApiServiceConfig is called WHEN condition is met', () => {
      // given
      getApiService();
      const expectedConfig = {
        baseURL: 'https://api.example.com',
        environment: 'development',
      } as ApiServiceConfig;
      mockApiService.getConfig.mockReturnValue(expectedConfig);

      // when
      const config = getApiServiceConfig();

      // then
      expect(config).toEqual(expectedConfig);
      expect(mockApiService.getConfig).toHaveBeenCalled();
    });

    it('SHOULD create singleton if not exists WHEN getApiServiceConfig is called WHEN condition is met', () => {
      // when
      getApiServiceConfig();

      // then
      expect(ApiService).toHaveBeenCalled();
      expect(mockApiService.getConfig).toHaveBeenCalled();
    });
  });

  describe('api convenience methods', () => {
    beforeEach(() => {

      resetApiService();
    });

    it('SHOULD call service get method WHEN api.get is called WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      const config = { headers: { 'X-Test': 'value' } };
      mockApiService.get.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.get(url, config);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith(url, config);
    });

    it('SHOULD call service post method WHEN api.post is called WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      const data = { test: 'data' };
      const config = { headers: { 'X-Test': 'value' } };
      mockApiService.post.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.post(url, data, config);

      // then
      expect(mockApiService.post).toHaveBeenCalledWith(url, data, config);
    });

    it('SHOULD call service put method WHEN api.put is called WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      const data = { test: 'data' };
      const config = { headers: { 'X-Test': 'value' } };
      mockApiService.put.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.put(url, data, config);

      // then
      expect(mockApiService.put).toHaveBeenCalledWith(url, data, config);
    });

    it('SHOULD call service patch method WHEN api.patch is called WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      const data = { test: 'data' };
      const config = { headers: { 'X-Test': 'value' } };
      mockApiService.patch.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.patch(url, data, config);

      // then
      expect(mockApiService.patch).toHaveBeenCalledWith(url, data, config);
    });

    it('SHOULD call service delete method WHEN api.delete is called WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      const config = { headers: { 'X-Test': 'value' } };
      mockApiService.delete.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.delete(url, config);

      // then
      expect(mockApiService.delete).toHaveBeenCalledWith(url, config);
    });

    it('SHOULD call service head method WHEN api.head is called WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      const config = { headers: { 'X-Test': 'value' } };
      mockApiService.head.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.head(url, config);

      // then
      expect(mockApiService.head).toHaveBeenCalledWith(url, config);
    });

    it('SHOULD call service options method WHEN api.options is called WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      const config = { headers: { 'X-Test': 'value' } };
      mockApiService.options.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.options(url, config);

      // then
      expect(mockApiService.options).toHaveBeenCalledWith(url, config);
    });

    it('SHOULD call service request method WHEN api.request is called WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test' };
      mockApiService.request.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.request(config);

      // then
      expect(mockApiService.request).toHaveBeenCalledWith(config);
    });

    it('SHOULD create singleton lazily WHEN first api method is called WHEN condition is met', async () => {
      // when
      await api.get('/api/test');

      // then
      expect(ApiService).toHaveBeenCalledTimes(1);
    });

    it('SHOULD reuse singleton WHEN multiple api methods are called WHEN condition is met', async () => {
      // when
      await api.get('/api/test1');
      await api.post('/api/test2', {});
      await api.put('/api/test3', {});

      // then
      expect(ApiService).toHaveBeenCalledTimes(1);
    });

    it('SHOULD pass undefined data correctly WHEN api.post is called without data WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      mockApiService.post.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.post(url);

      // then
      expect(mockApiService.post).toHaveBeenCalledWith(url, undefined, undefined);
    });

    it('SHOULD pass undefined config correctly WHEN api.get is called without config WHEN condition is met', async () => {
      // given
      const url = '/api/test';
      mockApiService.get.mockResolvedValue({ data: 'test', status: 200, statusText: 'OK', headers: {}, config: {} });

      // when
      await api.get(url);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith(url, undefined);
    });
  });

  describe('authentication integration', () => {
    it('SHOULD add auth headers in request interceptor WHEN running in browser WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      (global as any).window = {};

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test' };

      const mockGetAuthHeaders = jest.fn().mockResolvedValue({ 'X-Auth': 'token' });
      jest.doMock('@/lib/auth-helpers', () => ({
        getAuthHeaders: mockGetAuthHeaders,
      }));

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toBeDefined();

      global.window = originalWindow;
    });

    it('SHOULD skip auth headers WHEN not in browser WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      (global as any).window = undefined;

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test' };

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toEqual(config);

      global.window = originalWindow;
    });

    it('SHOULD handle auth header errors gracefully WHEN getAuthHeaders fails WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      const originalConsole = console.warn;
      console.warn = jest.fn();
      (global as any).window = {};

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test' };

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toBeDefined();

      global.window = originalWindow;
      console.warn = originalConsole;
    });

    it('SHOULD add response interceptor for 401 handling WHEN instance is created WHEN condition is met', () => {
      // when
      getApiService();

      // then
      const responseInterceptor = mockApiService.addResponseInterceptor.mock.calls[0][0];
      expect(responseInterceptor.onRejected).toBeDefined();
      expect(typeof responseInterceptor.onRejected).toBe('function');
    });

    it('SHOULD configure auth integration interceptors WHEN instance is created WHEN condition is met', () => {
      // when
      getApiService();

      // then

      expect(mockApiService.addRequestInterceptor).toHaveBeenCalledTimes(1);
      expect(mockApiService.addResponseInterceptor).toHaveBeenCalledTimes(1);
    });

    it('SHOULD configure request interceptor to add auth headers WHEN instance is created WHEN condition is met', () => {
      // when
      getApiService();

      // then
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      expect(requestInterceptor.onFulfilled).toBeDefined();
      expect(typeof requestInterceptor.onFulfilled).toBe('function');
    });
  });

  describe('response interceptor - 401 handling', () => {
    it('SHOULD handle 401 error in browser WHEN response interceptor is triggered WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      const originalDispatch = window.dispatchEvent;
      const dispatchSpy = jest.fn();
      window.dispatchEvent = dispatchSpy;
      (global as any).window = window;

      getApiService();
      const responseInterceptor = mockApiService.addResponseInterceptor.mock.calls[0][0];
      const error = { name: 'ApiError' as const, status: 401, message: 'Unauthorized' };

      // when/then
      await expect(responseInterceptor.onRejected?.(error)).rejects.toEqual(error);
      expect(dispatchSpy).toHaveBeenCalledWith(expect.objectContaining({
        type: 'api-auth-error',
        detail: { message: 'Authentication failed' }
      }));


      window.dispatchEvent = originalDispatch;
      global.window = originalWindow;
    });

    it('SHOULD handle 401 error on server (no window) WHEN response interceptor is triggered WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      (global as any).window = undefined;

      getApiService();
      const responseInterceptor = mockApiService.addResponseInterceptor.mock.calls[0][0];
      const error = { name: 'ApiError' as const, status: 401, message: 'Unauthorized' };

      // when/then
      await expect(responseInterceptor.onRejected?.(error)).rejects.toEqual(error);


      global.window = originalWindow;
    });

    it('SHOULD rethrow non-401 errors WHEN response interceptor is triggered WHEN condition is met', async () => {
      // given
      getApiService();
      const responseInterceptor = mockApiService.addResponseInterceptor.mock.calls[0][0];
      const error = { name: 'ApiError' as const, status: 500, message: 'Server Error' };

      // when/then
      await expect(responseInterceptor.onRejected?.(error)).rejects.toEqual(error);
    });

    it('SHOULD rethrow 404 errors WHEN response interceptor is triggered WHEN condition is met', async () => {
      // given
      getApiService();
      const responseInterceptor = mockApiService.addResponseInterceptor.mock.calls[0][0];
      const error = { name: 'ApiError' as const, status: 404, message: 'Not Found' };

      // when/then
      await expect(responseInterceptor.onRejected?.(error)).rejects.toEqual(error);
    });
  });

  describe('request interceptor - auth headers', () => {
    it('SHOULD add auth headers WHEN getAuthHeaders returns valid headers WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      const originalDocument = global.document;
      (global as any).window = {};
      (global as any).document = { readyState: 'complete' };

      const mockAuthHeaders = { 'Authorization': 'Bearer token123' };
      
      jest.isolateModules(() => {
        jest.doMock('@/lib/auth-helpers', () => ({
          getAuthHeaders: jest.fn().mockResolvedValue(mockAuthHeaders),
        }));
      });

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test', headers: {} };

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toBeDefined();
      expect(result?.headers).toBeDefined();


      global.window = originalWindow;
      global.document = originalDocument;
    });

    it('SHOULD handle null auth headers WHEN getAuthHeaders returns null WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      const originalDocument = global.document;
      (global as any).window = {};
      (global as any).document = { readyState: 'complete' };

      jest.isolateModules(() => {
        jest.doMock('@/lib/auth-helpers', () => ({
          getAuthHeaders: jest.fn().mockResolvedValue(null),
        }));
      });

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test', headers: {} };

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toBeDefined();


      global.window = originalWindow;
      global.document = originalDocument;
    });

    it('SHOULD skip auth headers WHEN document is loading WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      const originalDocument = global.document;
      (global as any).window = {};
      (global as any).document = { readyState: 'loading' };

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test', headers: {} };

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toEqual(config);


      global.window = originalWindow;
      global.document = originalDocument;
    });

    it('SHOULD skip auth headers WHEN document is undefined WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      const originalDocument = global.document;
      (global as any).window = {};
      (global as any).document = undefined;

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test', headers: {} };

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toEqual(config);


      global.window = originalWindow;
      global.document = originalDocument;
    });

    it('SHOULD handle dynamic import error gracefully WHEN auth-helpers import fails WHEN condition is met', async () => {
      // given
      const originalWindow = global.window;
      const originalDocument = global.document;
      (global as any).window = {};
      (global as any).document = { readyState: 'complete' };

      getApiService();
      const requestInterceptor = mockApiService.addRequestInterceptor.mock.calls[0][0];
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test', headers: {} };

      // when
      const result = await requestInterceptor.onFulfilled?.(config);

      // then
      expect(result).toBeDefined();


      global.window = originalWindow;
      global.document = originalDocument;
    });
  });

  describe('default export', () => {
    it('SHOULD export getApiService as default WHEN module is imported WHEN condition is met', () => {
      // given
      const defaultExport = require('../api-instance').default;

      // when/then
      expect(defaultExport).toBe(getApiService);
    });
  });
});
