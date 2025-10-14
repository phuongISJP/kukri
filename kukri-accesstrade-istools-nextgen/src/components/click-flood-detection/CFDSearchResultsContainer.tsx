import React from 'react';
import {cn} from '@/lib/utils';
import {CFDRule, CFDRuleWithInheritance} from '@/types/cfd';
import CFDDataTable from './CFDDataTable';

interface CFDSearchResultsContainerProps {
    data: CFDRuleWithInheritance[];
    loading?: boolean;
    error?: string;
    hasSearched?: boolean;
    onRuleUpdate?: (ruleId: number, updates: Partial<CFDRule>) => void;
    onBulkAction?: (action: 'enable' | 'disable', ruleIds: number[]) => void;
    onRefresh?: () => void;
    onAddRule?: () => void;
    onEditRule?: (rule: CFDRuleWithInheritance) => void;
    className?: string;
}

const CFDSearchResultsContainer: React.FC<CFDSearchResultsContainerProps> = ({
                                                                                 data,
                                                                                 loading = false,
                                                                                 error,
                                                                                 hasSearched = false,
                                                                                 onRuleUpdate,
                                                                                 onBulkAction,
                                                                                 onAddRule,
                                                                                 onEditRule,
                                                                                 className
                                                                             }) => {

    return (
        <div className={cn('space-y-4', className)}>
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center">
                        <svg className="w-5 h-5 text-red-400 mr-2" fill="none" viewBox="0 0 24 24"
                             stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16c-.77.833.192 2.5 1.732 2.5z"/>
                        </svg>
                        <div>
                            <h3 className="text-sm font-medium text-red-800">Error Loading Rules</h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            <CFDDataTable
                data={data}
                loading={loading}
                onRuleUpdate={onRuleUpdate}
                onBulkAction={onBulkAction}
                onAddRule={onAddRule}
                onEditRule={onEditRule}
                hasSearched={hasSearched}
            />
        </div>
    );
};

export default CFDSearchResultsContainer;
