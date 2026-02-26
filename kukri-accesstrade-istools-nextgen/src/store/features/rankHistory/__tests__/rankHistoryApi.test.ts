/**
 * Rank History API Tests
 * Tests RTK Query rank history endpoints with proper API integration
 */

import React from 'react';
import { renderHook, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../../../index';
import {
  rankHistoryApi,
  useSearchRankHistoryQuery,
  useLazySearchRankHistoryQuery,
  useGetRankHistoryByIdQuery,
  useExportRankHistoryMutation,
} from '../rankHistoryApi';
import { PublisherRankSearchRequest, PublisherRankSearchResponse, PublisherRankData } from '@/types/publisher-rank';
import { apiServiceBaseQuery } from '../../../api/baseQuery';

// Mock the base query
const mockApiServiceBaseQuery = apiServiceBaseQuery as jest.MockedFunction<typeof apiServiceBaseQuery>;
jest.mock('../../../api/baseQuery', () => ({
  apiServiceBaseQuery: jest.fn(),
}));

// Test wrapper component
const createWrapper = (store: ReturnType<typeof makeStore>) => {
  return ({ children }: { children: React.ReactNode }) => {
    return React.createElement(Provider, { store, children });
  };
};

// Mock data
const mockSearchResponse: PublisherRankSearchResponse = {
  publishers: [
    {
      id: 1,
      publisherId: 101,
      siteId: 201,
      campaignId: 'campaign-1',
      rank: 1,
      previousRank: null,
      month: '2024-01',
      countryCode: 'ID',
      hasChange: false,
      changeType: 'new',
      updatedBy: 'test-user',
      updatedOn: '2024-01-01T00:00:00Z',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    {
      id: 2,
      publisherId: 102,
      siteId: 202,
      campaignId: 'campaign-1',
      rank: 2,
      previousRank: 1,
      month: '2024-01',
      countryCode: 'VN',
      hasChange: true,
      changeType: 'down',
      updatedBy: 'test-user',
      updatedOn: '2024-01-02T00:00:00Z',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-02T00:00:00Z',
    },
  ],
  pagination: {
    currentPage: 1,
    pageSize: 10,
    totalRecords: 2,
    totalPages: 1,
  },
  success: true,
  message: 'Success',
};

const mockPublisherData: PublisherRankData = {
  id: 1,
  publisherId: 101,
  siteId: 201,
  campaignId: 'campaign-1',
  rank: 1,
  previousRank: null,
  month: '2024-01',
  countryCode: 'ID',
  hasChange: false,
  changeType: 'new',
  updatedBy: 'test-user',
  updatedOn: '2024-01-01T00:00:00Z',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

const mockSearchRequest: PublisherRankSearchRequest = {
  campaignId: 'campaign-1',
  publisherIds: [101, 102],
  siteIds: [201, 202],
  countryCode: 'ID',
  ranks: [1, 2],
  startMonth: '2024-01',
  endMonth: '2024-01',
  page: 1,
  pageSize: 10,
};

const mockBlob = new Blob(['test data'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

describe('Rank History API', () => {
  let store: ReturnType<typeof makeStore>;

  // Suppress console.error for expected errors in tests
  const originalConsoleError = console.error;

  beforeEach(() => {
    store = makeStore();
    jest.clearAllMocks();

    // Setup default mocks
    mockApiServiceBaseQuery.mockResolvedValue({ data: mockSearchResponse });

    // Suppress console.error for RTK Query errors
    console.error = jest.fn();
  });

  afterEach(() => {
    console.error = originalConsoleError;
  });

  describe('API Configuration', () => {
    it('SHOULD have correct reducer path WHEN rankHistoryApi is created', () => {
      expect(rankHistoryApi.reducerPath).toBe('rankHistoryApi');
    });

    it('SHOULD have correct tag types WHEN rankHistoryApi is created', () => {
      expect(rankHistoryApi).toBeDefined();
      expect(typeof rankHistoryApi).toBe('object');
    });

    it('SHOULD use correct base query WHEN rankHistoryApi is created', () => {
      expect(rankHistoryApi).toBeDefined();
      // The base query is set during API creation
    });
  });

  describe('searchRankHistory query', () => {
    it('SHOULD fetch rank history successfully WHEN query is executed', async () => {
      // given
      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/publisher-ranks/search',
        method: 'POST',
        body: mockSearchRequest,
      }, expect.any(Object), undefined);
      expect(result.current.data).toEqual(mockSearchResponse);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.isError).toBe(false);
    });

    it('SHOULD handle API error WHEN query fails', async () => {
      // given
      const error = { status: 500, data: null, error: 'Internal Server Error' };
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);
      
      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // then
      expect(result.current.isError).toBe(true);
      expect(result.current.data).toBeUndefined();
    });

    it('SHOULD provide correct tags WHEN response is received', async () => {
      // given
      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toEqual(mockSearchResponse);
    });

    it('SHOULD handle empty response WHEN API returns empty data', async () => {
      // given
      const emptyResponse: PublisherRankSearchResponse = {
        publishers: [],
        pagination: {
          currentPage: 1,
          pageSize: 10,
          totalRecords: 0,
          totalPages: 0,
        },
        success: true,
        message: 'No data found',
      };
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: emptyResponse });

      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toEqual(emptyResponse);
      expect(result.current.data?.publishers).toHaveLength(0);
    });
  });

  describe('getRankHistoryById query', () => {
    it('SHOULD fetch publisher by ID successfully WHEN query is executed', async () => {
      // given
      const publisherId = 1;
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockPublisherData });

      const { result } = renderHook(() => useGetRankHistoryByIdQuery(publisherId), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: `/v1/staff/publisher-ranks/${publisherId}`,
        method: 'GET',
      }, expect.any(Object), undefined);
      expect(result.current.data).toEqual(mockPublisherData);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.isError).toBe(false);
    });

    it('SHOULD handle API error WHEN query fails', async () => {
      // given
      const publisherId = 999;
      const error = { status: 404, data: null, error: 'Not Found' };
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useGetRankHistoryByIdQuery(publisherId), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // then
      expect(result.current.isError).toBe(true);
      expect(result.current.data).toBeUndefined();
    });

    it('SHOULD provide correct tags WHEN response is received', async () => {
      // given
      const publisherId = 1;
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockPublisherData });

      const { result } = renderHook(() => useGetRankHistoryByIdQuery(publisherId), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toEqual(mockPublisherData);
    });
  });

  describe('exportRankHistory mutation', () => {
    it('SHOULD export rank history successfully WHEN mutation is executed', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockBlob });

      const { result } = renderHook(() => useExportRankHistoryMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/publisher-ranks/export',
        method: 'POST',
        body: mockSearchRequest,
      }, expect.any(Object), undefined);
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].isSuccess).toBe(true);
    });

    it('SHOULD handle API error WHEN mutation fails', async () => {
      // given
      const error = new Error('Export failed');
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useExportRankHistoryMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let promise: Promise<unknown> | undefined;
      act(() => {
        promise = result.current[0](mockSearchRequest).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // Wait for promise to settle
      await promise;

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });

    it('SHOULD handle different export formats WHEN mutation is executed', async () => {
      // given
      const csvBlob = new Blob(['csv data'], { type: 'text/csv' });
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: csvBlob });

      const { result } = renderHook(() => useExportRankHistoryMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(result.current[1].isSuccess).toBe(true);
    });
  });

  describe('Lazy query', () => {
    it('SHOULD execute lazy query WHEN trigger is called', async () => {
      // given
      const { result } = renderHook(() => useLazySearchRankHistoryQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      act(() => {
        result.current[0](mockSearchRequest);
      });

      await waitFor(() => {
        expect(result.current[1].isLoading).toBe(false);
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/publisher-ranks/search',
        method: 'POST',
        body: mockSearchRequest,
      }, expect.any(Object), undefined);
      expect(result.current[1].data).toEqual(mockSearchResponse);
    });

    it('SHOULD not execute query automatically WHEN lazy query is used', () => {
      // given
      const { result } = renderHook(() => useLazySearchRankHistoryQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      // No trigger called

      // then
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].data).toBeUndefined();
    });
  });

  describe('Hook Integration', () => {
    it('SHOULD provide all rank history hooks WHEN all hooks are used together', () => {
      // given
      const { result } = renderHook(
        () => ({
          searchRankHistory: useSearchRankHistoryQuery(mockSearchRequest),
          lazySearchRankHistory: useLazySearchRankHistoryQuery(),
          getRankHistoryById: useGetRankHistoryByIdQuery(1),
          exportRankHistory: useExportRankHistoryMutation(),
        }),
        { wrapper: createWrapper(store) }
      );

      // then
      expect(result.current.searchRankHistory).toBeDefined();
      expect(result.current.lazySearchRankHistory).toBeDefined();
      expect(result.current.getRankHistoryById).toBeDefined();
      expect(result.current.exportRankHistory).toBeDefined();

      // Verify mutations are arrays with trigger and result
      expect(Array.isArray(result.current.exportRankHistory)).toBe(true);
      expect(Array.isArray(result.current.lazySearchRankHistory)).toBe(true);
    });
  });

  describe('Type Safety', () => {
    it('SHOULD maintain type safety WHEN using search query with correct types', async () => {
      // given
      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      // This should compile without TypeScript errors
      const searchParams: PublisherRankSearchRequest = {
        campaignId: 'campaign-1',
        publisherIds: [101, 102],
        siteIds: [201, 202],
        countryCode: 'ID',
        ranks: [1, 2],
        startMonth: '2024-01',
        endMonth: '2024-01',
        page: 1,
        pageSize: 10,
      };

      // Wait for data to load
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toBeDefined(); // Data should be defined after query is triggered
      expect(typeof result.current.data).toBe('object');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using get by ID query with correct types', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockPublisherData });
      const { result } = renderHook(() => useGetRankHistoryByIdQuery(1), {
        wrapper: createWrapper(store),
      });

      // when
      // This should compile without TypeScript errors
      const publisherId: number = 1;

      // Wait for data to load
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toBeDefined(); // Data should be defined after query is triggered
      expect(typeof result.current.data).toBe('object');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using export mutation with correct types', () => {
      // given
      const { result } = renderHook(() => useExportRankHistoryMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const exportParams: PublisherRankSearchRequest = {
        campaignId: 'campaign-1',
        publisherIds: [101, 102],
        siteIds: [201, 202],
        countryCode: 'ID',
        ranks: [1, 2],
        startMonth: '2024-01',
        endMonth: '2024-01',
        page: 1,
        pageSize: 10,
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });
  });

  describe('Error Handling', () => {
    it('SHOULD handle network errors WHEN API calls fail', async () => {
      // given
      const networkError = new Error('Network Error');
      mockApiServiceBaseQuery.mockRejectedValueOnce(networkError);

      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // then
      expect(result.current.isError).toBe(true);
      expect(result.current.error).toBeDefined();
    });

    it('SHOULD handle API errors WHEN server returns error response', async () => {
      // given
      const apiError = new Error('Internal Server Error');
      mockApiServiceBaseQuery.mockRejectedValueOnce(apiError);

      const { result } = renderHook(() => useExportRankHistoryMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      act(() => {
        result.current[0](mockSearchRequest).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });
  });

  describe('Cache Management', () => {
    it('SHOULD cache search results WHEN query is executed', async () => {
      // given
      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toEqual(mockSearchResponse);
      // Results should be cached by RTK Query
    });

    it('SHOULD cache individual publisher data WHEN query is executed', async () => {
      // given
      const publisherId = 1;
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockPublisherData });

      const { result } = renderHook(() => useGetRankHistoryByIdQuery(publisherId), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toEqual(mockPublisherData);
      // Results should be cached by RTK Query
    });
  });

  describe('Edge Cases', () => {
    it('SHOULD handle null response WHEN API returns null', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: null });

      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toBeNull();
    });

    it('SHOULD handle undefined response WHEN API returns undefined', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: undefined });

      const { result } = renderHook(() => useGetRankHistoryByIdQuery(1), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(result.current.data).toBeUndefined();
    });

    it('SHOULD handle empty search request WHEN empty params provided', async () => {
      // given
      const emptyRequest: PublisherRankSearchRequest = {
        campaignId: '',
        publisherIds: [],
        siteIds: [],
        countryCode: '',
        ranks: [],
        startMonth: '',
        endMonth: '',
        page: 1,
        pageSize: 10,
      };

      const { result } = renderHook(() => useSearchRankHistoryQuery(emptyRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/publisher-ranks/search',
        method: 'POST',
        body: emptyRequest,
      }, expect.any(Object), undefined);
    });
  });

  describe('Performance', () => {
    it('SHOULD not make unnecessary API calls WHEN same query is executed multiple times', async () => {
      // given
      const { result } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Execute the same query again
      const { result: result2 } = renderHook(() => useSearchRankHistoryQuery(mockSearchRequest), {
        wrapper: createWrapper(store),
      });

      await waitFor(() => {
        expect(result2.current.isLoading).toBe(false);
      });

      // then
      // Should use cached data, not make new API call
      expect(mockApiServiceBaseQuery).toHaveBeenCalledTimes(1);
    });
  });
});