/**
 * Session API Slice
 * RTK Query API for searching click session data
 * Endpoint: POST /v1/staff/sessions/get
 */

import {createApi} from '@reduxjs/toolkit/query/react';
import {apiServiceBaseQuery} from '@/store/api/baseQuery';
import {SessionSearchRequest, SessionSearchResponse,} from '@/types/session';

/**
 * Session API slice for click session search operations
 */
export const sessionApi = createApi({
  reducerPath: 'sessionApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['Session'],
  endpoints: (builder) => ({
    /**
     * Search sessions by given IDs
     * POST /v1/staff/sessions/get
     * Maximum 100 IDs per request
     */
    searchSessions: builder.mutation<SessionSearchResponse, SessionSearchRequest>({
      query: (data) => {
        return {
          url: '/v1/staff/sessions/get',
          method: 'POST',
          body: data,
          retries: 0,
        };
      },
      transformResponse: (response: SessionSearchResponse) => {
        console.log('[Session API] searchSessions response:', {
          count: response?.length || 0,
        });

        if (!Array.isArray(response)) {
          console.error('[Session API] Invalid response structure:', response);
          return [];
        }

        return response;
      },
      transformErrorResponse: (error: unknown) => {
        console.error('[Session API] searchSessions error:', error);
        
        const apiError = error as {
          status?: number;
          data?: unknown;
          message?: string;
        };
        
        return {
          status: apiError.status || 500,
          data: apiError.data || null,
          message: apiError.message || 'An error occurred',
        };
      },
    }),
  }),
});

/**
 * Export hooks for usage in components
 */
export const {
  useSearchSessionsMutation,
} = sessionApi;

/**
 * Export reducer and middleware for store configuration
 */
export const sessionApiReducer = sessionApi.reducer;
export const sessionApiMiddleware = sessionApi.middleware;
