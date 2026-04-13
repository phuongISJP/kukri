'use client';

import React, { useState } from 'react';
import { PostbackMetricRow, PostbackFiltersState } from '@/types/postback';
import { ChevronUp, ChevronDown, ChevronsUpDown, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';
import FailedPostbackDetailsDialog from './FailedPostbackDetailsDialog';

interface PostbackDataTableProps {
  data: PostbackMetricRow[];
  sortBy: PostbackFiltersState['sortBy'];
  sortOrder: 'asc' | 'desc';
  onSortChange: (sortBy: PostbackFiltersState['sortBy'], sortOrder: 'asc' | 'desc') => void;
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  isLoading?: boolean;
}

const PostbackDataTable: React.FC<PostbackDataTableProps> = ({
  data,
  sortBy,
  sortOrder,
  onSortChange,
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
  isLoading = false,
}) => {
  const [selectedRow, setSelectedRow] = useState<PostbackMetricRow | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleRowClick = (row: PostbackMetricRow) => {
    if (row.failureRate > 0) {
      setSelectedRow(row);
      setIsDialogOpen(true);
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedRow(null);
  };

  const handleHeaderClick = (column: PostbackFiltersState['sortBy']) => {
    if (sortBy === column) {
      onSortChange(column, sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      onSortChange(column, 'desc');
    }
  };

  const SortIcon = ({ column }: { column: PostbackFiltersState['sortBy'] }) => {
    if (sortBy !== column) {
      return <ChevronsUpDown className="w-4 h-4 text-gray-400" />;
    }
    return sortOrder === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-blue-600" />
      : <ChevronDown className="w-4 h-4 text-blue-600" />;
  };

  const totalPages = Math.ceil(total / limit);

  const formatPercentage = (value: number): string => {
    return value.toFixed(2);
  };

  return (
    <div className="space-y-4">
      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {/* Date Header */}
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleHeaderClick('date')}
                    disabled={isLoading}
                    className={cn(
                      'flex items-center gap-2 text-xs font-medium uppercase tracking-wider group',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      sortBy === 'date' ? 'text-gray-900' : 'text-gray-600'
                    )}
                  >
                    <span>Date</span>
                    <SortIcon column="date" />
                  </button>
                </th>

                {/* Site ID Header */}
                <th className="px-6 py-3 text-left">
                  <button
                    onClick={() => handleHeaderClick('siteId')}
                    disabled={isLoading}
                    className={cn(
                      'flex items-center gap-2 text-xs font-medium uppercase tracking-wider',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      sortBy === 'siteId' ? 'text-gray-900' : 'text-gray-600'
                    )}
                  >
                    <span>Site ID</span>
                    <SortIcon column="siteId" />
                  </button>
                </th>

                {/* Total Postback Header */}
                <th className="px-6 py-3 text-right">
                  <button
                    onClick={() => handleHeaderClick('totalPostback')}
                    disabled={isLoading}
                    className={cn(
                      'flex items-center justify-end gap-2 text-xs font-medium uppercase tracking-wider w-full',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      sortBy === 'totalPostback' ? 'text-gray-900' : 'text-gray-600'
                    )}
                  >
                    <span>Total Postback</span>
                    <SortIcon column="totalPostback" />
                  </button>
                </th>

                {/* Total Failed Header */}
                <th className="px-6 py-3 text-right">
                  <button
                    onClick={() => handleHeaderClick('totalFailed')}
                    disabled={isLoading}
                    className={cn(
                      'flex items-center justify-end gap-2 text-xs font-medium uppercase tracking-wider w-full',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      sortBy === 'totalFailed' ? 'text-gray-900' : 'text-gray-600'
                    )}
                  >
                    <span>Total Failed</span>
                    <SortIcon column="totalFailed" />
                  </button>
                </th>

                {/* Failure Rate Header */}
                <th className="px-6 py-3 text-right">
                  <button
                    onClick={() => handleHeaderClick('failureRate')}
                    disabled={isLoading}
                    className={cn(
                      'flex items-center justify-end gap-2 text-xs font-medium uppercase tracking-wider w-full',
                      'disabled:opacity-50 disabled:cursor-not-allowed',
                      sortBy === 'failureRate' ? 'text-gray-900' : 'text-gray-600'
                    )}
                  >
                    <span>Failure Rate (%)</span>
                    <SortIcon column="failureRate" />
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.map((row, index) => {
                const hasFailures = row.failureRate > 0;
                return (
                  <tr
                    key={`${row.date}-${row.siteId}`}
                    onClick={() => handleRowClick(row)}
                    className={cn(
                      'transition-colors',
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50',
                      hasFailures 
                        ? 'hover:bg-red-50 cursor-pointer group' 
                        : 'hover:bg-blue-50'
                    )}
                    title={hasFailures ? 'Click to view failed postback details' : ''}
                  >
                    {/* Date Cell */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      <div className="flex items-center gap-2">
                        {hasFailures ? (
                          <Eye className="h-4 w-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        ) : (
                          <div className="h-4 w-4" /> 
                        )}
                        <span>
                          {(() => {
                            try {
                              const date = new Date(row.date);
                              return isNaN(date.getTime()) 
                                ? row.date
                                : date.toLocaleDateString('en-US', { 
                                    year: 'numeric', 
                                    month: 'short', 
                                    day: 'numeric' 
                                  });
                            } catch {
                              return row.date;
                            }
                          })()}
                        </span>
                      </div>
                    </td>

                    {/* Site ID Cell */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {row.siteId}
                      </span>
                    </td>

                    {/* Total Postback Cell */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right font-semibold">
                      {row.totalPostback.toLocaleString('en-US')}
                    </td>

                    {/* Total Failed Cell */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                      <span className={cn(
                        'font-semibold',
                        row.totalFailed > 0 ? 'text-red-600' : 'text-green-600'
                      )}>
                        {row.totalFailed.toLocaleString('en-US')}
                      </span>
                    </td>

                    {/* Failure Rate Cell */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className={cn(
                          'inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold',
                          row.failureRate > 10 ? 'bg-red-100 text-red-800' :
                          row.failureRate > 5 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        )}>
                          {formatPercentage(row.failureRate)}%
                        </span>
                        <span className={cn(
                          'text-xs text-gray-500 transition-opacity min-w-[70px]',
                          hasFailures ? 'opacity-0 group-hover:opacity-100' : 'opacity-0'
                        )}>
                          {hasFailures ? 'Click to view' : ''}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination & Limit Control */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">
            Showing <span className="font-semibold">{(page - 1) * limit + 1}</span> to{' '}
            <span className="font-semibold">{Math.min(page * limit, total)}</span> of{' '}
            <span className="font-semibold">{total}</span> results
          </div>

          {/* Limit Selector */}
          <select
            value={limit}
            onChange={(e) => onLimitChange(parseInt(e.target.value))}
            disabled={isLoading}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value={10}>10 per page</option>
            <option value={25}>25 per page</option>
            <option value={50}>50 per page</option>
            <option value={100}>100 per page</option>
          </select>
        </div>

        {/* Pagination Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1 || isLoading}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition"
          >
            Previous
          </button>

          <div className="text-sm text-gray-600">
            Page <span className="font-semibold">{page}</span> of{' '}
            <span className="font-semibold">{totalPages}</span>
          </div>

          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages || isLoading}
            className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition"
          >
            Next
          </button>
        </div>
      </div>

      {/* Failed Postback Details Dialog */}
      {selectedRow && (
        <FailedPostbackDetailsDialog
          open={isDialogOpen}
          onClose={handleCloseDialog}
          date={selectedRow.date}
          siteId={selectedRow.siteId}
          totalFailed={selectedRow.totalFailed}
        />
      )}
    </div>
  );
};

export default PostbackDataTable;
