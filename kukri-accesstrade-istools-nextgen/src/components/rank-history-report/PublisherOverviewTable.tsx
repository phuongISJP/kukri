import React from 'react';
import {cn} from '@/lib/utils';
import {LoadingSpinner} from '@/components/ui/tailwind';
import StatusBadge from '../ui/tailwind/StatusBadge';
import MonthlyRecordsTable from '../ui/MonthlyRecordsTable';
import Pagination from '../ui/Pagination';
import type {MonthlyRecord, Publisher, PublisherTableProps} from '@/types/publisher';
import {getTestId} from '@/utils/testId';

const getRecentChangesText = (recentChanges: number): string => {
  if (recentChanges === 0) {
    return 'No recent changes';
  } else if (recentChanges === 1) {
    return '1 rank change';
  } else {
    return `${recentChanges} rank changes`;
  }
};

const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);


interface PublisherRowProps {
  publisher: Publisher;
  isExpanded: boolean;
  isSelected: boolean;
  onToggleExpand: (publisherId: string) => void;
  onToggleSelect: (publisherId: string, selected: boolean) => void;
  monthlyRecords: MonthlyRecord[];
  monthlyRecordsLoading: boolean;
  dateRange: { startDate: string; endDate: string };
}

const PublisherRow: React.FC<PublisherRowProps> = ({
  publisher,
  isExpanded,
  isSelected,
  onToggleExpand,
  onToggleSelect,
  monthlyRecords,
  monthlyRecordsLoading,
  dateRange
}) => {
  return (
    <>
      {/* Main publisher row */}
      <tr className={cn(
        'hover:bg-gray-50 border-b border-gray-200',
        isSelected && 'bg-blue-50'
      )}>
        <td className="px-3 py-4 whitespace-nowrap">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={(e) => onToggleSelect(publisher.id, e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        </td>
        <td className="px-3 py-4 whitespace-nowrap">
          <button
            {...getTestId(`publisher-expand-${publisher.id}`)}
            onClick={() => onToggleExpand(publisher.id)}
            className="flex items-center justify-center w-6 h-6 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? (
              <ChevronDownIcon className="w-4 h-4" />
            ) : (
              <ChevronRightIcon className="w-4 h-4" />
            )}
          </button>
        </td>
        <td className="px-3 py-4 whitespace-nowrap">
          <div className="flex flex-col">
            <span className="text-blue-700 font-bold text-sm">
              {publisher.id}
            </span>
          </div>
        </td>
        <td className="px-3 py-4 whitespace-nowrap">
          <StatusBadge status={publisher.status} size="sm" />
        </td>
        <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          {publisher.sitesCount.toLocaleString()}
        </td>
        <td className="px-3 py-4 text-sm text-gray-600 max-w-xs">
          <div className="truncate">
            {getRecentChangesText(publisher.recentChanges)}
          </div>
        </td>
        
      </tr>

      {/* Expanded content row */}
      {isExpanded && (
        <tr>
          <td colSpan={7} className="p-0 border-b border-gray-200">
            <MonthlyRecordsTable
              data={monthlyRecords}
              loading={monthlyRecordsLoading}
              publisherId={publisher.id}
              dateRange={dateRange}
            />
          </td>
        </tr>
      )}
    </>
  );
};

const PublisherOverviewTable: React.FC<PublisherTableProps & { hasSearchResults?: boolean }> = ({
  data,
  loading,
  pagination,
  onPageChange,
  onExpandPublisher,
  onSelectPublisher,
  selectedPublisherIds,
  expandedPublisherIds,
  monthlyRecords,
  monthlyRecordsLoading,
  dateRange,
  hasSearchResults = false
}) => {

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      onSelectPublisher(data.map(p => p.id));
    } else {
      onSelectPublisher([]);
    }
  };

  const isAllSelected = data.length > 0 && selectedPublisherIds.length === data.length;
  const isIndeterminate = selectedPublisherIds.length > 0 && selectedPublisherIds.length < data.length;

  if (loading && data.length === 0) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">
          {hasSearchResults ? 'No publishers found' : 'No search performed'}
        </div>
        <div className="text-gray-500 text-sm">
          {hasSearchResults
            ? 'Try adjusting your search filters or criteria'
            : 'Please use the search form above to find publishers'
          }
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Table header with bulk actions */}
      

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-3 text-left w-12">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = isIndeterminate;
                  }}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-3 py-3 text-left w-12"></th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Publisher ID
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sites Count
              </th>
              <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Recent Changes
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((publisher) => (
              <PublisherRow
                key={publisher.id}
                publisher={publisher}
                isExpanded={expandedPublisherIds.includes(publisher.id)}
                isSelected={selectedPublisherIds.includes(publisher.id)}
                onToggleExpand={onExpandPublisher}
                onToggleSelect={(publisherId, selected) => {
                  if (selected) {
                    onSelectPublisher([...selectedPublisherIds, publisherId]);
                  } else {
                    onSelectPublisher(selectedPublisherIds.filter(id => id !== publisherId));
                  }
                }}
                monthlyRecords={monthlyRecords[publisher.id] || []}
                monthlyRecordsLoading={monthlyRecordsLoading[publisher.id] || false}
                dateRange={dateRange}
              />
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <Pagination
        pagination={pagination}
        onPageChange={onPageChange}
        itemName="publishers"
        {...getTestId('publisher-pagination')}
      />

      {/* Loading overlay for table refresh */}
      {loading && data.length > 0 && (
        <div className="fixed inset-0 z-50 bg-white/75 flex items-center justify-center">
          <div className="flex items-center">
            <LoadingSpinner size="md" />
          </div>
        </div>
      )}
    </div>
  );
};

export default PublisherOverviewTable;
