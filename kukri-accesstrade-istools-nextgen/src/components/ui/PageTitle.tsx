'use client';

import React from 'react';
import { Text } from '@/components/ui/tailwind';

interface PageTitleProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Standardized page title component for istools pages
 * Uses consistent typography: 1.5rem, font-weight 700, color #212529
 */
export const PageTitle = React.forwardRef<HTMLElement, PageTitleProps>(
  ({ children, className, style }, ref) => {
    const titleStyle: React.CSSProperties = {
      fontSize: '1.5rem',
      fontWeight: 700,
      color: '#212529',
      marginBottom: 0,
      ...style,
    };

    return (
      <Text as="h1" style={titleStyle} className={className} ref={ref}>
        {children}
      </Text>
    );
  }
);

PageTitle.displayName = 'PageTitle';
