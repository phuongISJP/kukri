/**
 * Refresh Status API Slice
 * RTK Query API for fetching data refresh status
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { RefreshStatusResponse } from '@/types/refresh-status';
import { apiServiceBaseQuery } from '@/store/api/baseQuery';


/**
 * Refresh Status API slice
 * Currently using Apidog mock API for development
 */
export const refreshStatusApi = createApi({
  reducerPath: 'refreshStatusApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['RefreshStatus'],
  endpoints: (builder) => ({
    /**
     * Get refresh status data
     */
    getRefreshStatus: builder.query<RefreshStatusResponse['data'], void>({
      query: () => ({
        url: '/v1/staff/refresh-status',
        method: 'GET',
      }),
      transformResponse: (response: RefreshStatusResponse | RefreshStatusResponse['data']) => {
        // Handle both wrapped response { success, data } and direct data response
        if ('success' in response && 'data' in response) {
          return response.data;
        }
        return response as RefreshStatusResponse['data'];
      },
      providesTags: ['RefreshStatus'],
    }),
  }),
});

export const { useGetRefreshStatusQuery } = refreshStatusApi;
