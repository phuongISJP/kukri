import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {cn} from '@/lib/utils';
import {LoadingSpinner} from '@/components/ui/tailwind';
import {CFDRule, CFDRuleWithInheritance, CFDTableState, ViewMode} from '@/types/cfd';
import {StatusToggle} from './StatusToggle';
import {BulkActionsPanel} from './BulkActionsPanel';
import Pagination from '@/components/ui/Pagination';
import ViewModeToggle from './ViewModeToggle';
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from '@/components/ui/tooltip';
import {SearchX} from 'lucide-react';

interface CFDDataTableProps {
    data: CFDRuleWithInheritance[];
    loading?: boolean;
    hasSearched?: boolean;
    isBulkActionInProgress?: boolean;onRuleUpdate?: (ruleId: number, updates: Partial<CFDRule>) => void;
    onBulkAction?: (action: 'enable' | 'disable', ruleIds: number[]) => void;
    onAddRule?: () => void;
    onEditRule?: (rule: CFDRuleWithInheritance) => void;
    className?: string;
}

const CFDDataTable: React.FC<CFDDataTableProps> = ({
                                                       data,
                                                       loading = false,
                                                       hasSearched = false,
                                                       isBulkActionInProgress = false,onRuleUpdate,
                                                       onBulkAction,
                                                       onAddRule,
                                                       onEditRule,
                                                       className
                                                   }) => {
    const [tableState, setTableState] = useState<CFDTableState>({
        selectedRules: new Set(),
        expandedRules: new Set(),
        sortBy: 'lastModified',
        sortDirection: 'desc',
        viewMode: 'group'
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(20);
    const [hasSearchedPrev, setHasSearchedPrev] = useState(false);

    const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

    const groupedData = useMemo(() => {
        const sortRules = (rules: CFDRuleWithInheritance[]) => {
            return rules.sort((a, b) => {
                let comparison = 0;
                switch (tableState.sortBy) {
                    case 'campaign_id':
                        const aCampaign = a.campaign_id || 0;
                        const bCampaign = b.campaign_id || 0;
                        comparison = aCampaign - bCampaign;
                        break;
                    case 'site_id':
                        const aSite = a.site_id && a.site_id.length > 0 ? a.site_id[0] : 0;
                        const bSite = b.site_id && b.site_id.length > 0 ? b.site_id[0] : 0;
                        comparison = aSite - bSite;
                        break;
                    case 'status':
                        comparison = Number(b.status) - Number(a.status);
                        break;
                    case 'lastModified':
                    case 'created_at':
                    default:
                        comparison = new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
                        break;
                }
                return tableState.sortDirection === 'asc' ? comparison : -comparison;
            });
        };

        const groups = {
            global: sortRules(data.filter(rule => rule.config_level === 'GLOBAL')),
            campaign: sortRules(data.filter(rule => rule.config_level === 'CAMPAIGN')),
            site: sortRules(data.filter(rule => rule.config_level === 'CAMPAIGN_SITE'))
        };

        return groups;
    }, [data, tableState.sortBy, tableState.sortDirection]);

    const filteredAndSortedData = useMemo(() => {
        const flattened: CFDRuleWithInheritance[] = [];

        const isListView = tableState.viewMode === 'list';

        flattened.push(...groupedData.global);

        if (isListView || !collapsedGroups.has('campaign')) {
            flattened.push(...groupedData.campaign);
        }

        if (isListView || !collapsedGroups.has('site')) {
            flattened.push(...groupedData.site);
        }

        return flattened;
    }, [groupedData, collapsedGroups, tableState.viewMode]);


    useEffect(() => {
        if (hasSearched && !hasSearchedPrev) {
            setCurrentPage(1);
        }
        setHasSearchedPrev(hasSearched);
    }, [hasSearched, hasSearchedPrev]);


    useEffect(() => {
        setCurrentPage(1);
    }, [data.length, collapsedGroups]);

    const totalPages = Math.max(1, Math.ceil(filteredAndSortedData.length / pageSize));
    const validCurrentPage = Math.min(currentPage, totalPages);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const paginatedData = filteredAndSortedData.slice(
        (validCurrentPage - 1) * pageSize,
        validCurrentPage * pageSize
    );


    const paginatedGroupedData = useMemo(() => {
        return {
            global: paginatedData.filter(rule => rule.config_level === 'GLOBAL'),
            campaign: paginatedData.filter(rule => rule.config_level === 'CAMPAIGN'),
            site: paginatedData.filter(rule => rule.config_level === 'CAMPAIGN_SITE')
        };
    }, [paginatedData]);


  const selectedRulesStats = useMemo(() => {
    const selectedIds = Array.from(tableState.selectedRules);


    const selectedRulesData = data.filter(rule =>
      selectedIds.includes(rule.id) && rule.config_level !== 'GLOBAL'
    );

    const enabledCount = selectedRulesData.filter(rule => rule.status === true).length;
    const disabledCount = selectedRulesData.filter(rule => rule.status === false).length;

    return {
      total: selectedIds.length,
      validCount: selectedRulesData.length,
      enabledCount,
      disabledCount
    };
  }, [tableState.selectedRules, data]);const handleSort = useCallback((column: CFDTableState['sortBy']) => {
        setTableState(prev => ({
            ...prev,
            sortBy: column,
            sortDirection: prev.sortBy === column && prev.sortDirection === 'asc' ? 'desc' : 'asc'
        }));
    }, []);

    const handleSelectRule = useCallback((ruleId: number, selected: boolean) => {
        setTableState(prev => {
            const newSelected = new Set(prev.selectedRules);
            if (selected) {
                newSelected.add(ruleId);
            } else {
                newSelected.delete(ruleId);
            }
            return {...prev, selectedRules: newSelected};
        });
    }, []);

    const handleSelectAll = useCallback((selected: boolean) => {
        setTableState(prev => ({
            ...prev,
            selectedRules: selected ? new Set(paginatedData.filter(rule => rule.config_level !== 'GLOBAL').map(rule => rule.id)) : new Set()
        }));
    }, [paginatedData]);

    const handleStatusToggle = useCallback((ruleId: number, status: boolean) => {

    if (isBulkActionInProgress) {
      return;
    }onRuleUpdate?.(ruleId, {status});
    }, [onRuleUpdate, isBulkActionInProgress]);

    const handleBulkAction = useCallback((action: 'enable' | 'disable') => {
        const selectedIds = Array.from(tableState.selectedRules);

    const targetStatus = action === 'enable';
    const relevantIds = data
      .filter(rule =>
        selectedIds.includes(rule.id) &&
        rule.config_level !== 'GLOBAL' &&
        rule.status !== targetStatus
      )
      .map(rule => rule.id);

    if (relevantIds.length > 0) {
            onBulkAction?.(action, relevantIds);
            setTableState(prev => ({...prev, selectedRules: new Set()}));
        }
    }, [tableState.selectedRules, data, onBulkAction]);

    const toggleGroup = useCallback((groupType: string) => {
        setCollapsedGroups(prev => {
            const newSet = new Set(prev);
            if (newSet.has(groupType)) {
                newSet.delete(groupType);
            } else {
                newSet.add(groupType);
            }
            return newSet;
        });
    }, []);

    const handleViewModeChange = useCallback((mode: ViewMode) => {
        setTableState(prev => ({
            ...prev,
            viewMode: mode
        }));
        setCurrentPage(1);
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
        if (!siteIds) {
            return {display: '-', full: null, hasMore: false, remaining: 0};
        }


        const idsArray = siteIds;

        if (idsArray.length === 0) {
            return {display: '-', full: null, hasMore: false, remaining: 0};
        }

        const displayIds = idsArray.slice(0, maxDisplay);
        const remaining = idsArray.length - maxDisplay;

        return {
            display: displayIds.join(', '),
            full: idsArray.join(', '),
            hasMore: remaining > 0,
            remaining
        };
    };

    const getGlobalIndex = useCallback((ruleId: number): number => {
        const indexInFiltered = filteredAndSortedData.findIndex(rule => rule.id === ruleId);
        return indexInFiltered + 1;
    }, [filteredAndSortedData]);

    const getSortIcon = (column: CFDTableState['sortBy']) => {
        if (tableState.sortBy !== column) {
            return (
                <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/>
                </svg>
            );
        }
        return tableState.sortDirection === 'asc' ? (
            <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7"/>
            </svg>
        ) : (
            <svg className="w-4 h-4 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
            </svg>
        );
    };

    const renderRuleRow = useCallback((rule: CFDRuleWithInheritance) => (
        <tr
            key={rule.id}
            className={cn(
                'bg-white hover:bg-gray-50 border-b border-gray-100',
                tableState.selectedRules.has(rule.id) && 'bg-primary-50'
            )}
        >
            <td className="px-3 py-4 whitespace-nowrap">
                <input
                    type="checkbox"
                    checked={tableState.selectedRules.has(rule.id)}
                    onChange={(e) => handleSelectRule(rule.id, e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                    disabled={rule.config_level === 'GLOBAL'}
                />
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                {getGlobalIndex(rule.id)}
            </td>
            <td className="px-3 py-4 whitespace-nowrap">
        <span className={cn(
            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
            rule.config_level === 'GLOBAL' && 'bg-purple-100 text-purple-800',
            rule.config_level === 'CAMPAIGN' && 'bg-blue-100 text-blue-800',
            rule.config_level === 'CAMPAIGN_SITE' && 'bg-green-100 text-green-800'
        )}>
          {rule.config_level === 'CAMPAIGN_SITE' ? 'CAMPAIGN SITE' : rule.config_level}
        </span>
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">
                {rule.campaign_id || '-'}
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm text-green-600 font-medium">
                {(() => {
                    const siteIdInfo = formatSiteIds(rule.site_id);

                    if (!siteIdInfo.full) {
                        return '-';
                    }

                    if (!siteIdInfo.hasMore) {
                        return siteIdInfo.display;
                    }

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
                                        {rule.site_id?.join(', ')}
                                    </div>
                                </div>
                            </TooltipContent>
                        </Tooltip>
                    );
                })()}
            </td>
            <td className="px-3 py-4 whitespace-nowrap">
                <div className="flex flex-col gap-1">
                    {rule.inheritedThresholds.minute.value && (
                        <span
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-primary-800">
              Min: {rule.inheritedThresholds.minute.value}
            </span>
                    )}
                    {rule.inheritedThresholds.hour.value && (
                        <span
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Hour: {rule.inheritedThresholds.hour.value}
            </span>
                    )}
                    {rule.inheritedThresholds.day.value && (
                        <span
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
              Day: {rule.inheritedThresholds.day.value}
            </span>
                    )}
                </div>
            </td>
            <td className="px-3 py-4 whitespace-nowrap">
                <StatusToggle
                    id={rule.id.toString()}
                    checked={rule.status}
                    onChange={(checked) => handleStatusToggle(rule.id, checked)}
                    disabled={rule.config_level === 'GLOBAL' || isBulkActionInProgress}
                />
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600">
                {formatDate(rule.created_at)}
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm font-medium">
                <div className="flex items-center gap-2">
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                onClick={() => onEditRule?.(rule)}
                                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                                </svg>
                            </button>
                        </TooltipTrigger>
                        <TooltipContent className="bg-gray-900 text-white border-gray-900">
                            <p>Edit configuration</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
            </td>
        </tr>
    ), [handleSelectRule, handleStatusToggle, onEditRule, tableState.selectedRules, isBulkActionInProgress, getGlobalIndex]);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <LoadingSpinner size="lg" message='Searching...'/>
            </div>
        );
    }

    return (
        <TooltipProvider delayDuration={0}>
            <div className={cn('space-y-4', className)}>
                {/* Action Bar - Only show when there are results */}
                {filteredAndSortedData.length > 0 && (
                    <div
                        className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3">
                        <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {filteredAndSortedData.length.toLocaleString()} rules found
                  {tableState.selectedRules.size > 0 && (
                      <span className="ml-2 text-blue-600">
                    ({tableState.selectedRules.size} selected)
                  </span>
                  )}
              </span>
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Bulk Actions */}
                            {tableState.selectedRules.size > 0 && (
                                <>
                                    <button
                                        onClick={() => handleBulkAction('enable')}
                                        disabled={selectedRulesStats.disabledCount === 0}
                    className={cn(
                      "px-3 py-1.5 text-sm font-medium rounded-md border transition-colors",
                      selectedRulesStats.disabledCount === 0
                        ? "text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed opacity-60"
                        : "text-green-700 bg-green-50 border-green-200 hover:bg-green-100"
                    )}
                    title={
                      selectedRulesStats.disabledCount === 0
                        ? "No disabled rules selected"
                        : `Enable ${selectedRulesStats.disabledCount} rule(s)`
                    }
                                    >
                                        Enable {selectedRulesStats.disabledCount > 0 && `(${selectedRulesStats.disabledCount})`}
                                    </button>
                                    <button
                                        onClick={() => handleBulkAction('disable')}disabled={selectedRulesStats.enabledCount === 0}
                                        className={cn(
                      "px-3 py-1.5 text-sm font-medium rounded-md border transition-colors",
                      selectedRulesStats.enabledCount === 0
                        ? "text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed opacity-60"
                        : "text-orange-700 bg-orange-50 border-orange-200  hover:bg-orange-100"
                                    )}
                                        title={
                      selectedRulesStats.enabledCount === 0
                        ? "No enabled rules selected"
                        : `Disable ${selectedRulesStats.enabledCount} rule(s)`
                    }
                  >
                    Disable {selectedRulesStats.enabledCount > 0 && `(${selectedRulesStats.enabledCount})`}
                                    </button>
                                </>
                            )}

                            {/* Add Rule Button */}
                            {onAddRule && (
                                <button
                                    onClick={onAddRule}
                                    className="px-3 py-1.5 text-sm font-medium text-white bg-primary-600 border border-primary-600 rounded-md hover:bg-primary-700 flex items-center gap-1"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M12 4v16m8-8H4"/>
                                    </svg>
                                    Add Configuration
                                </button>
                            )}

                            {/* View Mode Toggle */}
                            <ViewModeToggle
                                viewMode={tableState.viewMode}
                                onViewModeChange={handleViewModeChange}
                            />
                        </div>
                    </div>
                )}

                {/* Empty State - Only show after search has been performed */}
                {filteredAndSortedData.length === 0 && !loading && hasSearched && (
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="text-center py-12">
                            <SearchX className="w-16 h-16 text-gray-400 mx-auto mb-4"/>
                            <div className="text-gray-400 text-lg mb-2">
                                No rules found
                            </div>
                            <div className="text-gray-500 text-sm mb-6">
                                Try adjusting your search filters or criteria
                            </div>
                            {onAddRule && (
                                <button
                                    onClick={onAddRule}
                                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-primary-600 rounded-md hover:bg-primary-700 flex items-center gap-2 mx-auto"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                              d="M12 4v16m8-8H4"/>
                                    </svg>
                                    Add Configuration
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Initial State - Show before any search is performed */}
                {filteredAndSortedData.length === 0 && !loading && !hasSearched && (
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="text-center py-12">
                            <div className="text-gray-400 text-lg mb-2">
                                No search criteria applied
                            </div>
                            <div className="text-gray-500 text-sm">
                                Use the filter panel above to search for rules
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Table */}
                {filteredAndSortedData.length > 0 && (
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-3 py-3 text-left">
                                        <input
                                            type="checkbox"
                                            checked={paginatedData.filter(rule => rule.config_level !== 'GLOBAL').length > 0 && paginatedData.filter(rule => rule.config_level !== 'GLOBAL').every(rule => tableState.selectedRules.has(rule.id))}
                                            onChange={(e) => handleSelectAll(e.target.checked)}
                                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                    </th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        ID
                                    </th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Level
                                    </th>
                                    <th
                                        className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                                        onClick={() => handleSort('campaign_id')}
                                    >
                                        <div className="flex items-center gap-1">
                                            Campaign ID
                                            {getSortIcon('campaign_id')}
                                        </div>
                                    </th>
                                    <th
                                        className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                                        onClick={() => handleSort('site_id')}
                                    >
                                        <div className="flex items-center gap-1">
                                            Site ID
                                            {getSortIcon('site_id')}
                                        </div>
                                    </th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thresholds
                                    </th>
                                    <th
                                        className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                                        onClick={() => handleSort('status')}
                                    >
                                        <div className="flex items-center gap-1">
                                            Status
                                            {getSortIcon('status')}
                                        </div>
                                    </th>
                                    <th
                                        className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                                        onClick={() => handleSort('lastModified')}
                                    >
                                        <div className="flex items-center gap-1">
                                            Updated
                                            {getSortIcon('lastModified')}
                                        </div>
                                    </th>
                                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                                </thead>
                                <tbody className="bg-white">
                                {tableState.viewMode === 'group' ? (
                                    <>
                                        {/* GROUP VIEW MODE */}
                                        {/* Global Rules Group */}
                                        {paginatedGroupedData.global.length > 0 && (
                                            <>
                                                <tr className="bg-purple-50 border-b border-purple-200">
                                                    <td colSpan={9} className="px-3 py-3">
                                                        <div
                                                            className="flex items-center gap-2 text-sm font-medium text-purple-700">
                                                            Global
                                                        </div>
                                                    </td>
                                                </tr>
                                                {paginatedGroupedData.global.map(renderRuleRow)}
                                            </>
                                        )}

                                        {/* Campaign Rules Group */}
                                        {groupedData.campaign.length > 0 && (
                                            <>
                                                <tr className="bg-blue-50 border-b border-blue-200">
                                                    <td colSpan={9} className="px-3 py-3">
                                                        <button
                                                            onClick={() => toggleGroup('campaign')}
                                                            className="flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900"
                                                        >
                                                            <svg
                                                                className={cn(
                                                                    "w-4 h-4 transition-transform",
                                                                    collapsedGroups.has('campaign') ? 'rotate-0' : 'rotate-90'
                                                                )}
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                            >
                                                                <path strokeLinecap="round" strokeLinejoin="round"
                                                                      strokeWidth={2} d="M9 5l7 7-7 7"/>
                                                            </svg>
                                                            Campaign ({groupedData.campaign.length})
                                                        </button>
                                                    </td>
                                                </tr>
                                                {!collapsedGroups.has('campaign') && paginatedGroupedData.campaign.map(renderRuleRow)}
                                            </>
                                        )}

                                        {/* Campaign Site Rules Group */}
                                        {groupedData.site.length > 0 && (
                                            <>
                                                <tr className="bg-green-50 border-b border-green-200">
                                                    <td colSpan={9} className="px-3 py-3">
                                                        <button
                                                            onClick={() => toggleGroup('site')}
                                                            className="flex items-center gap-2 text-sm font-medium text-green-700 hover:text-green-900"
                                                        >
                                                            <svg
                                                                className={cn(
                                                                    "w-4 h-4 transition-transform",
                                                                    collapsedGroups.has('site') ? 'rotate-0' : 'rotate-90'
                                                                )}
                                                                fill="none"
                                                                viewBox="0 0 24 24"
                                                                stroke="currentColor"
                                                            >
                                                                <path strokeLinecap="round" strokeLinejoin="round"
                                                                      strokeWidth={2} d="M9 5l7 7-7 7"/>
                                                            </svg>
                                                            Campaign Site ({groupedData.site.length})
                                                        </button>
                                                    </td>
                                                </tr>
                                                {!collapsedGroups.has('site') && paginatedGroupedData.site.map(renderRuleRow)}
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        {/* LIST VIEW MODE - Flat list of all rules */}
                                        {paginatedData.map(renderRuleRow)}
                                    </>
                                )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}

                            <div className="px-4 py-3 border-t border-gray-200">
                                <Pagination
                                    pageSizeOptions={[10, 20, 50, 100]}
                                    pagination={{
                                        currentPage: validCurrentPage,
                                        totalPages,
                                        pageSize,
                                        totalRecords: filteredAndSortedData.length
                                    }}
                                    onPageChange={(page, size) => {
                                        setCurrentPage(page);
                                        setPageSize(size);
                                    }}
                                    itemName="rules"
                                />
                            </div>

                    </div>
                )}

            </div>

            {onBulkAction && (
                <BulkActionsPanel
                    selectedCount={tableState.selectedRules.size}
                    onBulkAction={(action) => handleBulkAction(action.type)}
                    disabled={isBulkActionInProgress}
                />
            )}
        </TooltipProvider>
    );
};

export default CFDDataTable;
