/**
 * useRankHistoryData Hook Tests
 * Tests publisher rank history data management with pagination and expansion
 */

import {act, renderHook} from '@testing-library/react';
import {useRankHistoryData} from '../useRankHistoryData';
import {usePublisherRankSearch} from '../usePublisherRankSearch';

jest.mock('../usePublisherRankSearch');

const mockUsePublisherRankSearch = usePublisherRankSearch as jest.MockedFunction<typeof usePublisherRankSearch>;

describe('useRankHistoryData', () => {
  beforeEach(() => {
    jest.clearAllMocks();


    mockUsePublisherRankSearch.mockReturnValue({
      data: null,
      loading: false,
      error: null,
      search: jest.fn(),
      clearResults: jest.fn(),
    });
  });

  describe('Initialization', () => {
    it('SHOULD initialize with default state WHEN no external hook provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.publishers).toEqual([]);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(result.current.hasSearchResults).toBe(false);
      expect(result.current.selectedPublisherIds).toEqual([]);
      expect(result.current.expandedPublisherIds).toEqual([]);
    });

    it('SHOULD initialize with default pagination WHEN created WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.pagination).toEqual({
        currentPage: 1,
        pageSize: 10,
        totalRecords: 0,
        totalPages: 0,
      });
    });

    it('SHOULD initialize with default sort WHEN created WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.sort).toEqual({
        field: 'updatedAt',
        direction: 'desc',
      });
    });
  });

  describe('Publisher Selection', () => {
    it('SHOULD select publishers WHEN onSelectPublisher is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useRankHistoryData());

      // when
      act(() => {
        result.current.onSelectPublisher(['1', '2', '3']);
      });

      // then
      expect(result.current.selectedPublisherIds).toEqual(['1', '2', '3']);
    });

    it('SHOULD replace selection WHEN onSelectPublisher is called again WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useRankHistoryData());

      act(() => {
        result.current.onSelectPublisher(['1', '2']);
      });

      // when
      act(() => {
        result.current.onSelectPublisher(['3', '4']);
      });

      // then
      expect(result.current.selectedPublisherIds).toEqual(['3', '4']);
    });
  });

  describe('Publisher Expansion', () => {
    it('SHOULD expand publisher WHEN onExpandPublisher is called on collapsed publisher WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useRankHistoryData());

      // when
      act(() => {
        result.current.onExpandPublisher('1');
      });

      // then
      expect(result.current.expandedPublisherIds).toContain('1');
    });

    it('SHOULD collapse publisher WHEN onExpandPublisher is called on expanded publisher WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useRankHistoryData());

      act(() => {
        result.current.onExpandPublisher('1');
      });

      expect(result.current.expandedPublisherIds).toContain('1');

      // when
      act(() => {
        result.current.onExpandPublisher('1');
      });

      // then
      expect(result.current.expandedPublisherIds).not.toContain('1');
    });

    it('SHOULD handle multiple expanded publishers WHEN multiple publishers are expanded WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useRankHistoryData());

      // when
      act(() => {
        result.current.onExpandPublisher('1');
        result.current.onExpandPublisher('2');
        result.current.onExpandPublisher('3');
      });

      // then
      expect(result.current.expandedPublisherIds).toEqual(['1', '2', '3']);
    });
  });

  describe('Pagination', () => {
    it('SHOULD update pagination WHEN onPageChange is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useRankHistoryData());

      // when
      act(() => {
        result.current.onPageChange(2, 20);
      });

      // then
      expect(result.current.pagination.currentPage).toBe(2);
      expect(result.current.pagination.pageSize).toBe(20);
    });
  });

  describe('Search Results Processing', () => {
    it('SHOULD update state WHEN search results are received WHEN condition is met', () => {
      // given
      const mockSearchResults = {
        success: true,
        publishers: [
          {
            id: 1,
            publisherId: 1,
            siteId: 100,
            campaignId: '123',
            rank: 5,
            previousRank: 3,
            month: '2024-01',
            countryCode: 'ID',
            hasChange: true,
            changeType: 'DOWN',
            updatedBy: 'test-user',
            updatedOn: '2024-01-15T10:00:00Z',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-15T10:00:00Z',
            publisherStatus: 'ACTIVATED',
            sitesCount: 5,
            recentChanges: [],
            country: 'ID',
            monthlyRecords: [
              {
                month: '2024-01',
                siteId: 100,
                campaignId: '123',
                rank: 5,
                previousRank: 3,
                updatedBy: 'test-user',
                updatedOn: '2024-01-15T10:00:00Z',
                hasChange: true,
                changeType: 'DOWN',
              },
            ],
          },
        ],
        pagination: {
          currentPage: 1,
          pageSize: 10,
          totalRecords: 1,
          totalPages: 1,
        },
      };

      mockUsePublisherRankSearch.mockReturnValue({
        data: mockSearchResults,
        loading: false,
        error: null,
        search: jest.fn(),
        clearResults: jest.fn(),
      });

      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.publishers).toHaveLength(1);
      expect(result.current.hasSearchResults).toBe(true);
    });

    it('SHOULD update loading state WHEN search hook loading changes WHEN condition is met', () => {
      // given
      mockUsePublisherRankSearch.mockReturnValue({
        data: null,
        loading: true,
        error: null,
        search: jest.fn(),
        clearResults: jest.fn(),
      });

      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.loading).toBe(true);
    });

    it('SHOULD update error state WHEN search hook error changes WHEN condition is met', () => {
      // given
      const errorMessage = 'Search failed';
      mockUsePublisherRankSearch.mockReturnValue({
        data: null,
        loading: false,
        error: errorMessage,
        search: jest.fn(),
        clearResults: jest.fn(),
      });

      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.error).toBe(errorMessage);
    });
  });

  describe('Monthly Records', () => {
    it('SHOULD provide monthlyRecords object WHEN initialized WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.monthlyRecords).toEqual({});
    });

    it('SHOULD provide monthlyRecordsLoading object WHEN initialized WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.monthlyRecordsLoading).toEqual({});
    });
  });

  describe('Date Range', () => {
    it('SHOULD provide dateRange WHEN initialized WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useRankHistoryData());

      // then
      expect(result.current.dateRange).toBeDefined();
      expect(result.current.dateRange.startDate).toBeDefined();
      expect(result.current.dateRange.endDate).toBeDefined();
    });
  });
});
