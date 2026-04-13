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
          url: `/v2/staff/postback/summary?${queryParams.toString()}`,
          method: 'GET'
        };
      },
      transformResponse: (response: any) => {
        const mapFieldNames = (item: any): PostbackMetricRow => {
          const dateValue = item.targetdate || item.targetDate || item.date || '';
          
          return {
            date: dateValue,
            siteId: Number(item.siteId) || 0,
            totalPostback: Number(item.totalSent ?? item.totalPostback ?? 0),
            totalFailed: Number(item.totalFailure ?? item.totalFailed ?? 0),
            failureRate: Number(item.failureRate ?? 0),
          };
        };

        if (Array.isArray(response)) {
          const mappedData = response.map(mapFieldNames);
          return {
            data: mappedData,
            pagination: { total: mappedData.length, page: 1, limit: 50, pages: mappedData.length > 0 ? 1 : 0 },
            success: true,
          } as PostbackMetricsSearchResponse;
        }
        
        if ('data' in response && 'pagination' in response && !('success' in response)) {
          const mappedData = Array.isArray(response.data) ? response.data.map(mapFieldNames) : [];
          return {
            data: mappedData,
            pagination: response.pagination,
            success: true,
          } as PostbackMetricsSearchResponse;
        }
        
        if ('data' in response && Array.isArray(response.data)) {
          const mappedData = response.data.map(mapFieldNames);
          return {
            ...response,
            data: mappedData,
          } as PostbackMetricsSearchResponse;
        }
        
        return response as PostbackMetricsSearchResponse;
      },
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
          url: `/v2/staff/postback/metrics/export?${queryParams.toString()}`,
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
        url: `/v2/staff/postback/error-details?targetDate=${params.date}&siteId=${params.siteId}`,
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
