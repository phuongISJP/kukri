'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface PanelProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  bordered?: boolean;
  shaded?: boolean;
  bodyFill?: boolean;
  style?: React.CSSProperties;
}

const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  ({
    children,
    className,
    header,
    bordered = false,
    shaded = false,
    bodyFill = false,
    style,
  }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white rounded-lg overflow-hidden',
          {
            'border border-gray-200': bordered,
            'shadow-lg': shaded,
            'shadow-sm border border-gray-200': !shaded && !bordered,
          },
          className
        )}
        style={style}
      >
        {header && (
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
            {typeof header === 'string' ? (
              <h3 className="text-lg font-semibold text-gray-900">{header}</h3>
            ) : (
              header
            )}
          </div>
        )}
        <div
          className={cn(
            bodyFill ? 'p-0' : 'p-6',
            header && !bodyFill && 'pt-4'
          )}
        >
          {children}
        </div>
      </div>
    );
  }
);

Panel.displayName = 'Panel';

export { Panel };
export type { PanelProps };
