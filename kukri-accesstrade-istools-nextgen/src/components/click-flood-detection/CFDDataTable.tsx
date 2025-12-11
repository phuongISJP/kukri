import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { LoadingSpinner } from '@/components/ui/tailwind';
import {
    CFDConfiguration,
    CFDConfigurationWithInheritance,
    CFDTableState
} from '@/types/cfd';
import { StatusToggle } from './StatusToggle';
import { SortIcon } from './SortIcon';
import Pagination from '@/components/ui/Pagination';
import ViewModeToggle from './ViewModeToggle';
import GroupedCFDTable from './GroupedCFDTable';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger
} from '@/components/ui/tooltip';
import { SearchX } from 'lucide-react';
import {
    CFD_ACTION_TYPES,
    CFD_CONFIG_LEVELS,
    CFD_PAGINATION,
    CFD_SORT_FIELDS,
    CFD_VIEW_MODES,
    CFDActionType,
    CFDViewMode,
} from '@/constants/cfd';
import { sortCFDConfigurations } from '@/hooks/useCFDSort';
import { getTestId } from "@/utils/testId";

interface CFDDataTableProps {
    data: CFDConfigurationWithInheritance[];
    loading?: boolean;
    hasSearched?: boolean;
    isInitialLoad?: boolean;
    error?: string;
    onRetry?: () => void;
    isBulkActionInProgress?: boolean; onConfigurationUpdate?: (configurationId: number, updates: Partial<CFDConfiguration>) => Promise<void>;
    onBulkAction?: (action: CFDActionType, configurationIds: number[]) => Promise<void>;
    onAddConfiguration?: () => void;
    onEditConfiguration?: (configuration: CFDConfigurationWithInheritance) => void;
    onViewModeChange?: (mode: CFDViewMode) => void;
    hasWritePermission?: boolean;
    className?: string;
}

const CFDDataTable: React.FC<CFDDataTableProps> = ({
    data,
    loading = false,
    hasSearched = false,
    isInitialLoad = false,
    error,
    onRetry,
    isBulkActionInProgress = false, onConfigurationUpdate,
    onBulkAction,
    onAddConfiguration,
    onEditConfiguration,
    onViewModeChange,
    hasWritePermission = false,
    className
}) => {
    const [tableState, setTableState] = useState<CFDTableState>({
        selectedConfigurations: new Set(),
        expandedConfigurations: new Set(),
        sortBy: CFD_SORT_FIELDS.ID,
        sortDirection: 'desc',
        viewMode: CFD_VIEW_MODES.GROUP
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState<number>(CFD_PAGINATION.DEFAULT_PAGE_SIZE);
    const [hasSearchedPrev, setHasSearchedPrev] = useState(false);

    const [isLocalBulkProcessing, setIsLocalBulkProcessing] = useState(false);
    const [updatingRules, setUpdatingRules] = useState<Set<number>>(new Set());
    const [bulkUpdatingRules, setBulkUpdatingRules] = useState<Set<number>>(new Set());

    const displayedData = useMemo(() => {
        return (data || []).filter( rule => rule != null && rule.id != null );
    }, [data]);

    const dataRef = useRef(displayedData);
    const selectedRulesRef = useRef(tableState.selectedConfigurations);
    const updatingRulesRef = useRef<Set<number>>(new Set());

    useEffect(() => {
        dataRef.current = displayedData;
    }, [displayedData]);

    useEffect(() => {
        selectedRulesRef.current = tableState.selectedConfigurations;
    }, [tableState.selectedConfigurations]);

    useEffect(() => {
        return () => {
            updatingRulesRef.current.clear();
        };
    }, []);

    useEffect(() => {
        const currentUpdatingIds = Array.from(updatingRulesRef.current);
        const currentDataIds = new Set(data.map(rule => rule.id));

        currentUpdatingIds.forEach(id => {
            if (!currentDataIds.has(id)) {
                updatingRulesRef.current.delete(id);
            }
        });
    }, [data]);

    const sortRules = useCallback((rules: CFDConfigurationWithInheritance[]) => {
        return sortCFDConfigurations(rules, tableState.sortBy, tableState.sortDirection);
    }, [tableState.sortBy, tableState.sortDirection]);

    const filteredAndSortedData = useMemo(() => {
        const globalRules: CFDConfigurationWithInheritance[] = [];
        const nonGlobalRules: CFDConfigurationWithInheritance[] = [];
        for (const rule of displayedData) {
            if (rule.configLevel === CFD_CONFIG_LEVELS.GLOBAL) {
                globalRules.push(rule);
            } else {
                nonGlobalRules.push(rule);
            }
        }
        return [...sortRules( globalRules ), ...sortRules( nonGlobalRules )];
    }, [displayedData, sortRules]);


    useEffect(() => {
        if (hasSearched && !hasSearchedPrev) {
            setCurrentPage(1);
        }
        setHasSearchedPrev(hasSearched);
    }, [hasSearched, hasSearchedPrev]);


    useEffect(() => {
        setCurrentPage(1);
    }, [displayedData.length]);

    const totalPages = useMemo(() => {
        return Math.max(1, Math.ceil(filteredAndSortedData.length / pageSize));
    }, [filteredAndSortedData.length, pageSize]);

    const validCurrentPage = Math.min(currentPage, totalPages);

    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const paginatedData = useMemo(() => {
        const cleanData = filteredAndSortedData.filter(rule => rule != null && rule.id != null);
        return cleanData.slice(
            (validCurrentPage - 1) * pageSize,
            validCurrentPage * pageSize
        );
    }, [filteredAndSortedData, validCurrentPage, pageSize]);


    const selectedRulesStats = useMemo(() => {
        const selectedIds = Array.from(tableState.selectedConfigurations);

        const selectedRulesData = displayedData.filter(rule =>
            selectedIds.includes(rule.id) && rule.configLevel !== 'GLOBAL'
        );

        const enabledCount = selectedRulesData.filter(rule => rule.status).length;
        const disabledCount = selectedRulesData.filter(rule => !rule.status).length;

        return {
            total: selectedIds.length,
            validCount: selectedRulesData.length,
            enabledCount,
            disabledCount
        };
    }, [tableState.selectedConfigurations, displayedData]); const handleSort = useCallback((column: CFDTableState['sortBy']) => {
        setTableState(prev => ({
            ...prev,
            sortBy: column,
            sortDirection: prev.sortBy === column && prev.sortDirection === 'asc' ? 'desc' : 'asc'
        }));
    }, []);

    const handleSelectRule = useCallback((ruleId: number, selected: boolean) => {
        setTableState(prev => {
            const newSelected = new Set(prev.selectedConfigurations);
            if (selected) {
                newSelected.add(ruleId);
            } else {
                newSelected.delete(ruleId);
            }
            return { ...prev, selectedConfigurations: newSelected };
        });
    }, []);

    const handleSelectAll = useCallback((selected: boolean) => {
        setTableState(prev => ({
            ...prev,
            selectedConfigurations: selected ? new Set(filteredAndSortedData.filter(rule => rule.configLevel !== 'GLOBAL').map(rule => rule.id)) : new Set()
        }));
    }, [filteredAndSortedData]);

    const handleStatusToggle = useCallback(async (ruleId: number, status: boolean) => {
        if (isBulkActionInProgress || updatingRulesRef.current.has(ruleId) || isLocalBulkProcessing) {
            return;
        }

        const currentStatus = dataRef.current.find(rule => rule.id === ruleId)?.status;
        
        if (currentStatus === status) {
            return;
        }

        updatingRulesRef.current.add(ruleId);

        try {
            setUpdatingRules(prev => new Set(prev).add(ruleId));

            if (onConfigurationUpdate) {
                await onConfigurationUpdate(ruleId, { status });
            }

        } catch (error) {
            throw error;
        } finally {
            updatingRulesRef.current.delete(ruleId);
            setUpdatingRules(prev => {
                const newSet = new Set(prev);
                newSet.delete(ruleId);
                return newSet;
            });
        }
    }, [onConfigurationUpdate, isBulkActionInProgress, isLocalBulkProcessing]);

    const handleBulkAction = useCallback(async (action: CFDActionType) => {
        if (isLocalBulkProcessing || isBulkActionInProgress) {
            return;
        }

        const currentSelectedRules = selectedRulesRef.current;
        const currentData = dataRef.current;

        const selectedIds = Array.from(currentSelectedRules);
        const targetStatus = action === 'enable';

        const rulesToUpdate = currentData.filter(rule =>
            selectedIds.includes(rule.id) &&
            rule.configLevel !== CFD_CONFIG_LEVELS.GLOBAL &&
            rule.status !== targetStatus
        );

        if (rulesToUpdate.length === 0) {
            return;
        }

        const relevantIds = rulesToUpdate.map(rule => rule.id);

        try {
            setIsLocalBulkProcessing(true);
            setBulkUpdatingRules(new Set(relevantIds));

            if (onBulkAction) {
                await onBulkAction(action, relevantIds);
            }
            await new Promise(resolve => setTimeout(resolve, 100));
            setTableState(prev => ({ ...prev, selectedConfigurations: new Set() }));
        } catch (error) {
            throw error;
        } finally {
            setIsLocalBulkProcessing(false);
            setBulkUpdatingRules(new Set());
        }
    }, [isLocalBulkProcessing, isBulkActionInProgress, onBulkAction]);



    const handleViewModeChange = useCallback((mode: CFDViewMode) => {
        setTableState(prev => ({
            ...prev,
            viewMode: mode
        }));
        setCurrentPage(1);
        onViewModeChange?.(mode);
    }, [onViewModeChange]);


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
            return { display: '-', full: null, hasMore: false, remaining: 0 };
        }

        const idsArray = siteIds;

        if (idsArray.length === 0) {
            return { display: '-', full: null, hasMore: false, remaining: 0 };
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
        return <SortIcon column={column} sortBy={tableState.sortBy} sortDirection={tableState.sortDirection} />;
    };

    const renderRuleRow = useCallback((rule: CFDConfigurationWithInheritance) => (
        <tr
            key={rule.id}
            className={cn(
                'bg-white hover:bg-gray-50 border-b border-gray-100',
                tableState.selectedConfigurations.has(rule.id) && 'bg-primary-50'
            )}
        >
            <td className="px-3 py-4 whitespace-nowrap">
                <input
                    type="checkbox"
                    checked={tableState.selectedConfigurations.has(rule.id)}
                    onChange={(e) => handleSelectRule(rule.id, e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                    disabled={rule.configLevel === CFD_CONFIG_LEVELS.GLOBAL}
                />
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-900">
                {rule.id}
            </td>
            <td className="px-3 py-4 whitespace-nowrap">
                <span className={cn(
                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                    rule.configLevel === CFD_CONFIG_LEVELS.GLOBAL && 'bg-purple-100 text-purple-800',
                    rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN && 'bg-blue-100 text-blue-800',
                    rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE && 'bg-green-100 text-green-800'
                )}>
                    {rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE ? 'CAMPAIGN SITE' : rule.configLevel}
                </span>
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm text-blue-600 font-medium">
                {rule.campaignId || '-'}
            </td>
            <td className="px-3 py-4 whitespace-nowrap text-sm text-green-600 font-medium">
                {(() => {
                    const siteIdInfo = formatSiteIds(rule.siteIds);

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
                    {rule.inheritedThresholds.minuteThreshold.enabled && rule.inheritedThresholds.minuteThreshold.value !== null && rule.inheritedThresholds.minuteThreshold.value > 0 && (
                        <span
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-primary-800">
                            Min: {rule.inheritedThresholds.minuteThreshold.value}
                        </span>
                    )}
                    {rule.inheritedThresholds.hourThreshold.enabled && rule.inheritedThresholds.hourThreshold.value !== null && rule.inheritedThresholds.hourThreshold.value > 0 && (
                        <span
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Hour: {rule.inheritedThresholds.hourThreshold.value}
                        </span>
                    )}
                    {rule.inheritedThresholds.dayThreshold.enabled && rule.inheritedThresholds.dayThreshold.value !== null && rule.inheritedThresholds.dayThreshold.value > 0 && (
                        <span
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                            Day: {rule.inheritedThresholds.dayThreshold.value}
                        </span>
                    )}
                </div>
            </td>
            <td className="px-3 py-4 whitespace-nowrap">
                <StatusToggle
                    id={rule.id.toString()}
                    checked={rule.status}
                    onChange={(checked) => handleStatusToggle(rule.id, checked)}
                    disabled={
                        !hasWritePermission ||
                        rule.configLevel === CFD_CONFIG_LEVELS.GLOBAL || 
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
                <div className="flex items-center gap-2">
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
                </div>
            </td>
        </tr>
    ), [handleSelectRule, handleStatusToggle, onEditConfiguration, tableState.selectedConfigurations, getGlobalIndex, updatingRules, bulkUpdatingRules]);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <LoadingSpinner size="lg" message='Loading configurations...' />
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
                                {filteredAndSortedData.length.toLocaleString()} configuration(s) found
                                {tableState.selectedConfigurations.size > 0 && (
                                    <span className="ml-2 text-blue-600">
                                        ({tableState.selectedConfigurations.size} selected)
                                    </span>
                                )}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            {/* Bulk Actions - Only show when user has write permission */}
                            {tableState.selectedConfigurations.size > 0 && hasWritePermission && (
                                <>
                                    <button
                                        {...getTestId('bulk-enable-button')}
                                        onClick={() => handleBulkAction(CFD_ACTION_TYPES.ENABLE)}
                                        disabled={selectedRulesStats.disabledCount === 0 || isLocalBulkProcessing || isBulkActionInProgress}
                                        className={cn(
                                            "px-3 py-1.5 text-sm font-medium rounded-md border transition-colors flex items-center gap-1.5",
                                            selectedRulesStats.disabledCount === 0 || isLocalBulkProcessing || isBulkActionInProgress
                                                ? "text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed opacity-60"
                                                : "text-green-700 bg-green-50 border-green-200 hover:bg-green-100"
                                        )}
                                        title={
                                            isLocalBulkProcessing || isBulkActionInProgress
                                                ? "Processing..."
                                                : selectedRulesStats.disabledCount === 0
                                                    ? "No disabled rules selected"
                                                    : `Enable ${selectedRulesStats.disabledCount} rule(s)`
                                        }
                                    >
                                        {(isLocalBulkProcessing || isBulkActionInProgress) && (
                                            <svg className="animate-spin h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                        )}
                                        Enable {selectedRulesStats.disabledCount > 0 && `(${selectedRulesStats.disabledCount})`}
                                    </button>
                                    <button
                                        {...getTestId('bulk-disable-button')}
                                        onClick={() => handleBulkAction(CFD_ACTION_TYPES.DISABLE)}
                                        disabled={selectedRulesStats.enabledCount === 0 || isLocalBulkProcessing || isBulkActionInProgress}
                                        className={cn(
                                            "px-3 py-1.5 text-sm font-medium rounded-md border transition-colors flex items-center gap-1.5",
                                            selectedRulesStats.enabledCount === 0 || isLocalBulkProcessing || isBulkActionInProgress
                                                ? "text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed opacity-60"
                                                : "text-orange-700 bg-orange-50 border-orange-200  hover:bg-orange-100"
                                        )}
                                        title={
                                            isLocalBulkProcessing || isBulkActionInProgress
                                                ? "Processing..."
                                                : selectedRulesStats.enabledCount === 0
                                                    ? "No enabled rules selected"
                                                    : `Disable ${selectedRulesStats.enabledCount} rule(s)`
                                        }
                                    >
                                        {(isLocalBulkProcessing || isBulkActionInProgress) && (
                                            <svg className="animate-spin h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                        )}
                                        Disable {selectedRulesStats.enabledCount > 0 && `(${selectedRulesStats.enabledCount})`}
                                    </button>
                                </>
                            )}

                            {/* Add Rule Button */}
                            {onAddConfiguration && (
                                <button
                                    onClick={onAddConfiguration}
                                    disabled={!hasWritePermission}
                                    className={`px-3 py-1.5 text-sm font-medium flex items-center gap-1 rounded-md ${
                                        hasWritePermission 
                                            ? 'text-white bg-primary-600 border border-primary-600 hover:bg-primary-700' 
                                            : 'text-gray-400 bg-gray-100 border border-gray-300 cursor-not-allowed'
                                    }`}
                                    title={!hasWritePermission ? 'You do not have permission to add configurations' : undefined}
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M12 4v16m8-8H4" />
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

                {/* Error State - Show when there's an error loading data */}
                {error && !loading && (
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="text-center py-12">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                                <svg className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <div className="text-gray-900 text-lg font-semibold mb-2">
                                Error Loading Configurations
                            </div>
                            <div className="text-gray-600 text-sm mb-6 max-w-md mx-auto">
                                {error}
                            </div>
                            {onRetry && (
                                <button
                                    onClick={onRetry}
                                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-red-600 rounded-md hover:bg-red-700 flex items-center gap-2 mx-auto transition-colors"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                    Retry
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Empty State - Only show after a search has been performed */}
                {filteredAndSortedData.length === 0 && !loading && !error && hasSearched && (
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="text-center py-12">
                            <SearchX className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <div className="text-gray-400 text-lg mb-2">
                                No configuration(s) found
                            </div>
                            <div className="text-gray-500 text-sm mb-6">
                                Try adjusting your search filters or criteria
                            </div>
                            {onAddConfiguration && (
                                <button
                                    onClick={onAddConfiguration}
                                    disabled={!hasWritePermission}
                                    className={`px-4 py-2 text-sm font-medium flex items-center gap-2 mx-auto rounded-md ${
                                        hasWritePermission 
                                            ? 'text-white bg-primary-600 border border-primary-600 hover:bg-primary-700' 
                                            : 'text-gray-400 bg-gray-100 border border-gray-300 cursor-not-allowed'
                                    }`}
                                    title={!hasWritePermission ? 'You do not have permission to add configurations' : undefined}
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M12 4v16m8-8H4" />
                                    </svg>
                                    Add Configuration
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Initial State - Show before any search is performed and no data available */}
                {filteredAndSortedData.length === 0 && !loading && !error && !hasSearched && !isInitialLoad && displayedData.length === 0 && (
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
                {filteredAndSortedData.length > 0 && !error && (
                    <>
                        {tableState.viewMode === CFD_VIEW_MODES.GROUP ? (
                            <GroupedCFDTable
                                data={displayedData}
                                selectedConfigurations={tableState.selectedConfigurations}
                                updatingRules={updatingRules}
                                bulkUpdatingRules={bulkUpdatingRules}
                                onSelectRule={handleSelectRule}
                                onStatusToggle={handleStatusToggle}
                                onEditConfiguration={onEditConfiguration}
                                hasWritePermission={hasWritePermission}
                            />
                        ) : (
                            <div className="bg-white border border-gray-200 rounded-lg">
                                <div className="overflow-x-auto max-h-[calc(100vh-300px)] overflow-y-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50 sticky top-0 z-10">
                                            <tr>
                                                <th className="px-3 py-3 text-left">
                                                    <input
                                                        type="checkbox"
                                                        checked={(() => {
                                                            const selectableRules = filteredAndSortedData.filter(rule => rule.configLevel !== 'GLOBAL');
                                                            return selectableRules.length > 0 && selectableRules.every(rule => tableState.selectedConfigurations.has(rule.id));
                                                        })()}
                                                        onChange={(e) => handleSelectAll(e.target.checked)}
                                                        disabled={filteredAndSortedData.filter(rule => rule.configLevel !== 'GLOBAL').length === 0}
                                                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 disabled:bg-gray-200 disabled:cursor-not-allowed"
                                                    />
                                                </th>
                                                <th
                                                    className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                                                    onClick={() => handleSort('id')}
                                                >
                                                    <div className="flex items-center space-x-1">
                                                        <span>ID</span>
                                                        {getSortIcon('id')}
                                                    </div>
                                                </th>
                                                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                    Level
                                                </th>
                                                <th
                                                    className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                                                    onClick={() => handleSort('campaignId')}
                                                >
                                                    <div className="flex items-center gap-1">
                                                        Campaign ID
                                                        {getSortIcon('campaignId')}
                                                    </div>
                                                </th>
                                                <th
                                                    className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                                                    onClick={() => handleSort('siteIds')}
                                                >
                                                    <div className="flex items-center gap-1">
                                                        Site ID
                                                        {getSortIcon('siteIds')}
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
                                            {paginatedData.map(renderRuleRow)}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                <div className="px-4 py-3 border-t border-gray-200 rounded-b-lg bg-white">
                                    <Pagination
                                        pageSizeOptions={[...CFD_PAGINATION.PAGE_SIZE_OPTIONS]}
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
                    </>
                )}

            </div>
        </TooltipProvider>
    );
};

export default CFDDataTable;
