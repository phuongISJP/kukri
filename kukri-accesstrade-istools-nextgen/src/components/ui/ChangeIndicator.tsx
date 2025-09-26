import React from 'react';
import { cn } from '@/lib/utils';
import type { ChangeType } from '@/types/publisher';

interface ChangeIndicatorProps {
  changeType: ChangeType;
  currentRank?: number | null;
  previousRank?: number | null;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const changeConfig = {
  PROMOTED: {
    label: 'Promotion',
    icon: '↗',
    className: 'bg-green-100 text-green-800 border-green-200',
    iconClassName: 'text-green-600'
  },
  DEMOTED: {
    label: 'Demotion',
    icon: '↘',
    className: 'bg-red-100 text-red-800 border-red-200',
    iconClassName: 'text-red-600'
  },
  NEW: {
    label: 'Initial Rank',
    icon: '✦',
    className: 'bg-blue-100 text-blue-800 border-blue-200',
    iconClassName: 'text-blue-600'
  },
  NO_CHANGE: {
    label: 'No Change',
    icon: '→',
    className: 'bg-gray-100 text-gray-800 border-gray-200',
    iconClassName: 'text-gray-600'
  }
} as const;

const sizeConfig = {
  sm: {
    className: 'px-1.5 py-0.5 text-xs',
    iconClassName: 'text-xs'
  },
  md: {
    className: 'px-2 py-1 text-sm',
    iconClassName: 'text-sm'
  },
  lg: {
    className: 'px-2.5 py-1.5 text-base',
    iconClassName: 'text-base'
  }
} as const;

export const ChangeIndicator: React.FC<ChangeIndicatorProps> = ({
  changeType,
  currentRank,
  previousRank,
  size = 'md',
  showText = true,
  className
}) => {
  const changeInfo = changeConfig[changeType];
  const sizeInfo = sizeConfig[size];

  const changeTextMapping: Record<ChangeType, string> = {
    NEW: 'Initial Rank',
    DEMOTED: 'Demotion',
    NO_CHANGE: 'No Change', 
    PROMOTED: 'Promotion',
  };

  const getRankChangeText = () => {
    if (!showText) return null;
    
    return changeTextMapping[changeType] || changeInfo.label;
  };

  const displayText = getRankChangeText();

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded border font-medium',
        changeInfo.className,
        sizeInfo.className,
        className
      )}
      title={`${changeInfo.label}${currentRank && previousRank ? `: ${previousRank} → ${currentRank}` : ''}`}
    >
      <span
        className={cn(
          'font-semibold',
          changeInfo.iconClassName,
          sizeInfo.iconClassName
        )}
      >
        {changeInfo.icon}
      </span>
      {showText && displayText && (
        <span className="whitespace-nowrap">{displayText}</span>
      )}
    </span>
  );
};

interface RankComparisonProps {
  currentRank: number | null;
  previousRank: number | null;
  changeType?: ChangeType;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const RankComparison: React.FC<RankComparisonProps> = ({
  currentRank,
  previousRank,
  changeType,
  size = 'md',
  className
}) => {
  const finalChangeType = changeType || 'NO_CHANGE';

  return (
    <ChangeIndicator
      changeType={finalChangeType}
      currentRank={currentRank}
      previousRank={previousRank}
      size={size}
      showText={true}
      className={className}
    />
  );
};

export default ChangeIndicator;
