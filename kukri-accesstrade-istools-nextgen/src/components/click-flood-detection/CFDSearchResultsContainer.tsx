import React from 'react';
import { cn } from '@/lib/utils';
import { CFDConfiguration, CFDConfigurationWithInheritance } from '@/types/cfd';
import CFDDataTable from './CFDDataTable';
import { CFDViewMode } from '@/constants/cfd';

interface CFDSearchResultsContainerProps {
    data: CFDConfigurationWithInheritance[];
    loading?: boolean;
    error?: string;
    hasSearched?: boolean;
    isInitialLoad?: boolean;

    onBulkAction?: (action: 'enable' | 'disable', ruleIds: number[]) => Promise<void>;
    onRefresh?: () => void;
    onRetry?: () => void;
    onAddConfiguration?: () => void;
    onEditConfiguration?: (configuration: CFDConfigurationWithInheritance) => void;
    onConfigurationUpdate?: (configurationId: number, updates: Partial<CFDConfiguration>) => Promise<void>;
    onViewModeChange?: (mode: CFDViewMode) => void;
    isBulkActionInProgress?: boolean;
    hasWritePermission?: boolean;
    className?: string;
}

const CFDSearchResultsContainer: React.FC<CFDSearchResultsContainerProps> = ({
    data,
    loading = false,
    error,
    hasSearched = false,
    isInitialLoad = false,

    onBulkAction,
    onRetry,
    onAddConfiguration,
    onEditConfiguration,
    onConfigurationUpdate,
    onViewModeChange,
    isBulkActionInProgress = false,
    hasWritePermission = false,
    className
}) => {

    return (
        <div className={cn('space-y-4', className)}>
            <CFDDataTable
                data={data}
                loading={loading}
                error={error}
                onRetry={onRetry}
                onBulkAction={onBulkAction}
                onAddConfiguration={onAddConfiguration}
                onEditConfiguration={onEditConfiguration}
                onConfigurationUpdate={onConfigurationUpdate}
                onViewModeChange={onViewModeChange}
                hasSearched={hasSearched}
                isInitialLoad={isInitialLoad}
                isBulkActionInProgress={isBulkActionInProgress}
                hasWritePermission={hasWritePermission}
            />
        </div>
    );
};

export default CFDSearchResultsContainer;
