'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { DependencyList } from 'react';
import { ApiRequestConfig, ApiResponse, HttpMethod } from '@/types/api';
import { ApiError } from '@/lib/api-error';
import { getApiService } from '@/lib/api-instance';
import { isAuthenticated } from '@/lib/auth-helpers';

export interface UseApiOptions<T = unknown> {
  immediate?: boolean;
  onSuccess?: (data: T) => void;
  onError?: (error: ApiError) => void;
  dependencies?: DependencyList;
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
      setData(response.data);

      if (options?.onSuccess) {
        options.onSuccess(response.data);
      }

      return response.data;
    } catch (err: unknown) {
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
      setLoading(false);
      abortControllerRef.current = null;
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

export default useApi;
