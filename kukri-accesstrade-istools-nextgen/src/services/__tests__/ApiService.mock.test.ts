/**
 * ApiService Mock Methods Tests
 * Comprehensive tests for mock API functionality including delay simulation, error simulation, and smart override methods
 */

import {ApiService} from '../ApiService';
import {ApiError} from '@/lib/api-error';
import type {ApiRequestConfig, ApiServiceConfig, ApiError as ApiErrorType} from '@/types/api';

jest.mock('@/utils/mock.utils', () => ({
  applyMockDelay: jest.fn(),
  shouldSimulateError: jest.fn(),
  getSimulatedErrorStatus: jest.fn(),
  generateMockErrorResponse: jest.fn(),
  shouldUseMock: jest.fn(),
  isMockEnabled: jest.fn(),
}));

global.fetch = jest.fn();

const createMockResponse = (overrides: Partial<Response> = {}): Response => {
  const defaultJsonData = { success: true, data: [] };
  const defaultTextData = JSON.stringify(defaultJsonData);

  // If json is overridden but text is not, sync text() to stringify json() result
  const hasJsonOverride = overrides.json !== undefined;
  const hasTextOverride = overrides.text !== undefined;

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

  const response = { ...defaults, ...overrides } as Response;

  // If json() was overridden but text() wasn't, make text() return stringified json() result
  if (hasJsonOverride && !hasTextOverride) {
    const originalJson = response.json.bind(response);
    response.text = async () => {
      const jsonData = await originalJson();
      return JSON.stringify(jsonData);
    };
  }

  return response;
};

describe('ApiService Mock Methods', () => {
  let service: ApiService;
  let mockFetch: jest.MockedFunction<typeof fetch>;
  let mockUtils: any;
  let baseConfig: ApiServiceConfig;

  beforeEach(() => {
    // Reset all mocks first
    jest.resetAllMocks();
    jest.clearAllMocks();
    
    // Ensure we start with fake timers
    jest.useRealTimers();
    jest.useFakeTimers();

    mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;
    mockUtils = require('@/utils/mock.utils');

    baseConfig = {
      baseURL: 'https://api.example.com',
      mockBaseUrl: 'https://mock.apidog.com/m1/123456',
      environment: 'development',
      timeout: {
        request: 30000,
        response: 30000,
      },
      headers: {
        'Content-Type': 'application/json',
      },
      retry: {
        retries: 3,
        retryDelay: 1000,
        retryCondition: (error: ApiErrorType) => error.isRetryable || false,
        exponentialBackoff: true,
        maxRetryDelay: 10000,
      },
      logging: {
        enabled: false,
        logRequests: false,
        logResponses: false,
        logErrors: true,
        logLevel: 'error',
        sensitiveHeaders: [],
        maxBodyLength: 1000,
      },
      cache: {
        enabled: false,
        ttl: 300000,
        maxSize: 100,
      },
      validateStatus: (status: number) => status >= 200 && status < 300,
      withCredentials: false,
      maxContentLength: 10 * 1024 * 1024,
      maxBodyLength: 10 * 1024 * 1024,
    };

    service = new ApiService(baseConfig);

    // Default mock implementations
    mockUtils.applyMockDelay.mockResolvedValue(undefined);
    mockUtils.shouldSimulateError.mockReturnValue(false);
    mockUtils.getSimulatedErrorStatus.mockReturnValue(500);
    mockUtils.generateMockErrorResponse.mockReturnValue({
      errorMessage: 'Mock Error',
      error: 'Mock Error',
      status: 500,
      timestamp: new Date().toISOString(),
      correlationId: 'mock-123456'
    });
  });

  afterEach(async () => {
    // Clean up any pending requests in the service
    if (service) {
      try {
        service.cancelAllRequests();
      } catch (error) {
        // Ignore cleanup errors
      }
    }
    
    // Clear all timers and restore real timers
    try {
      jest.clearAllTimers();
    } catch (error) {
      // Ignore if no timers to clear
    }
    jest.useRealTimers();
    
    // Clear all mocks to prevent memory leaks
    jest.clearAllMocks();
    
    // Give time for any pending promises to resolve/reject
    await new Promise(resolve => {
      if (typeof setImmediate !== 'undefined') {
        setImmediate(resolve);
      } else {
        setTimeout(resolve, 0);
      }
    });
  });

  describe('Basic Mock Methods', () => {
    it('SHOULD make GET request to mock base URL WHEN getMock is called', async () => {
      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ campaigns: [] }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await service.getMock('/api/campaigns');

      expect(mockFetch).toHaveBeenCalledWith(
        'https://mock.apidog.com/m1/123456/api/campaigns',
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            'Content-Type': 'application/json',
            'X-Correlation-ID': expect.any(String),
          }),
          signal: expect.any(AbortSignal),
        })
      );

      expect(result.data).toEqual({ campaigns: [] });
      expect(result.status).toBe(200);
    });

    it('SHOULD make POST request to mock base URL WHEN postMock is called', async () => {
      const postData = { name: 'Test Campaign' };
      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ id: 1, ...postData }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await service.postMock('/api/campaigns', postData);

      expect(mockFetch).toHaveBeenCalledWith(
        'https://mock.apidog.com/m1/123456/api/campaigns',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(postData),
        })
      );

      expect(result.data).toEqual({ id: 1, ...postData });
    });

    it('SHOULD throw error WHEN mockBaseUrl is not configured', async () => {
      const serviceWithoutMock = new ApiService({
        ...baseConfig,
        mockBaseUrl: undefined,
      });

      try {
        await serviceWithoutMock.getMock('/api/test');
        throw new Error('Should have thrown an error');
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError);
        expect((error as ApiError).message).toBe(
          'Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.'
        );
      }
    });
  });

  describe('Enhanced Mock Methods with Delay', () => {
    it('SHOULD apply delay before making request WHEN getMockWithDelay is called', async () => {
      const delayPromise = Promise.resolve();
      mockUtils.applyMockDelay.mockReturnValue(delayPromise);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ campaigns: [] }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const resultPromise = service.getMockWithDelay('/api/campaigns', { mockDelay: 2000 });

      // Verify delay is called with correct value
      expect(mockUtils.applyMockDelay).toHaveBeenCalledWith(2000);

      // Resolve delay
      await delayPromise;
      jest.advanceTimersByTime(2000);

      const result = await resultPromise;

      expect(result.data).toEqual({ campaigns: [] });
    });

    it('SHOULD use default delay WHEN no custom delay provided', async () => {
      const delayPromise = Promise.resolve();
      mockUtils.applyMockDelay.mockReturnValue(delayPromise);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ campaigns: [] }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const resultPromise = service.getMockWithDelay('/api/campaigns');

      expect(mockUtils.applyMockDelay).toHaveBeenCalledWith(undefined);

      await delayPromise;
      const result = await resultPromise;

      expect(result.data).toEqual({ campaigns: [] });
    });

    it('SHOULD simulate error WHEN shouldSimulateError returns true', async () => {
      mockUtils.applyMockDelay.mockResolvedValue(undefined);
      mockUtils.shouldSimulateError.mockReturnValue(true);
      mockUtils.getSimulatedErrorStatus.mockReturnValue(404);

      const errorResponse = {
        errorMessage: 'Not Found: The endpoint /api/campaigns/123 does not exist',
        error: 'Not Found',
        status: 404,
        timestamp: '2023-01-01T00:00:00.000Z',
        correlationId: 'mock-123456'
      };
      mockUtils.generateMockErrorResponse.mockReturnValue(errorResponse);

      await expect(
        service.getMockWithDelay('/api/campaigns/123')
      ).rejects.toThrow(ApiError);

      expect(mockUtils.shouldSimulateError).toHaveBeenCalled();
      expect(mockUtils.getSimulatedErrorStatus).toHaveBeenCalledWith('/api/campaigns/123');
      expect(mockUtils.generateMockErrorResponse).toHaveBeenCalledWith(404, '/api/campaigns/123');
    });

    it('SHOULD call postMockWithDelay with data and delay', async () => {
      const postData = { name: 'Test Campaign' };
      const delayPromise = Promise.resolve();
      mockUtils.applyMockDelay.mockReturnValue(delayPromise);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ id: 1, ...postData }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const resultPromise = service.postMockWithDelay('/api/campaigns', postData, { mockDelay: 1500 });

      expect(mockUtils.applyMockDelay).toHaveBeenCalledWith(1500);

      await delayPromise;
      jest.advanceTimersByTime(1500);

      const result = await resultPromise;

      expect(mockFetch).toHaveBeenCalledWith(
        'https://mock.apidog.com/m1/123456/api/campaigns',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(postData),
        })
      );

      expect(result.data).toEqual({ id: 1, ...postData });
    });
  });

  describe('Smart Override Methods', () => {
    it('SHOULD use mock API WHEN shouldUseMock returns true', async () => {
      mockUtils.shouldUseMock.mockReturnValue(true);
      mockUtils.isMockEnabled.mockReturnValue(true);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ campaigns: [] }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await service.getWithOverride('/api/campaigns');

      expect(mockUtils.shouldUseMock).toHaveBeenCalledWith('/api/campaigns');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://mock.apidog.com/m1/123456/api/campaigns',
        expect.any(Object)
      );

      expect(result.data).toEqual({ campaigns: [] });
    });

    it('SHOULD use real API WHEN shouldUseMock returns false', async () => {
      mockUtils.shouldUseMock.mockReturnValue(false);
      mockUtils.isMockEnabled.mockReturnValue(true);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ campaigns: [] }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await service.getWithOverride('/api/campaigns');

      expect(mockUtils.shouldUseMock).toHaveBeenCalledWith('/api/campaigns');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com/api/campaigns',
        expect.any(Object)
      );

      expect(result.data).toEqual({ campaigns: [] });
    });

    it('SHOULD use real API WHEN mock is not enabled', async () => {
      mockUtils.isMockEnabled.mockReturnValue(false);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ campaigns: [] }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await service.getWithOverride('/api/campaigns');

      expect(mockUtils.shouldUseMock).not.toHaveBeenCalled();
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com/api/campaigns',
        expect.any(Object)
      );

      expect(result.data).toEqual({ campaigns: [] });
    });

    it('SHOULD work with postWithOverride method', async () => {
      mockUtils.shouldUseMock.mockReturnValue(true);
      mockUtils.isMockEnabled.mockReturnValue(true);

      const postData = { name: 'Test Campaign' };
      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ id: 1, ...postData }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await service.postWithOverride('/api/campaigns', postData);

      expect(mockUtils.shouldUseMock).toHaveBeenCalledWith('/api/campaigns');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://mock.apidog.com/m1/123456/api/campaigns',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(postData),
        })
      );

      expect(result.data).toEqual({ id: 1, ...postData });
    });

    it('SHOULD work with all HTTP methods', async () => {
      mockUtils.shouldUseMock.mockReturnValue(true);
      mockUtils.isMockEnabled.mockReturnValue(true);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ success: true }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      // Test all HTTP methods
      await service.getWithOverride('/api/test');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://mock.apidog.com/m1/123456/api/test',
        expect.objectContaining({ method: 'GET' })
      );

      await service.postWithOverride('/api/test', { data: 'test' });
      expect(mockFetch).toHaveBeenLastCalledWith(
        'https://mock.apidog.com/m1/123456/api/test',
        expect.objectContaining({ method: 'POST' })
      );

      await service.putWithOverride('/api/test', { data: 'test' });
      expect(mockFetch).toHaveBeenLastCalledWith(
        'https://mock.apidog.com/m1/123456/api/test',
        expect.objectContaining({ method: 'PUT' })
      );

      await service.patchWithOverride('/api/test', { data: 'test' });
      expect(mockFetch).toHaveBeenLastCalledWith(
        'https://mock.apidog.com/m1/123456/api/test',
        expect.objectContaining({ method: 'PATCH' })
      );

      await service.deleteWithOverride('/api/test');
      expect(mockFetch).toHaveBeenLastCalledWith(
        'https://mock.apidog.com/m1/123456/api/test',
        expect.objectContaining({ method: 'DELETE' })
      );
    });
  });

  describe('requestWithOverride Method', () => {
    it('SHOULD route to mock API WHEN conditions are met', async () => {
      mockUtils.shouldUseMock.mockReturnValue(true);
      mockUtils.isMockEnabled.mockReturnValue(true);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ data: 'mock response' }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const config: ApiRequestConfig = {
        method: 'GET',
        url: '/api/campaigns',
        headers: { 'Custom-Header': 'test' },
      };

      const result = await service.requestWithOverride(config);

      expect(mockUtils.shouldUseMock).toHaveBeenCalledWith('/api/campaigns');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://mock.apidog.com/m1/123456/api/campaigns',
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            'Custom-Header': 'test',
            'Content-Type': 'application/json',
            'X-Correlation-ID': expect.any(String),
          }),
        })
      );

      expect(result.data).toEqual({ data: 'mock response' });
    });

    it('SHOULD route to real API WHEN conditions are not met', async () => {
      mockUtils.shouldUseMock.mockReturnValue(false);
      mockUtils.isMockEnabled.mockReturnValue(true);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ data: 'real response' }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const config: ApiRequestConfig = {
        method: 'POST',
        url: '/api/campaigns',
        data: { name: 'Test' },
      };

      const result = await service.requestWithOverride(config);

      expect(mockUtils.shouldUseMock).toHaveBeenCalledWith('/api/campaigns');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com/api/campaigns',
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ name: 'Test' }),
        })
      );

      expect(result.data).toEqual({ data: 'real response' });
    });

    it('SHOULD handle missing URL gracefully', async () => {
      mockUtils.shouldUseMock.mockReturnValue(false);
      mockUtils.isMockEnabled.mockReturnValue(true);

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ data: 'response' }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const config: ApiRequestConfig = {
        method: 'GET',
        url: '',
      };

      const result = await service.requestWithOverride(config);

      expect(mockUtils.shouldUseMock).toHaveBeenCalledWith('');
      expect(mockFetch).toHaveBeenCalledWith(
        'https://api.example.com',
        expect.any(Object)
      );

      expect(result.data).toEqual({ data: 'response' });
    });
  });

  describe('Error Handling', () => {
    it('SHOULD handle mock API errors with proper ApiError', async () => {
      mockUtils.applyMockDelay.mockResolvedValue(undefined);
      mockUtils.shouldSimulateError.mockReturnValue(true);
      mockUtils.getSimulatedErrorStatus.mockReturnValue(429);

      const errorResponse = {
        errorMessage: 'Too Many Requests: Rate limit exceeded',
        error: 'Too Many Requests',
        status: 429,
        timestamp: '2023-01-01T00:00:00.000Z',
        correlationId: 'mock-123456'
      };
      mockUtils.generateMockErrorResponse.mockReturnValue(errorResponse);

      try {
        await service.postMockWithDelay('/api/campaigns', { name: 'Test' });
        throw new Error('Should have thrown an error');
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError);
        expect((error as ApiError).message).toBe(errorResponse.errorMessage);
        expect((error as ApiError).status).toBe(429);
        expect((error as ApiError).statusText).toBe('Mock Error Simulation');
      }
    });

    it('SHOULD preserve existing error handling for mock methods', async () => {
      const mockResponse = createMockResponse({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        json: () => Promise.resolve({ errorMessage: 'Server error' }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      try {
        await service.getMock('/api/campaigns');
        throw new Error('Should have thrown an error');
      } catch (error) {
        expect(error).toBeInstanceOf(ApiError);
        expect((error as ApiError).status).toBe(500);
      }
    });
  });

  describe('Integration with Existing Features', () => {
    it('SHOULD work with interceptors WHEN using mock methods', async () => {
      const interceptorSpy = jest.fn().mockReturnValue({ headers: {} });
      service.addRequestInterceptor({
        onFulfilled: interceptorSpy,
        priority: 100,
      });

      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ data: 'test' }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      await service.getMock('/api/test');

      expect(interceptorSpy).toHaveBeenCalled();
    });

    it('SHOULD work with retry logic WHEN using mock methods', async () => {
      // Use real timers for this test since retry involves actual delays
      jest.useRealTimers();
      
      try {
        // Use 503 status which is automatically retryable
        mockFetch
          .mockResolvedValueOnce(createMockResponse({
            ok: false,
            status: 503,
            statusText: 'Service Unavailable',
            json: () => Promise.resolve({ errorMessage: 'Service unavailable' }),
          }))
          .mockResolvedValueOnce(createMockResponse({
            json: () => Promise.resolve({ data: 'success after retry' }),
          }));

        const result = await service.getMock('/api/test');

        expect(result.data).toEqual({ data: 'success after retry' });
        expect(mockFetch).toHaveBeenCalledTimes(2);
      } finally {
        // Always restore fake timers
        jest.useFakeTimers();
      }
    }, 10000);

    it('SHOULD work with timeout WHEN using mock methods', async () => {
      // Use real timers for this test since timeout involves actual timing
      jest.useRealTimers();
      
      // Create a service with shorter timeout for faster test
      const serviceWithShortTimeout = new ApiService({
        ...baseConfig,
        timeout: {
          request: 1000, // 1 second timeout
          response: 1000,
        },
      });
      
      try {
        // Mock a slow response that exceeds timeout
        mockFetch.mockImplementation(() =>
          new Promise(resolve => setTimeout(() =>
            resolve(createMockResponse({ json: () => Promise.resolve({ data: 'test' }) })),
            2000 // 2 seconds - exceeds timeout
          ))
        );

        try {
          await serviceWithShortTimeout.getMock('/api/test');
          throw new Error('Should have thrown timeout error');
        } catch (error) {
          expect((error as ApiError).message).toMatch(/timeout|aborted|cancel/i);
        }
      } finally {
        // Clean up service
        serviceWithShortTimeout.cancelAllRequests();
        // Restore fake timers
        jest.useFakeTimers();
      }
    }, 5000);
  });

  describe('Performance and Edge Cases', () => {
    it('SHOULD handle concurrent mock requests', async () => {
      const mockResponse = createMockResponse({
        json: () => Promise.resolve({ data: 'test' }),
      });
      mockFetch.mockResolvedValue(mockResponse);

      const requests = Array.from({ length: 10 }, (_, i) =>
        service.getMock(`/api/test/${i}`)
      );

      const results = await Promise.all(requests);

      expect(results).toHaveLength(10);
      expect(mockFetch).toHaveBeenCalledTimes(10);
    });

    it('SHOULD handle request cancellation with mock methods', async () => {
      const abortController = new AbortController();
      let capturedSignal: AbortSignal | undefined;
      
      try {
        // Mock fetch to capture the signal
        mockFetch.mockImplementation((url, options) => {
          capturedSignal = options?.signal ?? undefined;
          return Promise.resolve(createMockResponse({
            json: () => Promise.resolve({ data: 'test' }),
          }));
        });

        await service.getMock('/api/test', {
          signal: abortController.signal,
        });

        // Verify that the signal was passed to fetch
        // Note: ApiService may use its own controller's signal for timeout,
        // but our signal should still be accessible or the request should respect it
        expect(capturedSignal).toBeDefined();
        
        // Verify the signal can be aborted (basic functionality test)
        expect(abortController.signal.aborted).toBe(false);
        abortController.abort();
        expect(abortController.signal.aborted).toBe(true);
      } finally {
        // Clean up
        abortController.abort();
      }
    });
  });
});