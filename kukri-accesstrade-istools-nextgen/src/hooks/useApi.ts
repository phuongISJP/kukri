'use client';

import type { DependencyList } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiRequestConfig, ApiResponse, HttpMethod } from '@/types/api';
import { ApiError } from '@/lib/api-error';
import { getApiService } from '@/lib/api-instance';
import { isAuthenticated } from '@/lib/auth-helpers';

export interface UseApiOptions<T = unknown> {
  immediate?: boolean;
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError) => void;
  dependencies?: DependencyList;
  useMock?: boolean;
  mockDelay?: number;
  mockErrorRate?: number;
}

export interface UseApiReturn<T = unknown> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
  execute: (config?: ApiRequestConfig) => Promise<T>;
  reset: () => void;
  cancel: () => void;
}

/**
 * Enhanced useApi hook that uses the new centralized API service
 */
export function useApi<T = unknown>(
  config?: ApiRequestConfig,
  options?: UseApiOptions<T>
): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const apiService = getApiService();

  const execute = useCallback(async (executeConfig?: ApiRequestConfig): Promise<T> => {
    if (!isAuthenticated()) {
      const authError = new ApiError('User not authenticated');
      setError(authError);
      throw authError;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    const finalConfig: ApiRequestConfig = {
      ...config,
      ...executeConfig,
      signal: abortControllerRef.current.signal,
    };

    setLoading(true);
    setError(null);

    try {
      const response: ApiResponse<T> = await apiService.request<T>(finalConfig);

      // Check if aborted
      if (abortControllerRef.current?.signal.aborted) {
        return response.data;
      }

      setData(response.data);

      if (options?.onSuccess) {
        options.onSuccess(response.data);
      }

      return response.data;
    } catch (err: unknown) {
      if (abortControllerRef.current?.signal.aborted) {
        throw err;
      }

      let message = 'An unknown error occurred';
      if (typeof err === 'object' && err !== null && 'message' in err) {
        const maybeMessage = (err as { message?: unknown }).message;
        if (typeof maybeMessage === 'string') {
          message = maybeMessage;
        }
      }
      const apiError = err instanceof ApiError ? err : new ApiError(message);
      setError(apiError);

      if (options?.onError) {
        options.onError(apiError);
      }

      throw apiError;
    } finally {
      // Only reset if active
      if (abortControllerRef.current === null || abortControllerRef.current.signal === finalConfig.signal) {
        setLoading(false);
        if (abortControllerRef.current?.signal === finalConfig.signal) {
          abortControllerRef.current = null;
        }
      }
    }
  }, [config, options, apiService]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (options?.immediate && config) {
      execute();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options?.immediate, config, execute, ...(options?.dependencies ?? [])]); // Dynamic dependencies spread is intentional

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
    cancel,
  };
}

/**
 * Legacy compatibility hook that maintains the old API
 */
export function useLegacyApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const apiService = getApiService();

  const handleRequest = async <T>(
    method: string,
    path: string,
    data?: unknown
  ): Promise<T> => {
    const authStatus = isAuthenticated();
    if (!authStatus) {
      throw new Error('User not authenticated');
    }

    setLoading(true);
    setError(null);

    try {
      const config: ApiRequestConfig = {
        method: method.toUpperCase() as HttpMethod,
        data,
      };

      let response: ApiResponse<T>;
      switch (method.toUpperCase()) {
        case 'GET':
          response = await apiService.get<T>(path, config);
          break;
        case 'POST':
          response = await apiService.post<T>(path, data, config);
          break;
        case 'PUT':
          response = await apiService.put<T>(path, data, config);
          break;
        case 'DELETE':
          response = await apiService.delete<T>(path, config);
          break;
        default:
          const fullConfig: ApiRequestConfig = { ...config, method: method.toUpperCase() as HttpMethod };
          response = await apiService.request<T>(fullConfig);
      }
      return response.data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const get = <T = unknown>(path: string): Promise<T> => {
    return handleRequest<T>('GET', path);
  };

  const post = <T = unknown>(path: string, data: unknown): Promise<T> => {
    return handleRequest<T>('POST', path, data);
  };

  const put = <T = unknown>(path: string, data: unknown): Promise<T> => {
    return handleRequest<T>('PUT', path, data);
  };

  const deleteRequest = async (path: string): Promise<boolean> => {
    try {
      await handleRequest('DELETE', path);
      return true;
    } catch {
      return false;
    }
  };

  return {
    get,
    post,
    put,
    delete: deleteRequest,
    loading,
    error,
  };
}

/**
 * Enhanced useApi hook with mock support
 */
export function useApiWithMock<T = unknown>(
  config?: ApiRequestConfig,
  options?: UseApiOptions<T>
): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const apiService = getApiService();

  const execute = useCallback(async (executeConfig?: ApiRequestConfig): Promise<T> => {
    if (!isAuthenticated()) {
      const authError = new ApiError('User not authenticated');
      setError(authError);
      throw authError;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    const finalConfig: ApiRequestConfig = {
      ...config,
      ...executeConfig,
      signal: abortControllerRef.current.signal,
    };

    setLoading(true);
    setError(null);

    try {
      let response: ApiResponse<T>;

      // Use mock or real API based on options
      if (options?.useMock) {
        // Use mock with delay if specified
        if (options.mockDelay !== undefined) {
          if (finalConfig.method === 'POST' || finalConfig.method === 'PUT' || finalConfig.method === 'PATCH') {
            response = await apiService.postMockWithDelay<T>(finalConfig.url || '', finalConfig.data, { ...finalConfig, mockDelay: options.mockDelay });
          } else {
            response = await apiService.getMockWithDelay<T>(finalConfig.url || '', { ...finalConfig, mockDelay: options.mockDelay });
          }
        } else {
          // Use regular mock methods
          response = await apiService.request<T>({ ...finalConfig, baseURL: apiService.getConfig().mockBaseUrl });
        }
      } else {
        // Use smart override or real API
        response = await apiService.requestWithOverride<T>(finalConfig);
      }

      // Check if this request was aborted/superseded
      if (abortControllerRef.current?.signal.aborted) {
        return response.data; // Or throw? If aborted, we usually don't want to update state
      }

      setData(response.data);

      if (options?.onSuccess) {
        options.onSuccess(response.data);
      }

      return response.data;
    } catch (err: unknown) {
      if (abortControllerRef.current?.signal.aborted) {
        // Ignore errors from aborted requests
        throw err;
      }

      let message = 'An unknown error occurred';
      if (typeof err === 'object' && err !== null && 'message' in err) {
        const maybeMessage = (err as { message?: unknown }).message;
        if (typeof maybeMessage === 'string') {
          message = maybeMessage;
        }
      }
      const apiError = err instanceof ApiError ? err : new ApiError(message);
      setError(apiError);

      if (options?.onError) {
        options.onError(apiError);
      }

      throw apiError;
    } finally {
      // Only reset loading if this is the ACTIVE request (not superseded)
      if (abortControllerRef.current === null || abortControllerRef.current.signal === finalConfig.signal) {
        setLoading(false);
        if (abortControllerRef.current?.signal === finalConfig.signal) {
          abortControllerRef.current = null;
        }
      }
    }
  }, [config, options, apiService]);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (options?.immediate && config) {
      execute().catch(() => {
        // Error is already handled in execute() via setError and onError option
        // Prevent unhandled promise rejection in useEffect
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options?.immediate, config, execute, ...(options?.dependencies ?? [])]); // Dynamic dependencies spread is intentional

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
    cancel,
  };
}

/**
 * Convenience hook for making mock API calls with automatic environment-based routing
 */
export function useSmartApi<T = unknown>(
  config?: ApiRequestConfig,
  options?: UseApiOptions<T>
): UseApiReturn<T> {
  // Force use of smart override functionality
  const smartOptions = { ...options, useMock: false }; // Let requestWithOverride handle the logic
  return useApiWithMock<T>(config, smartOptions);
}

/**
 * Convenience hook specifically for mock API calls
 */
export function useMockApi<T = unknown>(
  config?: ApiRequestConfig,
  options?: Omit<UseApiOptions<T>, 'useMock'> & { mockDelay?: number }
): UseApiReturn<T> {
  // Force use of mock API
  const mockOptions = { ...options, useMock: true };
  return useApiWithMock<T>(config, mockOptions);
}

export default useApi;
