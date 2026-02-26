/**
 * Custom base query for RTK Query that wraps the existing ApiService
 * This maintains all existing features: interceptors, retry logic, caching, logging
 * 
 * Note: RTK Query's retry logic is disabled since ApiService handles retries internally
 */

import { BaseQueryFn } from '@reduxjs/toolkit/query';
import { getApiService } from '@/lib/api-instance';
import { ApiError } from '@/lib/api-error';
import type { ApiRequestConfig } from '@/types/api';

interface CustomBaseQueryArgs {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
  retries?: number;
  /** When true, calls getMock() using NEXT_PUBLIC_MOCK_API_URL as baseURL */
  useMock?: boolean;
}

interface CustomBaseQueryError {
  status: number;
  data: unknown;
  error: string;
}

/**
 * Custom base query that integrates with existing ApiService
 * Preserves all existing functionality while enabling RTK Query features
 */
export const apiServiceBaseQuery: BaseQueryFn<
  CustomBaseQueryArgs,
  unknown,
  CustomBaseQueryError
> = async (args) => {
  const apiService = getApiService();
  const { url, method = 'GET', body, params, headers, retries, useMock } = args;
  try {
    let response;

    const config: ApiRequestConfig = {
      ...(retries !== undefined && { retries }),
      ...(headers && { headers }),
      ...(params && { params }),
    };

    if (useMock) {
      switch (method) {
        case 'GET':
          response = await apiService.getMock(url, config);
          break;
        case 'POST':
          response = await apiService.postMock(url, body, config);
          break;
        case 'PUT':
          response = await apiService.putMock(url, body, config);
          break;
        case 'PATCH':
          response = await apiService.patchMock(url, body, config);
          break;
        case 'DELETE':
          response = await apiService.deleteMock(url, config);
          break;
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
    } else {
      switch (method) {
        case 'GET':
          response = await apiService.get(url, config);
          break;
        case 'POST':
          response = await apiService.post(url, body, config);
          break;
        case 'PUT':
          response = await apiService.put(url, body, config);
          break;
        case 'PATCH':
          response = await apiService.patch(url, body, config);
          break;
        case 'DELETE':
          response = await apiService.delete(url, config);
          break;
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
    }

    return { data: response.data };
  } catch (error) {
    if (error instanceof ApiError) {
      return {
        error: {
          status: error.status || 500,
          data: error.response?.data,
          error: error.message,
        },
      };
    }

    return {
      error: {
        status: 500,
        data: null,
        error: error instanceof Error ? error.message : 'An unknown error occurred',
      },
    };
  }
};
