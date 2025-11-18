import React, { useCallback } from 'react';
import { CFDConfiguration, CFDConfigurationWithInheritance } from '@/types/cfd';
import CFDSearchResultsContainer from './CFDSearchResultsContainer';
import { CFDViewMode } from '@/constants/cfd';

interface ClickFloodDetectionDataTableProps {
    className?: string;
    data?: CFDConfigurationWithInheritance[];
    onConfigurationUpdate?: (configurationId: number, updates: Partial<CFDConfiguration>) => Promise<void>;
    onAddConfiguration?: () => void;
    onEditConfiguration?: (configuration: CFDConfigurationWithInheritance) => void;
    onBulkAction?: (action: 'enable' | 'disable', ruleIds: number[]) => Promise<void>;
    onViewModeChange?: (mode: CFDViewMode) => void;
    hasSearched?: boolean;
    loading?: boolean;
    isInitialLoad?: boolean;
    error?: string;
    onRetry?: () => void;
    isBulkActionInProgress?: boolean;
    hasWritePermission?: boolean;
}

const ClickFloodDetectionDataTable: React.FC<ClickFloodDetectionDataTableProps> = ({
    className,
    data = [],
    onAddConfiguration,
    onEditConfiguration,
    onConfigurationUpdate,
    onBulkAction,
    onViewModeChange,
    hasSearched = false,
    loading = false,
    isInitialLoad = false,
    error,
    onRetry,
    isBulkActionInProgress = false,
    hasWritePermission = false
}) => {
    // Pass through configuration update handler
    const handleConfigurationUpdate = useCallback(async (configurationId: number, updates: Partial<CFDConfiguration>) => {
        if (onConfigurationUpdate) {
            await onConfigurationUpdate(configurationId, updates);
        }
    }, [onConfigurationUpdate]);

    // Pass through bulk action handler
    const handleBulkAction = useCallback(async (action: 'enable' | 'disable', configurationIds: number[]) => {
        if (onBulkAction) {
            await onBulkAction(action, configurationIds);
        }
    }, [onBulkAction]);

    const handleRefresh = useCallback(async () => {
    }, []);

    return (
        <div className={className}>
            <CFDSearchResultsContainer
                data={data}
                loading={loading}
                error={error}
                onBulkAction={handleBulkAction}
                onRefresh={handleRefresh}
                onRetry={onRetry}
                onAddConfiguration={onAddConfiguration}
                onEditConfiguration={onEditConfiguration}
                onConfigurationUpdate={handleConfigurationUpdate}
                onViewModeChange={onViewModeChange}
                hasSearched={hasSearched}
                isInitialLoad={isInitialLoad}
                isBulkActionInProgress={isBulkActionInProgress}
                hasWritePermission={hasWritePermission}
            />
        </div>
    );
};

export default ClickFloodDetectionDataTable;
