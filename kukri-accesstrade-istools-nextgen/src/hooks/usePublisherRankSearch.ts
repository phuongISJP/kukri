import { useState, useCallback } from 'react';
import { useLegacyApi } from './useApi';
import { API_ENDPOINTS } from '@/constants/api';
import {
  PublisherRankSearchRequest,
  PublisherRankSearchResponse,
  PublisherRankFilters
} from '@/types/publisher-rank';

interface UsePublisherRankSearchReturn {
  data: PublisherRankSearchResponse | null;
  loading: boolean;
  error: string | null;
  search: (filters: PublisherRankFilters) => Promise<void>;
  clearResults: () => void;
}

const parseCommaSeparatedNumbers = (value: string): number[] => {
  if (!value.trim()) return [];
  return value
    .split(',')
    .map(id => id.trim())
    .filter(id => id && /^\d+$/.test(id))
    .map(id => parseInt(id, 10));
};


export function usePublisherRankSearch(): UsePublisherRankSearchReturn {
  const [data, setData] = useState<PublisherRankSearchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { post } = useLegacyApi();

  const search = useCallback(async (filters: PublisherRankFilters) => {
    if (!filters.campaignId) {
      setError('Campaign ID is required');
      return;
    }

    if (!filters.countryCode) {
      setError('Country code is required');
      return;
    }

    if (!filters.startMonth || !filters.endMonth) {
      setError('Date range is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {

      const publisherIds = parseCommaSeparatedNumbers(filters.publisherIds);
      const siteIds = parseCommaSeparatedNumbers(filters.siteIds);
      const ranks = parseCommaSeparatedNumbers(filters.ranks);

      const requestBody: PublisherRankSearchRequest = {
        campaignId: filters.campaignId,
        countryCode: filters.countryCode,
        startMonth: filters.startMonth,
        endMonth: filters.endMonth,
        page: filters.page || 1,
        pageSize: filters.pageSize || 10
      };

      if (publisherIds.length > 0) {
        requestBody.publisherIds = publisherIds;
      }
      if (siteIds.length > 0) {
        requestBody.siteIds = siteIds;
      }
      if (ranks.length > 0) {
        requestBody.ranks = ranks;
      }
      const response = await post<PublisherRankSearchResponse>(
        API_ENDPOINTS.PUBLISHER_RANKS_SEARCH,
        requestBody
      );

      if (response && typeof response === 'object') {
        let safeResponse: PublisherRankSearchResponse;

        if (response.publishers && Array.isArray(response.publishers)) {
          const totalRecords = response.pagination?.totalRecords;
          const pageSize = response.pagination?.pageSize || 10;

          safeResponse = {
            publishers: response.publishers,
            pagination: {
              currentPage: response.pagination?.currentPage || 1,
              pageSize: pageSize,
              totalRecords: totalRecords, 
              totalPages: Math.ceil(totalRecords / pageSize)
            },
            success: response.success !== false,
            message: response.message,
          }
        } else {

          safeResponse = {
            publishers: Array.isArray(response.publishers) ? response.publishers : [],
            pagination: {
              currentPage: response.pagination?.currentPage || 1,
              pageSize: response.pagination?.pageSize || 10,
              totalRecords: response.pagination?.totalRecords || 0,
              totalPages: response.pagination?.totalPages || 1
            },
            success: response.success !== false,
            message: response.message
          };
        }

        setData(safeResponse);
      } else {
        setData({
          publishers: [],
          pagination: { currentPage: 1, pageSize: 10, totalRecords: 0, totalPages: 1 },
          success: false,
          message: 'Invalid response format'
        });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to search publisher ranks';
      setError(errorMessage);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [post]);

  const clearResults = useCallback(() => {
    setData(null);
    setError(null);
  }, []);

  return {
    data,
    loading,
    error,
    search,
    clearResults
  };
}