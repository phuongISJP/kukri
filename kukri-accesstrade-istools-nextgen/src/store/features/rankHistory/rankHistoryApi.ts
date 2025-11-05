/**
 * Rank History API Slice
 * RTK Query API for managing publisher rank history data
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiServiceBaseQuery } from '@/store/api/baseQuery';
import {
  PublisherRankSearchRequest,
  PublisherRankSearchResponse,
  PublisherRankData,
} from '@/types/publisher-rank';

/**
 * Rank History API slice with read operations
 */
export const rankHistoryApi = createApi({
  reducerPath: 'rankHistoryApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['RankHistory'],
  endpoints: (builder) => ({
    /**
     * Search publisher rank history
     */
    searchRankHistory: builder.query<PublisherRankSearchResponse, PublisherRankSearchRequest>({
      query: (params) => ({
        url: '/v1/staff/publisher-ranks/search',
        method: 'POST',
        body: params,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.publishers.map(({ id }) => ({ type: 'RankHistory' as const, id })),
              { type: 'RankHistory', id: 'LIST' },
            ]
          : [{ type: 'RankHistory', id: 'LIST' }],
    }),

    /**
     * Get rank history by ID
     */
    getRankHistoryById: builder.query<PublisherRankData, number>({
      query: (id) => ({
        url: `/v1/staff/publisher-ranks/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'RankHistory', id }],
    }),

    /**
     * Export rank history data
     */
    exportRankHistory: builder.mutation<Blob, PublisherRankSearchRequest>({
      query: (params) => ({
        url: '/v1/staff/publisher-ranks/export',
        method: 'POST',
        body: params,
      }),
    }),
  }),
});

// Export hooks for usage in components
export const {
  useSearchRankHistoryQuery,
  useLazySearchRankHistoryQuery,
  useGetRankHistoryByIdQuery,
  useExportRankHistoryMutation,
} = rankHistoryApi;
