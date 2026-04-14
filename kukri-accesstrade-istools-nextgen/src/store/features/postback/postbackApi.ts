import { createApi } from '@reduxjs/toolkit/query/react';
import { apiServiceBaseQuery } from '@/store/api/baseQuery';
import {
  PostbackMetricsSearchRequest,
  PostbackMetricsSearchResponse,
  PostbackMetricRow,
  FailedPostbackDetailsRequest,
  FailedPostbackDetailsResponse,
  FailedPostbackDetail,
} from '@/types/postback';
import { transformPostbackMetricsResponse } from './postbackApi.utils';

export const postbackApi = createApi({
  reducerPath: 'postbackApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['PostbackMetrics'],
  endpoints: (builder) => ({
    searchPostbackMetrics: builder.query<PostbackMetricsSearchResponse, PostbackMetricsSearchRequest>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append('reportDateFrom', params.reportDateFrom);
        queryParams.append('reportDateTo', params.reportDateTo);
        if (params.siteIds) {
          queryParams.append('siteIds', params.siteIds);
        }
        if (params.page) {
          queryParams.append('page', String(params.page));
        }
        if (params.limit) {
          queryParams.append('limit', String(params.limit));
        }
        return {
          url: `/v1/staff/postback/summary?${queryParams.toString()}`,
          method: 'GET'
        };
      },
      transformResponse: transformPostbackMetricsResponse,
      providesTags: (result) =>
        result
          ? [
              ...result.data.map((_, index) => ({ type: 'PostbackMetrics' as const, id: index })),
              { type: 'PostbackMetrics', id: 'LIST' },
            ]
          : [{ type: 'PostbackMetrics', id: 'LIST' }],
    }),

    getPostbackMetricsBySiteId: builder.query<PostbackMetricRow[], number>({
      query: (siteId) => ({
        url: `/v1/staff/postback-monitoring/sites/${siteId}/metrics`,
        method: 'GET',
      }),
      providesTags: (result, error, siteId) => [{ type: 'PostbackMetrics', id: `site-${siteId}` }],
    }),

    exportPostbackMetrics: builder.mutation<Blob, PostbackMetricsSearchRequest>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append('reportDateFrom', params.reportDateFrom);
        queryParams.append('reportDateTo', params.reportDateTo);
        if (params.siteIds) {
          queryParams.append('siteIds', params.siteIds);
        }
        return {
          url: `/v1/staff/postback/metrics/export?${queryParams.toString()}`,
          method: 'GET',
        };
      },
    }),

    /**
     * Get failed postback details for a specific date and site ID
     * Using local Next.js API route as temporary mock until real API is implemented
     */
    getFailedPostbackDetails: builder.query<FailedPostbackDetailsResponse, FailedPostbackDetailsRequest>({
      query: (params) => ({
        url: `/v1/staff/postback/error-details?targetDate=${params.date}&siteId=${params.siteId}`,
        method: 'GET'
      }),
      transformResponse: (response: any): FailedPostbackDetailsResponse => {
        const mapApiToDetail = (item: any): FailedPostbackDetail => ({
          conversionId: String(item.conversionId),
          postbackUrl: item.postbackUrl || '',
          errorMessage: item.postbackErrorDetails || '',
          retryCount: Number(item.postbackErrorCount ?? 0),
        });

        if (response && 'data' in response && Array.isArray(response.data)) {
          return {
            data: response.data.map(mapApiToDetail),
            success: response.success ?? true,
            message: response.message,
            total: response.total ?? response.data.length,
          };
        }
        
        // If response is just an array, wrap it
        if (Array.isArray(response)) {
          return {
            data: response.map(mapApiToDetail),
            success: true,
            total: response.length,
          };
        }

        if (response && typeof response === 'object' && 'conversionId' in response) {
          return {
            data: [mapApiToDetail(response)],
            success: true,
            total: 1,
          };
        }
        
        // Fallback to empty data
        return {
          data: [],
          success: true,
          total: 0,
        };
      },
      providesTags: (result, error, params) => [
        { type: 'PostbackMetrics', id: `failed-${params.date}-${params.siteId}` },
      ],
    }),
  }),
});

export const {
  useSearchPostbackMetricsQuery,
  useLazySearchPostbackMetricsQuery,
  useGetPostbackMetricsBySiteIdQuery,
  useExportPostbackMetricsMutation,
  useGetFailedPostbackDetailsQuery,
  useLazyGetFailedPostbackDetailsQuery,
} = postbackApi;
