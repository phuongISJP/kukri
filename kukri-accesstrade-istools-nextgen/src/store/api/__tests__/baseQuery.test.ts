/**
 * Base Query Tests
 * Tests custom base query integration with ApiService
 */

import { apiServiceBaseQuery } from '../baseQuery';
import { getApiService } from '@/lib/api-instance';
import { ApiError } from '@/lib/api-error';

// Mock the API instance
jest.mock('@/lib/api-instance', () => ({
  getApiService: jest.fn(),
}));

const mockGetApiService = getApiService as jest.MockedFunction<typeof getApiService>;

describe('apiServiceBaseQuery', () => {
  let mockApiService: any;

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Create mock API service
    mockApiService = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      patch: jest.fn(),
      delete: jest.fn(),
    };
    
    mockGetApiService.mockReturnValue(mockApiService);
  });

  describe('GET requests', () => {
    it('SHOULD handle GET request successfully WHEN valid parameters provided WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1, name: 'test' } };
      mockApiService.get.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test',
        method: 'GET' as const,
        params: { page: 1 },
        headers: { 'Content-Type': 'application/json' },
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith('/test', {
        params: { page: 1 },
        headers: { 'Content-Type': 'application/json' },
      });
      expect(result).toEqual({ data: { id: 1, name: 'test' } });
    });

    it('SHOULD handle GET request with retries WHEN retries parameter provided WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1, name: 'test' } };
      mockApiService.get.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test',
        method: 'GET' as const,
        retries: 3,
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith('/test', {
        retries: 3,
      });
      expect(result).toEqual({ data: { id: 1, name: 'test' } });
    });
  });

  describe('POST requests', () => {
    it('SHOULD handle POST request successfully WHEN valid parameters provided WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1, created: true } };
      mockApiService.post.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test',
        method: 'POST' as const,
        body: { name: 'test' },
        headers: { 'Content-Type': 'application/json' },
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.post).toHaveBeenCalledWith('/test', { name: 'test' }, {
        headers: { 'Content-Type': 'application/json' },
      });
      expect(result).toEqual({ data: { id: 1, created: true } });
    });
  });

  describe('PUT requests', () => {
    it('SHOULD handle PUT request successfully WHEN valid parameters provided WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1, updated: true } };
      mockApiService.put.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test/1',
        method: 'PUT' as const,
        body: { name: 'updated' },
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.put).toHaveBeenCalledWith('/test/1', { name: 'updated' }, {});
      expect(result).toEqual({ data: { id: 1, updated: true } });
    });
  });

  describe('PATCH requests', () => {
    it('SHOULD handle PATCH request successfully WHEN valid parameters provided WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1, patched: true } };
      mockApiService.patch.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test/1',
        method: 'PATCH' as const,
        body: { status: 'active' },
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.patch).toHaveBeenCalledWith('/test/1', { status: 'active' }, {});
      expect(result).toEqual({ data: { id: 1, patched: true } });
    });
  });

  describe('DELETE requests', () => {
    it('SHOULD handle DELETE request successfully WHEN valid parameters provided WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { deleted: true } };
      mockApiService.delete.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test/1',
        method: 'DELETE' as const,
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.delete).toHaveBeenCalledWith('/test/1', {});
      expect(result).toEqual({ data: { deleted: true } });
    });
  });

  describe('Error handling', () => {
    it('SHOULD handle ApiError correctly WHEN API service throws ApiError WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Not Found', 404, 'Not Found', {}, null, {
        data: { error: 'Resource not found' },
        status: 404,
        statusText: 'Not Found',
        headers: {},
        config: {},
      });
      mockApiService.get.mockRejectedValue(apiError);
      
      const args = {
        url: '/test',
        method: 'GET' as const,
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(result).toEqual({
        error: {
          status: 404,
          data: { error: 'Resource not found' },
          error: 'Not Found',
        },
      });
    });

    it('SHOULD handle generic error correctly WHEN API service throws generic error WHEN condition is met', async () => {
      // given
      const genericError = new Error('Network error');
      mockApiService.get.mockRejectedValue(genericError);
      
      const args = {
        url: '/test',
        method: 'GET' as const,
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(result).toEqual({
        error: {
          status: 500,
          data: null,
          error: 'Network error',
        },
      });
    });

    it('SHOULD handle unknown error correctly WHEN API service throws unknown error WHEN condition is met', async () => {
      // given
      const unknownError = 'String error';
      mockApiService.get.mockRejectedValue(unknownError);
      
      const args = {
        url: '/test',
        method: 'GET' as const,
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(result).toEqual({
        error: {
          status: 500,
          data: null,
          error: 'An unknown error occurred',
        },
      });
    });
  });

  describe('Default method handling', () => {
    it('SHOULD default to GET method WHEN method not specified WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1 } };
      mockApiService.get.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test',
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith('/test', {});
      expect(result).toEqual({ data: { id: 1 } });
    });
  });

  describe('Configuration handling', () => {
    it('SHOULD pass all configuration options WHEN making API call WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1 } };
      mockApiService.get.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test',
        method: 'GET' as const,
        params: { page: 1, limit: 10 },
        headers: { 'Authorization': 'Bearer token' },
        retries: 2,
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith('/test', {
        params: { page: 1, limit: 10 },
        headers: { 'Authorization': 'Bearer token' },
        retries: 2,
      });
      expect(result).toEqual({ data: { id: 1 } });
    });

    it('SHOULD handle undefined retries WHEN retries not provided WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { id: 1 } };
      mockApiService.get.mockResolvedValue(mockResponse);
      
      const args = {
        url: '/test',
        method: 'GET' as const,
        params: { page: 1 },
      };

      // when
      const result = await apiServiceBaseQuery(args, {} as any, {} as any);

      // then
      expect(mockApiService.get).toHaveBeenCalledWith('/test', {
        params: { page: 1 },
      });
      expect(result).toEqual({ data: { id: 1 } });
    });
  });
});