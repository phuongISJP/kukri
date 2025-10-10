import React from 'react';
import { cn } from '@/lib/utils';
import RankHistoryFilterPanel from './RankHistoryFilterPanel';
import SearchResultsContainer from './SearchResultsContainer';
import { usePublisherRankSearchWithPagination } from '@/hooks/useRankHistoryData';
import type { ExportConfig } from '@/types/publisher';

interface RankHistoryReportPageProps {
  className?: string;
}

const RankHistoryReportPage: React.FC<RankHistoryReportPageProps> = ({
  className
}) => {
  const searchHook = usePublisherRankSearchWithPagination();
  const { data: searchResults } = searchHook;
  
  const searchTriggered = !!searchResults;

  const handleExport = async (config: ExportConfig) => {
    console.info('Export completed:', config);
  };

  return (
    <div className={cn('min-h-screen bg-gray-50', className)}>
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Rank History Report
                </h1>
                <p className="mt-1 text-sm text-gray-600">
                  Monitor and analyze publisher ranking performance over time
                </p>
              </div>
              
              {/* Quick Stats */}
              <div className="hidden lg:flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">156</div>
                  <div className="text-xs text-gray-500">Total Publishers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">89%</div>
                  <div className="text-xs text-gray-500">Active</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">23</div>
                  <div className="text-xs text-gray-500">Rank Changes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          
          {/* Filter Panel */}
          <RankHistoryFilterPanel searchHook={searchHook} />
          
          {/* Results Section */}
          {searchTriggered && (
            <div className="space-y-4">
              {/* Section Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  Publisher Rank History
                </h2>

              {/* View Toggle - Future enhancement */}
              <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600">
                <span>View:</span>
                <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md">
                  Table
                </button>
                <button className="px-3 py-1 text-gray-500 hover:text-gray-700">
                  Chart
                </button>
              </div>
            </div>

            {/* Search Results Table */}
            <SearchResultsContainer
              searchHook={searchHook}
              onExport={handleExport}
            />
            </div>
          )}

          {/* Getting Started Guide */}
          {!searchTriggered && (
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <div className="max-w-md mx-auto">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                  Welcome to Rank History Report
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Use the search criteria above to filter and view publisher ranking data.
                  Select a campaign to get started.
                </p>

                {/* Quick Actions */}
                <div className="mt-6 space-y-3">
                  <div className="text-sm text-gray-700 font-medium">Quick Tips:</div>
                  <ul className="text-xs text-gray-600 space-y-1 text-left">
                    <li>• Campaign selection is required to search</li>
                    <li>• Use Publisher ID or Site ID filters for specific data</li>
                    <li>• Date range helps narrow down historical data</li>
                    <li>• Export results to CSV for further analysis</li>
                    <li>• Click on expand arrows to view monthly details</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Footer Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start">
              <svg 
                className="h-5 w-5 text-blue-400 mt-0.5 mr-3 flex-shrink-0" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
              <div className="text-sm text-blue-800">
                <div className="font-medium mb-1">About Rank History Data</div>
                <div className="space-y-1">
                  <p>
                    This report shows publisher ranking changes over time for AccessTrade campaigns.
                  </p>
                  <p>
                    Ranks are updated monthly and reflect performance metrics across all participating sites.
                  </p>
                  <p className="text-xs text-blue-600 mt-2">
                    Data is refreshed daily at 6:00 AM SGT • Last updated: Nov 16, 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RankHistoryReportPage;
