/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {useCallback} from 'react';
import {cn} from '@/lib/utils';
import PublisherOverviewTable from './PublisherOverviewTable';
import {type ExportData, exportToCSV} from '@/utils/csvExport';
import {useRankHistoryData} from '@/hooks/useRankHistoryData';
import {usePublisherRankSearch} from '@/hooks/usePublisherRankSearch';
import type {ExportConfig} from '@/types/publisher';
import {getTestId} from '@/utils/testId';

interface EnhancedSearchHook extends ReturnType<typeof usePublisherRankSearch> {
  onPageChange?: (page: number, pageSize: number) => Promise<void>;
}

type PaginationSearchHookType = ReturnType<typeof import('@/hooks/useRankHistoryData').usePublisherRankSearchWithPagination>;

type SearchHookType = EnhancedSearchHook | PaginationSearchHookType;


interface SearchResultsContainerProps {
  className?: string;
  onExport?: (config: ExportConfig) => Promise<void>;
  searchHook?: SearchHookType;
}

const SearchResultsContainer: React.FC<SearchResultsContainerProps> = ({
  onExport,
  className,
  searchHook
}) => {
  const {
    publishers,
    loading,
    error,
    pagination,
    selectedPublisherIds,
    expandedPublisherIds,
    monthlyRecords,
    monthlyRecordsLoading,
    dateRange,
    hasSearchResults,
    onPageChange: dataOnPageChange,
    onExpandPublisher,
    onSelectPublisher
  } = useRankHistoryData(searchHook);
  
  const handlePageChange = useCallback(async (page: number, pageSize: number) => {
    if (searchHook && typeof (searchHook as any).onPageChange === 'function') {
      try {
        await (searchHook as any).onPageChange(page, pageSize);
      } catch (error) {
        console.error('❌ Failed to change page:', error);
      }
    } else {
      dataOnPageChange(page, pageSize);
    }
  }, [dataOnPageChange, searchHook]);


  const handleExport = useCallback(async (config: ExportConfig) => {
    try {
      const publishersToExport = selectedPublisherIds.length > 0
        ? publishers.filter(p => selectedPublisherIds.includes(p.id))
        : publishers;


     
      const totalMonthlyRecords = Object.values(monthlyRecords).reduce((sum, records) => sum + records.length, 0);
      
      const exportData: ExportData = {
        publishers: publishersToExport,
        monthlyRecords, 
        filters: {
          dateRange: { startDate: dateRange.startDate, endDate: dateRange.endDate },
          
          ...(searchHook?.data && {
            searchPerformed: true,
            totalRecords: totalMonthlyRecords
          })
        }
      };

      await exportToCSV(exportData, config);

      if (onExport) {
        await onExport(config);
      }
    } catch (error) {
      console.error('❌ Export failed:', error);
      alert('Export failed. Please try again.');
    }
  }, [publishers, monthlyRecords, onExport, selectedPublisherIds, dateRange, searchHook?.data]);

  const hasSelectedPublishers = selectedPublisherIds.length > 0;
  
  const hasActualResults = hasSearchResults && pagination.totalRecords > 0;
  const shouldDisableExport = !hasActualResults || loading;

  return (
    <div className={cn('space-y-4', className)}>
      {/* Action Bar */}
      <div className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3">
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {loading ? (
              'Searching...'
            ) : hasSearchResults ? (
              pagination.totalRecords > 0 ? (
                <>
                  {pagination.totalRecords.toLocaleString()} publishers found
                  {hasSelectedPublishers && (
                    <span className="ml-2 text-blue-600">
                      ({selectedPublisherIds.length} selected)
                    </span>
                  )}
                </>
              ) : (
                <span className="text-amber-600">No results found for current search criteria</span>
              )
            ) : (
              'Ready to search'
            )}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Export Button */}
          <button
            {...getTestId('rank-history-export-button')}
            onClick={() => handleExport({ format: 'csv', includeFilters: true })}
            disabled={shouldDisableExport}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            title={
              shouldDisableExport
                ? loading 
                  ? 'Please wait while searching...'
                  : !hasSearchResults
                  ? 'Please perform a search first'
                  : 'No results to export'
                : `Export ${hasSelectedPublishers ? selectedPublisherIds.length : pagination.totalRecords} publishers with all monthly records to CSV`
            }
          >
            <svg className="w-4 h-4 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export CSV
            {hasSelectedPublishers && (
              <span className="ml-1 text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">
                {selectedPublisherIds.length}
              </span>
            )}
          </button>

          {/* Note: Refresh is handled by the filter panel */}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            <div>
              <h3 className="text-sm font-medium text-red-800">Search Error</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Table */}
      <PublisherOverviewTable
        data={publishers}
        loading={loading}
        pagination={pagination}
        onPageChange={handlePageChange}
        onExpandPublisher={onExpandPublisher}
        onSelectPublisher={onSelectPublisher}
        selectedPublisherIds={selectedPublisherIds}
        expandedPublisherIds={expandedPublisherIds}
        monthlyRecords={monthlyRecords}
        monthlyRecordsLoading={monthlyRecordsLoading}
        dateRange={dateRange}
        hasSearchResults={hasSearchResults}
      />

    </div>
  );
};

export default SearchResultsContainer;
