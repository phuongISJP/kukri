import React, { useCallback, useEffect, useState } from 'react';
import { CFDRule, CFDRuleWithInheritance } from '@/types/cfd';
import CFDSearchResultsContainer from './CFDSearchResultsContainer';

interface ClickFloodDetectionDataTableProps {
    className?: string;
    initialData?: CFDRuleWithInheritance[];
    onDataChange?: (data: CFDRuleWithInheritance[]) => void;
    onAddRule?: () => void;
    onEditRule?: (rule: CFDRuleWithInheritance) => void;
    hasSearched?: boolean;
    searchLoading?: boolean;
}

const ClickFloodDetectionDataTable: React.FC<ClickFloodDetectionDataTableProps> = ({
    className,
    initialData = [],
    onDataChange,
    onAddRule,
    onEditRule,
    hasSearched = false,
    searchLoading = false
}) => {
    const [data, setData] = useState<CFDRuleWithInheritance[]>(initialData);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setData(initialData);
    }, [initialData]);

    useEffect(() => {
        onDataChange?.(data);
    }, [data, onDataChange]);

    const handleRuleUpdate = useCallback(async (ruleId: number, updates: Partial<CFDRule>) => {
        try {
            setLoading(true);
            setError(null);

            setData(prevData =>
                prevData.map(rule =>
                    rule.id === ruleId
                        ? { ...rule, ...updates, created_at: new Date().toISOString() }
                        : rule
                )
            );


        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update rule');
            console.error('Failed to update rule:', err);
        } finally {
            setLoading(false);
        }
    }, []);


    const handleBulkAction = useCallback(async (action: 'enable' | 'disable', ruleIds: number[]) => {
        try {
            setLoading(true);
            setError(null);

            const status = action === 'enable';
            setData(prevData =>
                prevData.map(rule =>
                    ruleIds.includes(rule.id)
                        ? { ...rule, status, created_at: new Date().toISOString() }
                        : rule
                )
            );


        } catch (err) {
            setError(err instanceof Error ? err.message : `Failed to ${action} rules`);
            console.error(`Failed to ${action} rules:`, err);
        } finally {
            setLoading(false);
        }
    }, []);

    const handleRefresh = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            await new Promise(resolve => setTimeout(resolve, 1000));

        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to refresh data');
            console.error('Failed to refresh data:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <div className={className}>
            <CFDSearchResultsContainer
                data={data}
                loading={loading || searchLoading}
                error={error || undefined}
                onRuleUpdate={handleRuleUpdate}
                onBulkAction={handleBulkAction}
                onRefresh={handleRefresh}
                onAddRule={onAddRule}
                onEditRule={onEditRule}
                hasSearched={hasSearched}
            />
        </div>
    );
};

export default ClickFloodDetectionDataTable;
