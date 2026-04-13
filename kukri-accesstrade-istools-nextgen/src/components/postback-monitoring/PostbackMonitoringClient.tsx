'use client';

import React, { useState, useMemo } from 'react';
import { PostbackMetricsSearchRequest, PostbackMetricRow, PostbackFiltersState } from '@/types/postback';
import { useSearchPostbackMetricsQuery } from '@/store/features/postback/postbackApi';
import { errorHandlerService } from '@/services/ErrorHandlerService';
import PostbackFilterPanel from './PostbackFilterPanel';
import PostbackDataTable from './PostbackDataTable';
import { LoadingSpinner } from '@/components/ui/tailwind';
import { format, subDays } from 'date-fns';

interface PostbackMonitoringClientProps {
  hasWritePermission?: boolean;
}

const PostbackMonitoringClient: React.FC<PostbackMonitoringClientProps> = ({ hasWritePermission = false }) => {
  const [defaultDates] = useState(() => ({
    from: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
    to: format(new Date(), 'yyyy-MM-dd'),
  }));

  const [filters, setFilters] = useState<PostbackFiltersState>({
    reportDateFrom: defaultDates.from,
    reportDateTo: defaultDates.to,
    siteIds: null,
    sortBy: 'failureRate',
    sortOrder: 'desc',
    page: 1,
    limit: 50,
  });

  const [hasSearched, setHasSearched] = useState(false);
  
  const [activeSearchParams, setActiveSearchParams] = useState<{
    reportDateFrom: string;
    reportDateTo: string;
    siteIds: string | null;
  }>({
    reportDateFrom: defaultDates.from,
    reportDateTo: defaultDates.to,
    siteIds: null,
  });

  const apiRequest: PostbackMetricsSearchRequest = useMemo(() => {
    const request: any = {
      reportDateFrom: activeSearchParams.reportDateFrom,
      reportDateTo: activeSearchParams.reportDateTo,
    };
    
    if (activeSearchParams.siteIds) {
      request.siteIds = activeSearchParams.siteIds;
    }
    
    return request;
  }, [activeSearchParams.reportDateFrom, activeSearchParams.reportDateTo, activeSearchParams.siteIds]);
  const { data: response, isLoading, isFetching, error: queryError, refetch, isSuccess } = useSearchPostbackMetricsQuery(
    apiRequest,
    {
      refetchOnMountOrArgChange: false,
      refetchOnFocus: false,
      refetchOnReconnect: false,
      pollingInterval: 0,
      skip: !hasSearched,
    }
  );

  const isQueryInProgress = isFetching;
  const { sortedData, paginatedData, total } = useMemo(() => {
    if (!response?.data) {
      return { sortedData: [], paginatedData: [], total: 0 };
    }

    let data = [...response.data];
    data.sort((a, b) => {
      let aValue: number | string = 0;
      let bValue: number | string = 0;

      switch (filters.sortBy) {
        case 'date':
          aValue = a.date;
          bValue = b.date;
          break;
        case 'siteId':
          aValue = a.siteId;
          bValue = b.siteId;
          break;
        case 'totalPostback':
          aValue = a.totalPostback;
          bValue = b.totalPostback;
          break;
        case 'totalFailed':
          aValue = a.totalFailed;
          bValue = b.totalFailed;
          break;
        case 'failureRate':
          aValue = a.failureRate;
          bValue = b.failureRate;
          break;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return filters.sortOrder === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return filters.sortOrder === 'asc'
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });

    // Paginate the sorted data
    const startIndex = (filters.page - 1) * filters.limit;
    const endIndex = startIndex + filters.limit;
    const paginated = data.slice(startIndex, endIndex);

    return {
      sortedData: data,
      paginatedData: paginated,
      total: response.pagination?.total || data.length,
    };
  }, [response?.data, filters.sortBy, filters.sortOrder, filters.page, filters.limit]);

  const handleFilterChange = (newFilters: Partial<PostbackFiltersState>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      page: 1,
    }));
  };
  const handleSearch = () => {
    setActiveSearchParams({
      reportDateFrom: filters.reportDateFrom || defaultDates.from,
      reportDateTo: filters.reportDateTo || defaultDates.to,
      siteIds: filters.siteIds,
    });
    setHasSearched(true);
  };
  const handleSortChange = (sortBy: PostbackFiltersState['sortBy'], sortOrder: 'asc' | 'desc') => {
    setFilters((prev) => ({
      ...prev,
      sortBy,
      sortOrder,
    }));
  };
  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({
      ...prev,
      page: newPage,
    }));
  };
  const handleLimitChange = (newLimit: number) => {
    setFilters((prev) => ({
      ...prev,
      limit: newLimit,
      page: 1,
    }));
  };

  const errorMessage = queryError ? errorHandlerService.getUserMessage(queryError) : null;
  return (
    <div className="space-y-6">
      <PostbackFilterPanel
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearch={handleSearch}
        isLoading={isQueryInProgress}
      />

      {!hasSearched ? (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
          <p className="text-blue-700 text-lg font-medium">
            Set your filters and click "Search" to view postback metrics
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3">
            <span className="text-sm text-gray-600">
              {isFetching ? (
                'Searching...'
              ) : errorMessage ? (
                <span className="text-red-600">Error: {errorMessage}</span>
              ) : response ? (
                sortedData.length > 0 ? (
                  `${total.toLocaleString()} postback metrics found`
                ) : (
                  <span className="text-amber-600">No postback data found for the selected date range and filters</span>
                )
              ) : (
                'Ready to search'
              )}
            </span>
          </div>

          {isFetching ? (
            <div className="flex items-center justify-center min-h-[400px]">
              <LoadingSpinner size="lg" message="Loading postback metrics..." />
            </div>
          ) : errorMessage ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-red-900 mb-2">Error Loading Data</h3>
              <p className="text-red-700 mb-4">{errorMessage}</p>
              <button
                onClick={() => refetch()}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
              >
                Try Again
              </button>
            </div>
          ) : response ? (
            sortedData.length > 0 ? (
              <PostbackDataTable
                data={paginatedData}
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onSortChange={handleSortChange}
                page={filters.page}
                limit={filters.limit}
                total={total}
                onPageChange={handlePageChange}
                onLimitChange={handleLimitChange}
                isLoading={false}
              />
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-600 text-lg font-medium">No postback data available</p>
                <p className="text-gray-500 text-sm mt-2">
                  Try adjusting your date range or site IDs to find data
                </p>
              </div>
            )
          ) : (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
              <p className="text-gray-500 text-lg">Waiting for results...</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PostbackMonitoringClient;
