'use client';

import React from 'react';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Standardized page container component for istools pages
 * Uses consistent layout: flex column with 1.5rem gap
 */
export const PageContainer = React.forwardRef<HTMLDivElement, PageContainerProps>(
  ({ children, className, style }, ref) => {
    const containerStyle: React.CSSProperties = {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      ...style,
    };

    return (
      <div ref={ref} style={containerStyle} className={className}>
        {children}
      </div>
    );
  }
);

PageContainer.displayName = 'PageContainer';
