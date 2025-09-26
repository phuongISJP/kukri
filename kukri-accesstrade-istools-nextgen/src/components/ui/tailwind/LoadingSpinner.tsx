'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  className?: string;
  center?: boolean;
  inline?: boolean;
}

const LoadingSpinner = React.forwardRef<HTMLDivElement, LoadingSpinnerProps>(
  ({
    size = 'md',
    message = 'Loading...',
    className,
    center = true,
    inline = false
  }, ref) => {
    const getSizeClasses = () => {
      switch (size) {
        case 'sm':
          return 'h-4 w-4';
        case 'lg':
          return 'h-8 w-8';
        case 'md':
        default:
          return 'h-6 w-6';
      }
    };

    const getTextSizeClass = () => {
      switch (size) {
        case 'sm':
          return 'text-sm';
        case 'lg':
          return 'text-lg';
        case 'md':
        default:
          return 'text-base';
      }
    };

    if (inline) {
      return (
        <span
          ref={ref}
          className={cn('inline-flex items-center gap-2', className)}
        >
          <Loader2 className={cn('animate-spin text-primary', getSizeClasses())} />
          {message && (
            <span className={cn('text-gray-600', getTextSizeClass())}>
              {message}
            </span>
          )}
        </span>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center gap-3',
          center && 'justify-center',
          center && 'flex-col text-center',
          !center && 'flex-row',
          className
        )}
        role="status"
        aria-live="polite"
      >
        <Loader2 className={cn('animate-spin text-primary', getSizeClasses())} />
        {message && (
          <span className={cn('text-gray-600', getTextSizeClass())}>
            {message}
          </span>
        )}
      </div>
    );
  }
);

LoadingSpinner.displayName = 'LoadingSpinner';

export { LoadingSpinner };
export type { LoadingSpinnerProps };
