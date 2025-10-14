'use client';

import React from 'react';
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from '@/components/ui/tooltip';
import {ThresholdSource} from '@/types/cfd';
import {Badge} from '@/components/ui/badge';
import {getTestIdValue} from '@/utils/testId';

interface BaseThresholdProps {
    ruleId: string;
    hasConflict?: boolean;
}

interface SingleThresholdProps extends BaseThresholdProps {
    type: 'minute' | 'hour' | 'day';
    threshold: ThresholdSource;
}

interface MultipleThresholdsProps extends BaseThresholdProps {
    thresholds: {
        minute: ThresholdSource;
        hour: ThresholdSource;
        day: ThresholdSource;
    };
}

const formatValue = (value: number | null): string => {
    if (value === null) return '-';
    return value.toLocaleString();
};

const getSourceIndicator = (threshold: ThresholdSource): string => {
    if (threshold.inherited) {
        return `Inherited from ${threshold.source}`;
    }
    return `${threshold.source} Override`;
};

const getBadgeVariant = (hasConflict: boolean, inherited: boolean): 'destructive' | 'secondary' | 'default' => {
    if (hasConflict) return 'destructive';
    if (inherited) return 'secondary';
    return 'default';
};

const getTooltipContent = (label: string, threshold: ThresholdSource, hasConflict: boolean): string => {
    let content = `${label}: ${formatValue(threshold.value)}`;
    content += `\nSource: ${getSourceIndicator(threshold)}`;

    if (threshold.ruleId) {
        content += `\nRule ID: ${threshold.ruleId}`;
    }

    if (hasConflict) {
        content += '\n\n⚠️ This threshold conflicts with other thresholds';
    }

    return content;
};

export const ThresholdBadge: React.FC<SingleThresholdProps> = ({
                                                                   ruleId,
                                                                   type,
                                                                   threshold,
                                                                   hasConflict = false,
                                                               }) => {
    const label = type === 'minute' ? 'Min' : type === 'hour' ? 'Hour' : 'Day';

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Badge
                        variant={getBadgeVariant(hasConflict, threshold.inherited)}
                        className={`
              ${threshold.inherited ? 'italic' : 'font-medium'}
              ${hasConflict ? 'border-red-500' : ''}
              cursor-help
            `}
                        data-testid={getTestIdValue(`threshold-${type}-${ruleId}`)}
                    >
            <span className="font-mono text-xs">
              {label}: {formatValue(threshold.value)}
            </span>
                        {hasConflict && (
                            <span
                                className="ml-1"
                                data-testid={getTestIdValue(`conflict-indicator-${ruleId}`)}
                            >
                ⚠️
              </span>
                        )}
                    </Badge>
                </TooltipTrigger>
                <TooltipContent
                    className="max-w-xs whitespace-pre-line"
                    data-testid={getTestIdValue(hasConflict ? 'conflict-tooltip' : 'threshold-tooltip')}
                >
                    <div className="space-y-1">
                        <p className="font-semibold">{getTooltipContent(label, threshold, hasConflict)}</p>
                        <p className="text-xs text-muted-foreground"
                           data-testid={getTestIdValue(`source-indicator-${ruleId}`)}>
                            {getSourceIndicator(threshold)}
                        </p>
                    </div>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

export const ThresholdCell: React.FC<SingleThresholdProps> = ({
                                                                  ruleId,
                                                                  type,
                                                                  threshold,
                                                                  hasConflict = false,
                                                              }) => {
    const getCellClasses = () => {
        const baseClasses = 'px-3 py-2 text-sm';

        if (hasConflict) {
            return `${baseClasses} bg-red-50 border border-red-200 text-red-800`;
        }

        if (threshold.inherited) {
            return `${baseClasses} inherited-value text-gray-600 italic`;
        }

        return `${baseClasses} overridden-value text-gray-900 font-medium`;
    };

    const label = type.charAt(0).toUpperCase() + type.slice(1);

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        className={getCellClasses()}
                        data-testid={getTestIdValue(`threshold-${type}-${ruleId}`)}
                    >
                        <div className="flex flex-col">
              <span className="font-mono">
                {formatValue(threshold.value)}
              </span>
                            <span
                                className="text-xs text-gray-500 mt-1"
                                data-testid={getTestIdValue(`source-indicator-${ruleId}`)}
                            >
                {getSourceIndicator(threshold)}
              </span>
                        </div>
                        {hasConflict && (
                            <span
                                className="text-red-500 text-xs font-bold ml-1"
                                data-testid={getTestIdValue(`conflict-indicator-${ruleId}`)}
                            >
                ⚠️
              </span>
                        )}
                    </div>
                </TooltipTrigger>
                <TooltipContent
                    className="max-w-xs whitespace-pre-line"
                    data-testid={getTestIdValue(hasConflict ? 'conflict-tooltip' : 'threshold-tooltip')}
                >
                    {getTooltipContent(label, threshold, hasConflict)}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

export const ThresholdsCell: React.FC<MultipleThresholdsProps> = ({
                                                                      ruleId,
                                                                      thresholds,
                                                                      hasConflict = false,
                                                                  }) => {
    return (
        <div className="flex flex-wrap gap-2" data-testid={getTestIdValue(`thresholds-cell-${ruleId}`)}>
            <ThresholdBadge
                ruleId={ruleId}
                type="minute"
                threshold={thresholds.minute}
                hasConflict={hasConflict}
            />
            <ThresholdBadge
                ruleId={ruleId}
                type="hour"
                threshold={thresholds.hour}
                hasConflict={hasConflict}
            />
            <ThresholdBadge
                ruleId={ruleId}
                type="day"
                threshold={thresholds.day}
                hasConflict={hasConflict}
            />
        </div>
    );
};
