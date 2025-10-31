/**
 * usePublisherRankSearch Hook Tests
 * Tests publisher rank search functionality with validation and pagination
 */

import {act, renderHook} from '@testing-library/react';
import {usePublisherRankSearch} from '../usePublisherRankSearch';
import {useLegacyApi} from '../useApi';

jest.mock('../useApi');

const mockUseLegacyApi = useLegacyApi as jest.MockedFunction<typeof useLegacyApi>;

describe('usePublisherRankSearch', () => {
  const mockPost = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLegacyApi.mockReturnValue({
      get: jest.fn(),
      post: mockPost,
      put: jest.fn(),
      delete: jest.fn(),
      loading: false,
      error: null,
    });
  });

  describe('Initialization', () => {
    it('SHOULD initialize with null data WHEN hook is created WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => usePublisherRankSearch());

      // then
      expect(result.current.data).toBeNull();
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(result.current.search).toBeInstanceOf(Function);
      expect(result.current.clearResults).toBeInstanceOf(Function);
    });
  });

  describe('Validation', () => {
    it('SHOULD set error WHEN campaignId is missing WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(result.current.error).toBe('Campaign ID is required');
      expect(mockPost).not.toHaveBeenCalled();
    });

    it('SHOULD set error WHEN countryCode is missing WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: '',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(result.current.error).toBe('Country code is required');
    });

    it('SHOULD set error WHEN date range is missing WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '',
          endMonth: '',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(result.current.error).toBe('Date range is required');
    });
  });

  describe('Search Execution', () => {
    it('SHOULD call API with valid filters WHEN search is executed WHEN condition is met', async () => {
      // given
      const mockResponse = {
        publishers: [],
        pagination: {
          currentPage: 1,
          pageSize: 10,
          totalRecords: 0,
          totalPages: 1,
        },
        success: true,
      };
      mockPost.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(mockPost).toHaveBeenCalledWith(
        '/v1/staff/publisher-ranks/search',
        expect.objectContaining({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
        })
      );
    });

    it('SHOULD include optional filters WHEN provided WHEN condition is met', async () => {
      // given
      const mockResponse = {
        publishers: [],
        pagination: { currentPage: 1, pageSize: 10, totalRecords: 0, totalPages: 1 },
      };
      mockPost.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '1, 2, 3',
          siteIds: '10, 20',
          ranks: '1, 2',
        });
      });

      // then
      expect(mockPost).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          publisherIds: [1, 2, 3],
          siteIds: [10, 20],
          ranks: [1, 2],
        })
      );
    });

    it('SHOULD use default pagination WHEN page and pageSize not provided WHEN condition is met', async () => {
      // given
      const mockResponse = {
        publishers: [],
        pagination: { currentPage: 1, pageSize: 10, totalRecords: 0, totalPages: 1 },
      };
      mockPost.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(mockPost).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          page: 1,
          pageSize: 10,
        })
      );
    });

    it('SHOULD handle valid response WHEN API returns data WHEN condition is met', async () => {
      // given
      const mockResponse = {
        publishers: [
          { publisherId: 1, publisherStatus: 'ACTIVATED' },
        ],
        pagination: {
          currentPage: 1,
          pageSize: 10,
          totalRecords: 1,
          totalPages: 1,
        },
      };
      mockPost.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(result.current.data).toBeDefined();
      expect(result.current.data?.publishers).toHaveLength(1);
    });

    it('SHOULD handle invalid response format WHEN API returns unexpected data WHEN condition is met', async () => {
      // given
      mockPost.mockResolvedValue(null);

      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(result.current.data).toBeDefined();
      expect(result.current.data?.publishers).toEqual([]);
      expect(result.current.data?.message).toBe('Invalid response format');
    });

    it('SHOULD handle API errors WHEN search fails WHEN condition is met', async () => {
      // given
      const errorMessage = 'API request failed';
      mockPost.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(result.current.error).toBe(errorMessage);
      expect(result.current.data).toBeNull();
    });
  });

  describe('Clear Results', () => {
    it('SHOULD clear data and error WHEN clearResults is called WHEN condition is met', async () => {
      // given
      const mockResponse = {
        publishers: [{ publisherId: 1 }],
        pagination: { currentPage: 1, pageSize: 10, totalRecords: 1, totalPages: 1 },
      };
      mockPost.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => usePublisherRankSearch());

      await act(async () => {
        await result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      expect(result.current.data).not.toBeNull();

      // when
      act(() => {
        result.current.clearResults();
      });

      // then
      expect(result.current.data).toBeNull();
      expect(result.current.error).toBeNull();
    });
  });

  describe('Loading State', () => {
    it('SHOULD set loading to true during search WHEN search is in progress WHEN condition is met', async () => {
      // given
      mockPost.mockImplementation(
        () => new Promise(resolve => setTimeout(resolve, 100))
      );

      const { result } = renderHook(() => usePublisherRankSearch());

      // when
      act(() => {
        result.current.search({
          campaignId: '100',
          countryCode: 'ID',
          startMonth: '2024-01',
          endMonth: '2024-03',
          publisherIds: '',
          siteIds: '',
          ranks: '',
        });
      });

      // then
      expect(result.current.loading).toBe(true);
    });
  });
});
