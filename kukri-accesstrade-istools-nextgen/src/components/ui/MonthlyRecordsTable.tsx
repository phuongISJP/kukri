import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { LoadingSpinner } from '@/components/ui/tailwind';
import { RankComparison } from './ChangeIndicator';
import type { MonthlyRecordsTableProps, MonthlyRecord } from '@/types/publisher';

const MonthlyRecordsTable: React.FC<MonthlyRecordsTableProps> = ({
  data,
  loading,
  dateRange,
}) => {
  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      const monthCompare = b.month.localeCompare(a.month);
      if (monthCompare !== 0) return monthCompare;
      
      return a.siteId.localeCompare(b.siteId);
    });
  }, [data]);

  const groupedData = useMemo(() => {
    const groups: Record<string, MonthlyRecord[]> = {};
    sortedData.forEach(record => {
      if (!groups[record.month]) {
        groups[record.month] = [];
      }
      groups[record.month].push(record);
    });
    return groups;
  }, [sortedData]);

  const formatDate = (dateString: string) => {
    const [year, month] = dateString.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  const formatUpdateDateTime = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateText = (text: string, maxLength: number = 20) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <LoadingSpinner size="md" />
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="py-8 text-center text-gray-500">
        <div className="mb-2 text-sm">No monthly records found</div>
        <div className="text-xs text-gray-400">
          Date range: {formatDate(dateRange.startDate)} - {formatDate(dateRange.endDate)}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 border-t border-gray-200">
      <div className="px-4 py-3">
        <div className="text-sm font-medium text-gray-700 mb-3">
          Monthly Records ({data.length} entries)
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                    Month
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                    Site ID
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                    Campaign ID
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                    Current Rank
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                    Previous Rank
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40">
                    Change Type
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                    Updated By
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-36">
                    Updated On
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {Object.entries(groupedData).map(([month, records]) => (
                  <React.Fragment key={month}>
                    <tr className="bg-blue-50">
                      <td 
                        colSpan={8} 
                        className="px-3 py-2 text-sm font-semibold text-blue-900"
                      >
                        {formatDate(month)} ({records.length} records)
                      </td>
                    </tr>
                    {records.map((record, index) => (
                      <tr 
                        key={record.id}
                        className={cn(
                          'hover:bg-gray-50',
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-25'
                        )}
                      >
                        <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-900">
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-sm">
                          <span className="text-green-700 font-bold">
                            {record.siteId}
                          </span>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-sm">
                          <span className="text-orange-500 font-bold">
                            {record.campaignId}
                          </span>
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-sm font-medium">
                          {record.currentRank ? (
                            <span className="text-blue-600">#{record.currentRank}</span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-600">
                          {record.previousRank ? (
                            <span>#{record.previousRank}</span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap">
                          <RankComparison
                            currentRank={record.currentRank}
                            previousRank={record.previousRank}
                            changeType={record.changeType}
                            size="sm"
                          />
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-600">
                          {record.updatedBy ? (
                            <span 
                              className="cursor-help" 
                              title={record.updatedBy}
                            >
                              {truncateText(record.updatedBy)}
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-600">
                          {record.updatedOn ? (
                            <div>
                              <div>{formatUpdateDateTime(record.updatedOn)}</div>
                              {!record.hasChange && (
                                <div className="text-xs text-gray-400 mt-1">
                                  (inherited)
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MonthlyRecordsTable;
