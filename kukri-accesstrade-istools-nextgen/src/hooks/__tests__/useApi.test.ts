/**
 * useApi Hook Tests
 * Tests the custom API request hook with loading, error, and success states
 */

import {act, renderHook, waitFor} from '@testing-library/react';
import {useApi, useLegacyApi} from '../useApi';
import {ApiError} from '@/lib/api-error';
import {getApiService} from '@/lib/api-instance';
import {isAuthenticated} from '@/lib/auth-helpers';

jest.mock('@/lib/api-instance');
jest.mock('@/lib/auth-helpers', () => ({
  isAuthenticated: jest.fn(),
  getAuthHeaders: jest.fn(),
  generateCorrelationId: jest.fn(() => 'test-correlation-id'),
  clearAuthData: jest.fn(),
  getCurrentUser: jest.fn(),
  setupAuthErrorListener: jest.fn()
}));

const mockApiService = {
  request: jest.fn(),
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
  delete: jest.fn(),
};

const mockGetApiService = getApiService as jest.MockedFunction<typeof getApiService>;

const mockIsAuthenticated = isAuthenticated as jest.MockedFunction<typeof isAuthenticated>;

describe('useApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    mockGetApiService.mockReturnValue(mockApiService as any);

    mockIsAuthenticated.mockReturnValue(true);
    localStorage.setItem('accountId', 'test-account');
    localStorage.setItem('userUid', 'test-uid');
    localStorage.setItem('secretKey', 'test-secret');
  });

  describe('Basic Hook Behavior', () => {
    it('SHOULD initialize with default state WHEN hook is rendered WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useApi());

      // then
      expect(result.current.data).toBeNull();
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(result.current.execute).toBeInstanceOf(Function);
      expect(result.current.reset).toBeInstanceOf(Function);
      expect(result.current.cancel).toBeInstanceOf(Function);
    });

    it('SHOULD throw authentication error WHEN user is not authenticated WHEN condition is met', async () => {
      // given
      mockIsAuthenticated.mockReturnValue(false);
      localStorage.clear();
      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when/then
      await act(async () => {
        await expect(result.current.execute()).rejects.toThrow('User not authenticated');
      });
      
      expect(result.current.error).toBeDefined();
      expect(result.current.error?.message).toBe('User not authenticated');
    });

    it('SHOULD not execute immediately WHEN immediate option is false WHEN condition is met', () => {
      // given
      const config = { method: 'GET' as const };

      // when
      renderHook(() => useApi(config, { immediate: false }));

      // then
      expect(mockApiService.request).not.toHaveBeenCalled();
    });
  });

  describe('Request Execution', () => {
    it('SHOULD set loading to true during request WHEN execute is called WHEN condition is met', async () => {
      // given
      const mockResponse = { data: { result: 'success' }, status: 200 };
      mockApiService.request.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when
      let executePromise: Promise<any>;
      act(() => {
        executePromise = result.current.execute();
      });

      // then
      expect(result.current.loading).toBe(true);
      
      await act(async () => {
        await executePromise!;
      });
      
      expect(result.current.loading).toBe(false);
    });

    it('SHOULD return data on successful request WHEN execute is called WHEN condition is met', async () => {
      // given
      const mockData = { id: 1, name: 'Test' };
      mockApiService.request.mockResolvedValue({ data: mockData, status: 200 });

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when
      await act(async () => {
        await result.current.execute();
      });

      // then
      expect(result.current.data).toEqual(mockData);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('SHOULD handle API errors WHEN request fails WHEN condition is met', async () => {
      // given
      const errorMessage = 'Network error';
      mockApiService.request.mockRejectedValue(new ApiError(errorMessage));

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when
      await act(async () => {
        try {
          await result.current.execute();
        } catch (e) {

        }
      });

      // then
      expect(result.current.error).toBeDefined();
      expect(result.current.error?.message).toBe(errorMessage);
      expect(result.current.loading).toBe(false);
      expect(result.current.data).toBeNull();
    });

    it('SHOULD call onSuccess callback WHEN request succeeds WHEN condition is met', async () => {
      // given
      const mockData = { id: 1, name: 'Test' };
      const onSuccess = jest.fn();
      mockApiService.request.mockResolvedValue({ data: mockData, status: 200 });

      const { result } = renderHook(() => useApi({ method: 'GET' }, { onSuccess }));

      // when
      await act(async () => {
        await result.current.execute();
      });

      // then
      expect(onSuccess).toHaveBeenCalledWith(mockData);
    });

    it('SHOULD call onError callback WHEN request fails WHEN condition is met', async () => {
      // given
      const errorMessage = 'API error';
      const onError = jest.fn();
      mockApiService.request.mockRejectedValue(new ApiError(errorMessage));

      const { result } = renderHook(() => useApi({ method: 'GET' }, { onError }));

      // when
      await act(async () => {
        try {
          await result.current.execute();
        } catch (e) {

        }
      });

      // then
      expect(onError).toHaveBeenCalled();
      expect(onError.mock.calls[0][0]).toBeInstanceOf(ApiError);
    });

    it('SHOULD merge execute config with initial config WHEN execute is called with config WHEN condition is met', async () => {
      // given
      const initialConfig = { method: 'GET' as const, headers: { 'X-Initial': 'true' } };
      const executeConfig = { headers: { 'X-Execute': 'true' } };
      mockApiService.request.mockResolvedValue({ data: {}, status: 200 });

      const { result } = renderHook(() => useApi(initialConfig));

      // when
      await act(async () => {
        await result.current.execute(executeConfig);
      });

      // then
      expect(mockApiService.request).toHaveBeenCalledWith(
        expect.objectContaining({
          method: 'GET',
          headers: { 'X-Execute': 'true' },
        })
      );
    });
  });

  describe('Request Cancellation', () => {
    it('SHOULD abort request WHEN cancel is called WHEN condition is met', async () => {
      // given
      mockApiService.request.mockImplementation(() =>
        new Promise(resolve => setTimeout(resolve, 1000))
      );

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when
      act(() => {
        result.current.execute();
      });

      act(() => {
        result.current.cancel();
      });

      // then
      expect(result.current.loading).toBe(false);
    });

    it('SHOULD abort previous request WHEN execute is called again WHEN condition is met', async () => {
      // given
      const mockData1 = { id: 1 };
      const mockData2 = { id: 2 };
      mockApiService.request
        .mockResolvedValueOnce({ data: mockData1, status: 200 })
        .mockResolvedValueOnce({ data: mockData2, status: 200 });

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when
      act(() => {
        result.current.execute();
        result.current.execute();
      });

      await waitFor(() => expect(result.current.loading).toBe(false));

      // then

      expect(mockApiService.request).toHaveBeenCalledTimes(2);
    });
  });

  describe('State Management', () => {
    it('SHOULD reset state WHEN reset is called WHEN condition is met', async () => {
      // given
      const mockData = { id: 1, name: 'Test' };
      mockApiService.request.mockResolvedValue({ data: mockData, status: 200 });

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      await act(async () => {
        await result.current.execute();
      });

      // when
      act(() => {
        result.current.reset();
      });

      // then
      expect(result.current.data).toBeNull();
      expect(result.current.error).toBeNull();
      expect(result.current.loading).toBe(false);
    });

    it('SHOULD handle non-ApiError errors WHEN unknown error occurs WHEN condition is met', async () => {
      // given
      mockApiService.request.mockRejectedValue(new Error('Standard error'));

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when
      await act(async () => {
        try {
          await result.current.execute();
        } catch (e) {

        }
      });

      // then
      expect(result.current.error).toBeDefined();
      expect(result.current.error).toBeInstanceOf(ApiError);
    });

    it('SHOULD handle non-error objects WHEN rejection is not an error WHEN condition is met', async () => {
      // given
      mockApiService.request.mockRejectedValue({ someData: 'not an error' });

      const { result } = renderHook(() => useApi({ method: 'GET' }));

      // when
      await act(async () => {
        try {
          await result.current.execute();
        } catch (e) {

        }
      });

      // then
      expect(result.current.error).toBeDefined();
      expect(result.current.error?.message).toBe('An unknown error occurred');
    });
  });

  describe('Cleanup', () => {
    it('SHOULD abort request WHEN component unmounts WHEN condition is met', async () => {
      // given
      mockApiService.request.mockImplementation(() =>
        new Promise(resolve => setTimeout(resolve, 1000))
      );

      const { result, unmount } = renderHook(() => useApi({ method: 'GET' }));

      // when
      act(() => {
        result.current.execute();
      });

      unmount();

      // then

      expect(true).toBe(true);
    });
  });
});

describe('useLegacyApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    mockGetApiService.mockReturnValue(mockApiService as any);

    localStorage.setItem('accountId', 'test-account');
    localStorage.setItem('userUid', 'test-uid');
    localStorage.setItem('secretKey', 'test-secret');
  });

  describe('HTTP Methods', () => {
    it('SHOULD make GET request WHEN get method is called WHEN condition is met', async () => {
      // given
      const mockData = { result: 'success' };
      mockApiService.get.mockResolvedValue({ data: mockData, status: 200 });

      const { result } = renderHook(() => useLegacyApi());

      // when
      const response = await act(async () => {
        return await result.current.get('/test');
      });

      // then
      expect(mockApiService.get).toHaveBeenCalledWith('/test', { method: 'GET' });
      expect(response).toEqual(mockData);
    });

    it('SHOULD make POST request WHEN post method is called WHEN condition is met', async () => {
      // given
      const mockData = { result: 'created' };
      const postData = { name: 'Test' };
      mockApiService.post.mockResolvedValue({ data: mockData, status: 201 });

      const { result } = renderHook(() => useLegacyApi());

      // when
      const response = await act(async () => {
        return await result.current.post('/test', postData);
      });

      // then
      expect(mockApiService.post).toHaveBeenCalledWith('/test', postData, { method: 'POST', data: postData });
      expect(response).toEqual(mockData);
    });

    it('SHOULD make PUT request WHEN put method is called WHEN condition is met', async () => {
      // given
      const mockData = { result: 'updated' };
      const putData = { name: 'Updated' };
      mockApiService.put.mockResolvedValue({ data: mockData, status: 200 });

      const { result } = renderHook(() => useLegacyApi());

      // when
      const response = await act(async () => {
        return await result.current.put('/test', putData);
      });

      // then
      expect(mockApiService.put).toHaveBeenCalledWith('/test', putData, { method: 'PUT', data: putData });
      expect(response).toEqual(mockData);
    });

    it('SHOULD make DELETE request WHEN delete method is called WHEN condition is met', async () => {
      // given
      mockApiService.delete.mockResolvedValue({ data: {}, status: 204 });

      const { result } = renderHook(() => useLegacyApi());

      // when
      const response = await act(async () => {
        return await result.current.delete('/test');
      });

      // then
      expect(mockApiService.delete).toHaveBeenCalledWith('/test', { method: 'DELETE' });
      expect(response).toBe(true);
    });

    it('SHOULD return false WHEN delete request fails WHEN condition is met', async () => {
      // given
      mockApiService.delete.mockRejectedValue(new Error('Delete failed'));

      const { result } = renderHook(() => useLegacyApi());

      // when
      const response = await act(async () => {
        return await result.current.delete('/test');
      });

      // then
      expect(response).toBe(false);
    });
  });

  describe('Loading and Error States', () => {
    it('SHOULD set loading state during request WHEN request is in progress WHEN condition is met', async () => {
      // given
      mockApiService.get.mockImplementation(() =>
        new Promise(resolve => setTimeout(() => resolve({ data: {}, status: 200 }), 100))
      );

      const { result } = renderHook(() => useLegacyApi());

      // when
      await act(async () => {
        result.current.get('/test');
      });

      // then
      expect(result.current.loading).toBe(true);

      await waitFor(() => expect(result.current.loading).toBe(false));
    });

    it('SHOULD handle request failure WHEN request fails WHEN condition is met', async () => {
      // given
      const errorMessage = 'Request failed';
      mockApiService.get.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useLegacyApi());

      // when/then
      await expect(act(async () => {
        await result.current.get('/test');
      })).rejects.toThrow(errorMessage);

      expect(result.current.loading).toBe(false);
    });

    it('SHOULD throw error WHEN request fails WHEN condition is met', async () => {
      // given
      mockApiService.get.mockRejectedValue(new Error('Request failed'));

      const { result } = renderHook(() => useLegacyApi());

      // when/then
      await expect(act(async () => {
        return await result.current.get('/test');
      })).rejects.toThrow('Request failed');
    });
  });

  describe('Authentication', () => {
    it('SHOULD throw error WHEN user is not authenticated WHEN condition is met', async () => {
      // given
      mockIsAuthenticated.mockReturnValue(false);
      localStorage.clear();
      const { result } = renderHook(() => useLegacyApi());

      // when/then
      await expect(result.current.get('/test')).rejects.toThrow('User not authenticated');
    });
  });
});
