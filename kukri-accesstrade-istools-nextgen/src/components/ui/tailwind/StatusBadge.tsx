import React from 'react';
import { cn } from '@/lib/utils';
import type { PublisherStatus } from '@/types/publisher';

interface StatusBadgeProps {
  status: PublisherStatus;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const statusConfig = {
  ACTIVATED: {
    label: 'Activated',
    className: 'bg-green-100 text-green-800 border-green-200',
    dotClassName: 'bg-green-500'
  },
  NOT_ACTIVATED: {
    label: 'Not Activated',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    dotClassName: 'bg-yellow-500'
  },
  DENIED: {
    label: 'Denied',
    className: 'bg-red-100 text-red-800 border-red-200',
    dotClassName: 'bg-red-500'
  }
} as const;

const sizeConfig = {
  sm: {
    className: 'px-2 py-1 text-xs',
    dotClassName: 'w-1.5 h-1.5'
  },
  md: {
    className: 'px-2.5 py-1.5 text-sm',
    dotClassName: 'w-2 h-2'
  },
  lg: {
    className: 'px-3 py-2 text-base',
    dotClassName: 'w-2.5 h-2.5'
  }
} as const;

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  className
}) => {
  const statusInfo = statusConfig[status] || statusConfig.NOT_ACTIVATED;
  const sizeInfo = sizeConfig[size];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium',
        statusInfo.className,
        sizeInfo.className,
        className
      )}
    >
      <span
        className={cn(
          'rounded-full',
          statusInfo.dotClassName,
          sizeInfo.dotClassName
        )}
      />
      {statusInfo.label}
    </span>
  );
};

export default StatusBadge;
