'use client';

import React from 'react';
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from '@/components/ui/tooltip';
import {AlertTriangle, Info} from 'lucide-react';
import {getTestIdValue} from '@/utils/testId';

interface InheritanceIndicatorProps {
    ruleId: string;
    inheritanceChain: string[];
    hasConflicts?: boolean;
    isOrphaned?: boolean;
    warnings?: string[];
}

export const InheritanceIndicator: React.FC<InheritanceIndicatorProps> = ({
                                                                              ruleId,
                                                                              inheritanceChain,
                                                                              hasConflicts = false,
                                                                              isOrphaned = false,
                                                                              warnings = [],
                                                                          }) => {
    const chainText = inheritanceChain.join(' → ');

    const getIndicatorIcon = () => {
        if (isOrphaned || hasConflicts) {
            return <AlertTriangle className="h-4 w-4 text-amber-500"/>;
        }
        return <Info className="h-4 w-4 text-blue-500"/>;
    };

    const getTooltipContent = () => {
        let content = `Inheritance chain: ${chainText}`;

        if (warnings.length > 0) {
            content += '\n\nWarnings:\n' + warnings.map(w => `• ${w}`).join('\n');
        }

        if (isOrphaned) {
            content += '\n\n⚠️ Missing parent rule';
        }

        if (hasConflicts) {
            content += '\n\n⚠️ Threshold conflicts detected';
        }

        return content;
    };

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        className="flex items-center space-x-1 cursor-help"
                        data-testid={getTestIdValue(`inheritance-chain-${ruleId}`)}
                    >
                        {getIndicatorIcon()}
                        <span className="text-xs text-gray-600 font-mono">
              {chainText}
            </span>
                        {(isOrphaned || hasConflicts) && (
                            <span
                                className="text-xs text-amber-600 font-semibold"
                                data-testid={getTestIdValue(`warning-indicator-${ruleId}`)}
                            >
                !
              </span>
                        )}
                    </div>
                </TooltipTrigger>
                <TooltipContent
                    className="max-w-xs whitespace-pre-line"
                    data-testid={getTestIdValue(isOrphaned ? 'warning-tooltip' : hasConflicts ? 'conflict-tooltip' : 'inheritance-tooltip')}
                >
                    {getTooltipContent()}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};
