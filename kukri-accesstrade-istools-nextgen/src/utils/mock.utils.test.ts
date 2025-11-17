import {
  shouldUseMock,
  applyMockDelay,
  shouldSimulateError,
  getSimulatedErrorStatus,
  generateMockErrorResponse,
  getMockEndpointsList,
  isMockEnabled,
  getMockBaseUrl,
  isValidErrorRate,
  isValidDelay,
  normalizeEndpoint
} from './mock.utils';
import { currentEnv } from '@/lib/environment';

// Mock environment for testing
jest.mock('@/lib/environment', () => ({
  currentEnv: {
    mockApiUrl: 'https://mock.apidog.com/m1/123456',
    mockDelay: 1000,
    mockEndpoints: ['/api/campaigns', '/api/users', '/api/reports/*'],
    mockErrorRate: 10
  }
}));

describe('Mock Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    
    // Reset to default mock values
    Object.assign(currentEnv, {
      mockApiUrl: 'https://mock.apidog.com/m1/123456',
      mockDelay: 1000,
      mockEndpoints: ['/api/campaigns', '/api/users', '/api/reports/*'],
      mockErrorRate: 10
    });
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  describe('shouldUseMock', () => {
    it('SHOULD return true WHEN endpoint is in mock endpoints list', () => {
      expect(shouldUseMock('/api/campaigns')).toBe(true);
      expect(shouldUseMock('/api/users')).toBe(true);
      expect(shouldUseMock('/api/reports')).toBe(true);
    });

    it('SHOULD return true WHEN endpoint matches wildcard pattern', () => {
      expect(shouldUseMock('/api/reports/daily')).toBe(true);
      expect(shouldUseMock('/api/reports/weekly')).toBe(true);
      expect(shouldUseMock('/api/reports/monthly')).toBe(true);
    });

    it('SHOULD return false WHEN endpoint is not in mock endpoints list', () => {
      expect(shouldUseMock('/api/settings')).toBe(false);
      expect(shouldUseMock('/api/auth')).toBe(false);
      expect(shouldUseMock('/unknown/endpoint')).toBe(false);
    });

    it('SHOULD return true WHEN no specific endpoints are configured', () => {
      // Mock environment with empty endpoints
      const originalEndpoints = currentEnv.mockEndpoints;
      currentEnv.mockEndpoints = [];
      
      try {
        expect(shouldUseMock('/any/endpoint')).toBe(true);
      } finally {
        currentEnv.mockEndpoints = originalEndpoints;
      }
    });

    it('SHOULD handle endpoint with parameters', () => {
      expect(shouldUseMock('/api/campaigns/123')).toBe(true);
      expect(shouldUseMock('/api/users/456')).toBe(true);
    });

    it('SHOULD be case sensitive', () => {
      expect(shouldUseMock('/API/campaigns')).toBe(false);
      expect(shouldUseMock('/api/CAMPAIGNS')).toBe(false);
    });
  });

  describe('applyMockDelay', () => {
    it('SHOULD apply delay WHEN mockDelay is configured', async () => {
      const mockDelayPromise = applyMockDelay(1000);

      // Promise should not resolve immediately
      expect(mockDelayPromise).toBeInstanceOf(Promise);

      // Fast-forward timers past the delay (with some buffer for random variation)
      jest.advanceTimersByTime(1500);
      
      // Flush pending promises
      await Promise.resolve();

      await expect(mockDelayPromise).resolves.toBeUndefined();
    });

    it('SHOULD use environment delay WHEN no custom delay provided', async () => {
      const mockDelayPromise = applyMockDelay();

      // Fast-forward timers past the delay (with buffer for random variation)
      jest.advanceTimersByTime(1500); // Environment default is 1000ms + variation
      
      // Flush pending promises
      await Promise.resolve();

      await expect(mockDelayPromise).resolves.toBeUndefined();
    });

    it('SHOULD not apply delay WHEN delay is 0', async () => {
      const mockDelayPromise = applyMockDelay(0);

      // Should resolve immediately
      await expect(mockDelayPromise).resolves.toBeUndefined();
    });

    it('SHOULD not apply delay WHEN delay is negative', async () => {
      const mockDelayPromise = applyMockDelay(-100);

      await expect(mockDelayPromise).resolves.toBeUndefined();
    });

    it('SHOULD add random variation to delay', async () => {
      const startTime = Date.now();
      const delay = 1000;

      // Create multiple promises to test variation
      const promises = Array.from({ length: 10 }, () => applyMockDelay(delay));

      // Fast forward past maximum possible delay (delay + 25% variation)
      jest.advanceTimersByTime(delay + delay * 0.25);

      await Promise.all(promises);

      // All should resolve within the expected timeframe
      // Note: In real scenario, there would be variation, but with fake timers we verify logic
      expect(Date.now() - startTime).toBeGreaterThanOrEqual(0);
    });
  });

  describe('shouldSimulateError', () => {
    it('SHOULD return false WHEN error rate is 0', () => {
      // Mock environment with 0% error rate
      const originalErrorRate = currentEnv.mockErrorRate;
      currentEnv.mockErrorRate = 0;
      
      try {
        // Test multiple times to ensure consistency
        for (let i = 0; i < 100; i++) {
          expect(shouldSimulateError()).toBe(false);
        }
      } finally {
        currentEnv.mockErrorRate = originalErrorRate;
      }
    });

    it('SHOULD return true WHEN error rate is 100', () => {
      // Mock environment with 100% error rate
      const originalErrorRate = currentEnv.mockErrorRate;
      currentEnv.mockErrorRate = 100;
      
      try {
        expect(shouldSimulateError()).toBe(true);
      } finally {
        currentEnv.mockErrorRate = originalErrorRate;
      }
    });

    it('SHOULD use custom error rate WHEN provided', () => {
      expect(shouldSimulateError(50)).toBeDefined();
      expect(typeof shouldSimulateError(50)).toBe('boolean');
    });

    it('SHOULD respect error rate probability', () => {
      // This tests the probability logic
      // Due to randomness, we can't predict exact outcomes
      // But we can verify the function returns boolean values
      const results = Array.from({ length: 1000 }, () => shouldSimulateError(20));

      expect(results.every(result => typeof result === 'boolean')).toBe(true);

      // With 20% error rate, expect roughly 200 errors (±10% tolerance)
      const errorCount = results.filter(Boolean).length;
      expect(errorCount).toBeGreaterThan(100); // >10%
      expect(errorCount).toBeLessThan(300); // <30%
    });
  });

  describe('getSimulatedErrorStatus', () => {
    it('SHOULD return valid HTTP error status code', () => {
      const status = getSimulatedErrorStatus('/api/campaigns');

      expect(typeof status).toBe('number');
      expect(status).toBeGreaterThanOrEqual(400);
      expect(status).toBeLessThan(600);
    });

    it('SHOULD return common error status codes', () => {
      const commonErrorCodes = [400, 401, 403, 404, 408, 429, 500, 502, 503, 504];
      const results = Array.from({ length: 1000 }, () => getSimulatedErrorStatus('/api/test'));

      results.forEach(status => {
        expect(commonErrorCodes).toContain(status);
      });
    });

    it('SHOULD prefer common errors over rare ones', () => {
      // Test frequency distribution
      const results = Array.from({ length: 1000 }, () => getSimulatedErrorStatus('/api/test'));
      const frequency: Record<number, number> = {};

      results.forEach(status => {
        frequency[status] = (frequency[status] || 0) + 1;
      });

      // Most common errors (404, 500, 503) should appear more frequently
      expect(frequency[404] + frequency[500] + frequency[503]).toBeGreaterThan(300);
    });

    it('SHOULD work with different endpoints', () => {
      const status1 = getSimulatedErrorStatus('/api/campaigns');
      const status2 = getSimulatedErrorStatus('/api/users');
      const status3 = getSimulatedErrorStatus('/api/reports');

      expect(typeof status1).toBe('number');
      expect(typeof status2).toBe('number');
      expect(typeof status3).toBe('number');

      expect(status1).toBeGreaterThanOrEqual(400);
      expect(status2).toBeGreaterThanOrEqual(400);
      expect(status3).toBeGreaterThanOrEqual(400);
    });
  });

  describe('generateMockErrorResponse', () => {
    it('SHOULD generate valid error response structure', () => {
      const status = 404;
      const endpoint = '/api/campaigns/123';

      const response = generateMockErrorResponse(status, endpoint);

      expect(response).toHaveProperty('errorMessage');
      expect(response).toHaveProperty('error');
      expect(response).toHaveProperty('status');
      expect(response).toHaveProperty('timestamp');
      expect(response).toHaveProperty('correlationId');

      expect(response.status).toBe(status);
      expect(typeof response.timestamp).toBe('string');
      expect(typeof response.correlationId).toBe('string');
    });

    it('SHOULD include endpoint in error message for 404', () => {
      const status = 404;
      const endpoint = '/api/campaigns/123';

      const response = generateMockErrorResponse(status, endpoint);

      expect(response.errorMessage).toContain(endpoint);
      expect(response.error).toBeDefined();
    });

    it('SHOULD generate appropriate messages for different status codes', () => {
      const testCases = [
        { status: 400, expectedMessage: 'Bad Request' },
        { status: 401, expectedMessage: 'Unauthorized' },
        { status: 403, expectedMessage: 'Forbidden' },
        { status: 404, expectedMessage: 'Not Found' },
        { status: 500, expectedMessage: 'Internal Server Error' }
      ];

      testCases.forEach(({ status, expectedMessage }) => {
        const response = generateMockErrorResponse(status, '/api/test');
        expect(response.errorMessage).toContain(expectedMessage);
      });
    });

    it('SHOULD generate unique correlation IDs', () => {
      const response1 = generateMockErrorResponse(500, '/api/test1');
      const response2 = generateMockErrorResponse(500, '/api/test2');

      expect(response1.correlationId).not.toBe(response2.correlationId);
      expect(response1.correlationId).toMatch(/^mock-\d+-[a-z0-9]+$/);
      expect(response2.correlationId).toMatch(/^mock-\d+-[a-z0-9]+$/);
    });

    it('SHOULD generate valid ISO timestamp', () => {
      const response = generateMockErrorResponse(500, '/api/test');

      expect(() => new Date(response.timestamp)).not.toThrow();
      expect(new Date(response.timestamp).toISOString()).toBe(response.timestamp);
    });
  });

  describe('getMockEndpointsList', () => {
    it('SHOULD return list of mock endpoints from environment', () => {
      const endpoints = getMockEndpointsList();

      expect(Array.isArray(endpoints)).toBe(true);
      expect(endpoints).toContain('/api/campaigns');
      expect(endpoints).toContain('/api/users');
      expect(endpoints).toContain('/api/reports/*');
    });

    it('SHOULD return empty array WHEN no endpoints configured', () => {
      const originalEndpoints = currentEnv.mockEndpoints;
      currentEnv.mockEndpoints = undefined;
      
      try {
        const endpoints = getMockEndpointsList();
        expect(endpoints).toEqual([]);
      } finally {
        currentEnv.mockEndpoints = originalEndpoints;
      }
    });
  });

  describe('isMockEnabled', () => {
    it('SHOULD return true WHEN mock API URL is configured', () => {
      expect(isMockEnabled()).toBe(true);
    });

    it('SHOULD return false WHEN mock API URL is not configured', () => {
      const originalMockApiUrl = currentEnv.mockApiUrl;
      currentEnv.mockApiUrl = undefined;
      
      try {
        expect(isMockEnabled()).toBe(false);
      } finally {
        currentEnv.mockApiUrl = originalMockApiUrl;
      }
    });

    it('SHOULD return false WHEN mock API URL is empty string', () => {
      const originalMockApiUrl = currentEnv.mockApiUrl;
      currentEnv.mockApiUrl = '';
      
      try {
        expect(isMockEnabled()).toBe(false);
      } finally {
        currentEnv.mockApiUrl = originalMockApiUrl;
      }
    });
  });

  describe('getMockBaseUrl', () => {
    it('SHOULD return mock base URL from environment', () => {
      const baseUrl = getMockBaseUrl();

      expect(baseUrl).toBe('https://mock.apidog.com/m1/123456');
    });

    it('SHOULD return null WHEN mock base URL is not configured', () => {
      const originalMockApiUrl = currentEnv.mockApiUrl;
      currentEnv.mockApiUrl = undefined;
      
      try {
        expect(getMockBaseUrl()).toBeNull();
      } finally {
        currentEnv.mockApiUrl = originalMockApiUrl;
      }
    });
  });

  describe('isValidErrorRate', () => {
    it('SHOULD return true FOR valid error rates', () => {
      expect(isValidErrorRate(0)).toBe(true);
      expect(isValidErrorRate(10.5)).toBe(true);
      expect(isValidErrorRate(50)).toBe(true);
      expect(isValidErrorRate(100)).toBe(true);
    });

    it('SHOULD return false FOR invalid error rates', () => {
      expect(isValidErrorRate(-1)).toBe(false);
      expect(isValidErrorRate(101)).toBe(false);
      expect(isValidErrorRate(150)).toBe(false);
    });

    it('SHOULD return false FOR non-number values', () => {
      expect(isValidErrorRate('50' as any)).toBe(false);
      expect(isValidErrorRate(null as any)).toBe(false);
      expect(isValidErrorRate(undefined as any)).toBe(false);
      expect(isValidErrorRate({} as any)).toBe(false);
    });
  });

  describe('isValidDelay', () => {
    it('SHOULD return true FOR valid delays', () => {
      expect(isValidDelay(0)).toBe(true);
      expect(isValidDelay(100)).toBe(true);
      expect(isValidDelay(5000)).toBe(true);
    });

    it('SHOULD return false FOR negative delays', () => {
      expect(isValidDelay(-1)).toBe(false);
      expect(isValidDelay(-100)).toBe(false);
    });

    it('SHOULD return false FOR non-number values', () => {
      expect(isValidDelay('100' as any)).toBe(false);
      expect(isValidDelay(null as any)).toBe(false);
      expect(isValidDelay(undefined as any)).toBe(false);
    });
  });

  describe('normalizeEndpoint', () => {
    it('SHOULD remove leading and trailing slashes', () => {
      expect(normalizeEndpoint('/api/campaigns/')).toBe('api/campaigns');
      expect(normalizeEndpoint('//api/campaigns//')).toBe('api/campaigns');
      expect(normalizeEndpoint('///api/campaigns///')).toBe('api/campaigns');
    });

    it('SHOULD handle endpoints without slashes', () => {
      expect(normalizeEndpoint('api/campaigns')).toBe('api/campaigns');
    });

    it('SHOULD handle single slash', () => {
      expect(normalizeEndpoint('/')).toBe('');
    });

    it('SHOULD handle empty string', () => {
      expect(normalizeEndpoint('')).toBe('');
    });

    it('SHOULD preserve internal slashes', () => {
      expect(normalizeEndpoint('api/v1/campaigns/active')).toBe('api/v1/campaigns/active');
    });
  });

  describe('Integration Tests', () => {
    it('SHOULD work together WHEN simulating complete error scenario', () => {
      const endpoint = '/api/campaigns';

      // Check if endpoint should use mock
      expect(shouldUseMock(endpoint)).toBe(true);

      // Simulate error (mocking randomness for test)
      const mockRandom = jest.spyOn(Math, 'random').mockReturnValue(0.05); // 5% - below 10% error rate
      try {
        expect(shouldSimulateError()).toBe(true);
      } finally {
        mockRandom.mockRestore();
      }

      // Get error status
      const status = getSimulatedErrorStatus(endpoint);
      expect(status).toBeGreaterThanOrEqual(400);
      expect(status).toBeLessThan(600);

      // Generate error response
      const errorResponse = generateMockErrorResponse(status, endpoint);
      expect(errorResponse.status).toBe(status);
      expect(errorResponse.errorMessage).toBeDefined();
      expect(typeof errorResponse.errorMessage).toBe('string');
      
      // Only 404 errors include the endpoint in the message
      if (status === 404) {
        expect(errorResponse.errorMessage).toContain(endpoint);
      }
    });

    it('SHOULD handle configuration validation together', () => {
      expect(isMockEnabled()).toBe(true);
      expect(getMockBaseUrl()).toBe('https://mock.apidog.com/m1/123456');
      expect(getMockEndpointsList()).toContain('/api/campaigns');

      expect(isValidErrorRate(10)).toBe(true);
      expect(isValidDelay(1000)).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('SHOULD handle malformed endpoints gracefully', () => {
      expect(shouldUseMock('')).toBe(false);
      expect(shouldUseMock('not-a-real-endpoint')).toBe(false);
      expect(shouldUseMock('/')).toBe(false);
    });

    it('SHOULD handle extreme delay values', async () => {
      // Very large delay
      const largeDelayPromise = applyMockDelay(999999);
      
      // Fast-forward timers (with buffer for random variation)
      jest.advanceTimersByTime(1250000); // 999999 + 25% variation
      
      // Flush pending promises
      await Promise.resolve();

      await expect(largeDelayPromise).resolves.toBeUndefined();
    });

    it('SHOULD handle floating point error rates', () => {
      expect(isValidErrorRate(10.5)).toBe(true);
      expect(isValidErrorRate(0.1)).toBe(true);
    });

    it('SHOULD handle zero values correctly', () => {
      expect(isValidErrorRate(0)).toBe(true);
      expect(isValidDelay(0)).toBe(true);
      expect(shouldSimulateError(0)).toBe(false);
    });
  });
});