import React, { useState, useCallback, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { CFDConfigurationWithInheritance } from '@/types/cfd';
import { StatusToggle } from './StatusToggle';
import { SortIcon } from './SortIcon';
import Pagination from '@/components/ui/Pagination';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { CFD_CONFIG_LEVELS, CFD_PAGINATION, CFD_SORT_FIELDS } from '@/constants/cfd';
import { useCFDSort } from '@/hooks/useCFDSort';
import { getTestId } from "@/utils/testId";

interface LevelPanelProps {
  level: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
  data: CFDConfigurationWithInheritance[];
  selectedConfigurations: Set<number>;
  updatingRules: Set<number>;
  bulkUpdatingRules: Set<number>;
  onSelectRule: (ruleId: number, selected: boolean) => void;
  onStatusToggle: (ruleId: number, status: boolean) => Promise<void>;
  onEditConfiguration?: (configuration: CFDConfigurationWithInheritance) => void;
  hasWritePermission?: boolean;
  className?: string;
}

const LEVEL_CONFIG = {
  GLOBAL: {
    label: 'Global',
    color: 'purple',
    bgClass: 'bg-purple-50',
    borderClass: 'border-purple-200',
    textClass: 'text-purple-700',
    hoverClass: 'hover:text-purple-900',
    badgeClass: 'bg-purple-100 text-purple-800'
  },
  CAMPAIGN: {
    label: 'Campaign',
    color: 'blue',
    bgClass: 'bg-blue-50',
    borderClass: 'border-blue-200',
    textClass: 'text-blue-700',
    hoverClass: 'hover:text-blue-900',
    badgeClass: 'bg-blue-100 text-blue-800'
  },
  CAMPAIGN_SITE: {
    label: 'Campaign Site',
    color: 'green',
    bgClass: 'bg-green-50',
    borderClass: 'border-green-200',
    textClass: 'text-green-700',
    hoverClass: 'hover:text-green-900',
    badgeClass: 'bg-green-100 text-green-800'
  }
};

const LevelPanel: React.FC<LevelPanelProps> = ({
  level,
  data,
  selectedConfigurations,
  updatingRules,
  bulkUpdatingRules,
  onSelectRule,
  onStatusToggle,
  onEditConfiguration,
  hasWritePermission = false,
  className
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(CFD_PAGINATION.DEFAULT_PAGE_SIZE);

  const config = LEVEL_CONFIG[level];
  const isGlobal = level === CFD_CONFIG_LEVELS.GLOBAL;

  const { sortedData, sortBy, sortDirection, handleSort: handleSortChange } = useCFDSort(data, {
    initialSortBy: CFD_SORT_FIELDS.ID,
    initialSortDirection: 'desc',
    onSortChange: () => setCurrentPage(1)
  });

  const displayData = isGlobal ? data : sortedData;
  const totalPages = Math.max(1, Math.ceil(displayData.length / pageSize));
  const validCurrentPage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    if (isCollapsed) return [];
    return displayData.slice(
      (validCurrentPage - 1) * pageSize,
      validCurrentPage * pageSize
    );
  }, [displayData, isCollapsed, validCurrentPage, pageSize]);

  const handlePageChange = useCallback((page: number, size: number) => {
    setCurrentPage(page);
    setPageSize(size);
  }, []);

  const toggleCollapse = useCallback(() => {
    setIsCollapsed(prev => !prev);
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatSiteIds = (siteIds: number[] | null, maxDisplay = 2) => {
    if (!siteIds || siteIds.length === 0) {
      return { display: '-', full: null, hasMore: false, remaining: 0 };
    }

    const displayIds = siteIds.slice(0, maxDisplay);
    const remaining = siteIds.length - maxDisplay;

    return {
      display: displayIds.join(', '),
      full: siteIds.join(', '),
      hasMore: remaining > 0,
      remaining
    };
  };

  if (data.length === 0) {
    return null;
  }

  return (
    <div className={cn('border border-gray-200 rounded-lg overflow-hidden', className)}>
      {/* Panel Header */}
      <div className={cn('border-b', config.borderClass, config.bgClass)}>
        <button
          onClick={toggleCollapse}
          className={cn(
            'w-full px-4 py-3 flex items-center gap-2 text-sm font-medium',
            config.textClass,
            config.hoverClass
          )}
          {...getTestId(`level-panel-header-${level.toLowerCase()}`)}
        >
          <svg
            className={cn(
              "w-4 h-4 transition-transform",
              isCollapsed ? 'rotate-0' : 'rotate-90'
            )}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          {config.label} ({data.length})
        </button>
      </div>

      {/* Panel Content */}
      {!isCollapsed && (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 text-left w-12">
                    <input
                      type="checkbox"
                      checked={!isGlobal && paginatedData.length > 0 && paginatedData.every(rule => selectedConfigurations.has(rule.id))}
                      onChange={(e) => {
                        if (!isGlobal) {
                          paginatedData.forEach(rule => onSelectRule(rule.id, e.target.checked));
                        }
                      }}
                      disabled={isGlobal}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                    />
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {isGlobal ? (
                      'ID'
                    ) : (
                      <button
                        onClick={() => handleSortChange(CFD_SORT_FIELDS.ID)}
                        className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                      >
                        ID
                        <SortIcon column={CFD_SORT_FIELDS.ID} sortBy={sortBy} sortDirection={sortDirection} />
                      </button>
                    )}
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {isGlobal ? (
                      'Campaign ID'
                    ) : (
                      <button
                        onClick={() => handleSortChange(CFD_SORT_FIELDS.CAMPAIGN_ID)}
                        className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                      >
                        Campaign ID
                        <SortIcon column={CFD_SORT_FIELDS.CAMPAIGN_ID} sortBy={sortBy} sortDirection={sortDirection} />
                      </button>
                    )}
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {isGlobal ? (
                      'Site ID'
                    ) : (
                      <button
                        onClick={() => handleSortChange(CFD_SORT_FIELDS.SITE_IDS)}
                        className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                      >
                        Site ID
                        <SortIcon column={CFD_SORT_FIELDS.SITE_IDS} sortBy={sortBy} sortDirection={sortDirection} />
                      </button>
                    )}
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Thresholds
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {isGlobal ? (
                      'Status'
                    ) : (
                      <button
                        onClick={() => handleSortChange(CFD_SORT_FIELDS.STATUS)}
                        className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                      >
                        Status
                        <SortIcon column={CFD_SORT_FIELDS.STATUS} sortBy={sortBy} sortDirection={sortDirection} />
                      </button>
                    )}
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {isGlobal ? (
                      'Updated'
                    ) : (
                      <button
                        onClick={() => handleSortChange(CFD_SORT_FIELDS.UPDATED_ON)}
                        className="flex items-center gap-1 hover:text-gray-700 transition-colors"
                      >
                        Updated
                        <SortIcon column={CFD_SORT_FIELDS.UPDATED_ON} sortBy={sortBy} sortDirection={sortDirection} />
                      </button>
                    )}
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {paginatedData.map(rule => (
                  <tr
                    key={rule.id}
                    className={cn(
                      'hover:bg-gray-50',
                      selectedConfigurations.has(rule.id) && 'bg-primary-50'
                    )}
                  >
                    <td className="px-3 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedConfigurations.has(rule.id)}
                        onChange={(e) => onSelectRule(rule.id, e.target.checked)}
                        disabled={isGlobal}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                      />
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                      {rule.id}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">
                      {rule.campaignId || '-'}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-green-600 font-medium">
                      {(() => {
                        const siteIdInfo = formatSiteIds(rule.siteIds);
                        if (!siteIdInfo.full) return '-';
                        if (!siteIdInfo.hasMore) return siteIdInfo.display;

                        return (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="cursor-help">
                                {siteIdInfo.display}
                                <span className="ml-1 text-xs text-gray-500 font-normal">
                                  +{siteIdInfo.remaining} more
                                </span>
                              </span>
                            </TooltipTrigger>
                            <TooltipContent className="bg-gray-900 text-white border-gray-900 max-w-md">
                              <div className="text-sm">
                                <div className="font-semibold mb-2">All Site IDs:</div>
                                <div className="whitespace-normal break-words leading-relaxed">
                                  {rule.siteIds?.join(', ')}
                                </div>
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        );
                      })()}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        {rule.inheritedThresholds.minuteThreshold.enabled && 
                         rule.inheritedThresholds.minuteThreshold.value !== null && 
                         rule.inheritedThresholds.minuteThreshold.value > 0 && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-primary-800">
                            Min: {rule.inheritedThresholds.minuteThreshold.value}
                          </span>
                        )}
                        {rule.inheritedThresholds.hourThreshold.enabled && 
                         rule.inheritedThresholds.hourThreshold.value !== null && 
                         rule.inheritedThresholds.hourThreshold.value > 0 && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Hour: {rule.inheritedThresholds.hourThreshold.value}
                          </span>
                        )}
                        {rule.inheritedThresholds.dayThreshold.enabled && 
                         rule.inheritedThresholds.dayThreshold.value !== null && 
                         rule.inheritedThresholds.dayThreshold.value > 0 && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                            Day: {rule.inheritedThresholds.dayThreshold.value}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <StatusToggle
                        id={rule.id.toString()}
                        checked={rule.status}
                        onChange={(checked) => onStatusToggle(rule.id, checked)}
                        disabled={
                          !hasWritePermission ||
                          isGlobal || 
                          updatingRules.has(rule.id) || 
                          bulkUpdatingRules.has(rule.id)
                        }
                        loading={updatingRules.has(rule.id) || bulkUpdatingRules.has(rule.id)}
                      />
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600">
                      {formatDate(rule.updatedOn)}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm font-medium">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => hasWritePermission && onEditConfiguration?.(rule)}
                            disabled={!hasWritePermission}
                            className={`p-2 rounded-md transition-colors ${
                              hasWritePermission 
                                ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-100' 
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                          >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent className="bg-gray-900 text-white border-gray-900">
                          <p>{hasWritePermission ? 'Edit configuration' : 'You do not have permission to edit configurations'}</p>
                        </TooltipContent>
                      </Tooltip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {CFD_CONFIG_LEVELS.GLOBAL !== level && data.length > 0 && (
            <div className="px-4 py-3 border-t border-gray-200 bg-white">
              <Pagination
                pageSizeOptions={[...CFD_PAGINATION.PAGE_SIZE_OPTIONS]}
                pagination={{
                  currentPage: validCurrentPage,
                  totalPages,
                  pageSize,
                  totalRecords: data.length
                }}
                onPageChange={handlePageChange}
                itemName="rules"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LevelPanel;
