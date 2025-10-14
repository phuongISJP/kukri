/* eslint-disable @typescript-eslint/no-explicit-any */
import {useCallback, useEffect, useRef, useState} from 'react';
import {usePublisherRankSearch} from './usePublisherRankSearch';
import type {MonthlyRecord, PaginationConfig, Publisher, SearchFilters, SortConfig} from '@/types/publisher';
import type {PublisherRankData, PublisherRankFilters} from '@/types/publisher-rank';
import {
    type ApiResponse,
    transformApiMonthlyRecords,
    transformApiResponseToPublishers,
    transformPagination
} from '@/utils/publisherRankAdapter';

export interface RankHistoryDataState {
  publishers: Publisher[];
  loading: boolean;
  error: string | null;
  pagination: PaginationConfig;
  sort: SortConfig;
  filters: SearchFilters;
  selectedPublisherIds: string[];
  expandedPublisherIds: string[];
  monthlyRecords: Record<string, MonthlyRecord[]>;
  hasSearchResults: boolean;
  lastSearchFilters?: PublisherRankFilters | null;
}

export function usePublisherRankSearchWithPagination() {
  const baseHook = usePublisherRankSearch();
  const lastSearchFiltersRef = useRef<PublisherRankFilters | null>(null);
  
  const searchWithPagination = useCallback(async (filters: PublisherRankFilters) => {
    lastSearchFiltersRef.current = filters;
    
    return await baseHook.search(filters);
  }, [baseHook]);
  
  const onPageChange = useCallback(async (page: number, pageSize: number) => {
    
    if (lastSearchFiltersRef.current) {
      const updatedFilters = {
        ...lastSearchFiltersRef.current,
        page,
        pageSize
      };
      
      
      try {
        const result = await baseHook.search(updatedFilters);
        return result;
      } catch (error) {
        console.error(`❌ API call failed for page ${page}:`, error);
        throw error;
      }
    } else {
      console.warn(`⚠️ No lastSearchFiltersRef found - cannot change page`);
    }
  }, [baseHook]);
  
  const result = {
    ...baseHook,
    search: searchWithPagination,
    onPageChange,
    getLastSearchFilters: () => lastSearchFiltersRef.current
  };

  return result;
}

export function useRankHistoryData(externalHook?: ReturnType<typeof usePublisherRankSearch>) {
  const localHook = usePublisherRankSearch();
  const activeHook = externalHook || localHook;
  const { data: searchResults, loading: searchLoading, error: searchError } = activeHook as any;
  
  const [state, setState] = useState<RankHistoryDataState>({
    publishers: [],
    loading: false,
    error: null,
    pagination: {
      currentPage: 1,
      pageSize: 10,
      totalRecords: 0,
      totalPages: 0
    },
    sort: {
      field: 'updatedAt',
      direction: 'desc'
    },
    filters: {},
    selectedPublisherIds: [],
    expandedPublisherIds: [],
    monthlyRecords: {},
    hasSearchResults: false,
    lastSearchFilters: null
  });

  useEffect(() => {
    if (searchResults) {
      
      let apiResponse: ApiResponse;
      
      if (searchResults.publishers && Array.isArray(searchResults.publishers)) {
        const publishersData = searchResults.publishers;
        apiResponse = {
          publishers: publishersData,
          pagination: {
            currentPage: searchResults.pagination.currentPage,
            pageSize: searchResults.pagination.pageSize,
            totalPages: searchResults.pagination.totalPages,
            totalRecords: searchResults.pagination.totalRecords
          }
        };
      } else if (searchResults.publishers && Array.isArray(searchResults.publishers)) {
        apiResponse = {
          publishers: searchResults.publishers.map((record: PublisherRankData) => {
            const publisherRecords = searchResults.publishers.filter((r: PublisherRankData) => 
              r.publisherId === record.publisherId
            );
            
            return {
              publisherId: record.publisherId,
              publisherStatus: 'ACTIVATED',
              country: record.countryCode,
              sitesCount: new Set(publisherRecords.map((r: PublisherRankData) => r.siteId)).size,
              recentChanges: 0,
              monthlyRecords: publisherRecords.map((r: PublisherRankData) => ({
                month: r.month,
                siteId: r.siteId,
                campaignId: r.campaignId,
                rank: r.rank,
                previousRank: r.previousRank || null,
                updatedBy: r.updatedBy || null,
                updatedOn: r.updatedOn || null,
                hasChange: r.hasChange || false,
                changeType: r.changeType || 'no_change'
              }))
            };
          }),
          pagination: {
            currentPage: searchResults.pagination.currentPage,
            pageSize: searchResults.pagination.pageSize,
            totalPages: searchResults.pagination.totalPages,
            totalRecords: searchResults.pagination.totalRecords
          }
        };
      } else {
        console.error('❌ Unknown response format:', searchResults);
        return;
      }

      
      const uniquePublishers = apiResponse.publishers.reduce((acc, current) => {
        const exists = acc.find(item => item.publisherId === current.publisherId);
        if (!exists) {
          acc.push(current);
        }
        return acc;
      }, [] as typeof apiResponse.publishers);

      
      apiResponse.publishers = uniquePublishers;

      const publishers = transformApiResponseToPublishers(apiResponse);
      const pagination = transformPagination(apiResponse.pagination);

      const monthlyRecords: Record<string, MonthlyRecord[]> = {};
      apiResponse.publishers.forEach(apiPublisher => {
        const publisherId = String(apiPublisher.publisherId);
        monthlyRecords[publisherId] = transformApiMonthlyRecords(apiPublisher);
      });

      
      setState(prev => {
        const newState = {
          ...prev,
          publishers,
          pagination,
          monthlyRecords,
          hasSearchResults: true,
          loading: false,
          error: null,
          selectedPublisherIds: [], // Clear selections on new search
          expandedPublisherIds: [] // Clear expansions on new search
        };
        
        return newState;
      });
    }
  }, [searchResults]);

  useEffect(() => {
    setState(prev => {
      const newState = {
        ...prev,
        loading: searchLoading,
        error: searchError
      };
      
      return newState;
    });
  }, [searchLoading, searchError]);

  const handlePageChange = useCallback((page: number, pageSize: number) => {
    setState(prev => ({
      ...prev,
      pagination: { ...prev.pagination, currentPage: page, pageSize }
    }));
  }, []);


  const handleExpandPublisher = useCallback((publisherId: string) => {
    setState(prev => {
      const isExpanded = prev.expandedPublisherIds.includes(publisherId);
      
      if (isExpanded) {
        return {
          ...prev,
          expandedPublisherIds: prev.expandedPublisherIds.filter(id => id !== publisherId)
        };
      } else {
        return {
          ...prev,
          expandedPublisherIds: [...prev.expandedPublisherIds, publisherId]
        };
      }
    });
  }, []);

  const handleSelectPublisher = useCallback((publisherIds: string[]) => {
    setState(prev => ({ 
      ...prev, 
      selectedPublisherIds: publisherIds 
    }));
  }, []);

  const getLastMonthDateRange = () => {
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const year = lastMonth.getFullYear();
    const month = String(lastMonth.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  };

  const getDefaultDateRange = () => {
    const now = new Date();
    const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);
    const startYear = threeMonthsAgo.getFullYear();
    const startMonth = String(threeMonthsAgo.getMonth() + 1).padStart(2, '0');
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endYear = lastMonth.getFullYear();
    const endMonth = String(lastMonth.getMonth() + 1).padStart(2, '0');
    return {
      startDate: `${startYear}-${startMonth}`,
      endDate: `${endYear}-${endMonth}`
    };
  };

  const getActualSearchFilters = (): PublisherRankFilters | null => {
    if (externalHook && typeof (externalHook as any).getLastSearchFilters === 'function') {
      return (externalHook as any).getLastSearchFilters();
    }
    return null;
  };

  const getActualDateRange = () => {
    const actualFilters = getActualSearchFilters();
    if (actualFilters && actualFilters.startMonth && actualFilters.endMonth) {
      return {
        startDate: actualFilters.startMonth,
        endDate: actualFilters.endMonth
      };
    }
    
    return searchResults 
      ? { 
          startDate: getLastMonthDateRange(),
          endDate: getLastMonthDateRange() 
        }
      : getDefaultDateRange();
  };

  const returnValue = {
    ...state,
    onPageChange: handlePageChange,
    onExpandPublisher: handleExpandPublisher,
    onSelectPublisher: handleSelectPublisher,
    monthlyRecordsLoading: {},
    dateRange: getActualDateRange()
  };
  
  return returnValue;
}