'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface GridProps {
  children: React.ReactNode;
  className?: string;
  fluid?: boolean;
}

const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ children, className, fluid = false }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'w-full',
          !fluid && 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
          className
        )}
      >
        {children}
      </div>
    );
  }
);
Grid.displayName = 'Grid';

interface RowProps {
  children: React.ReactNode;
  className?: string;
  gutter?: number | [number, number];
  align?: 'top' | 'middle' | 'bottom';
  justify?: 'start' | 'end' | 'center' | 'space-around' | 'space-between';
}

const Row = React.forwardRef<HTMLDivElement, RowProps>(
  ({ 
    children, 
    className, 
    gutter = 0, 
    align = 'top',
    justify = 'start'
  }, ref) => {
    const gutterValue = Array.isArray(gutter) ? gutter[0] : gutter;
    const gutterClass = gutterValue > 0 ? `gap-${gutterValue / 4}` : '';
    
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-wrap -mx-2',
          {
            'items-start': align === 'top',
            'items-center': align === 'middle',
            'items-end': align === 'bottom',
            'justify-start': justify === 'start',
            'justify-end': justify === 'end',
            'justify-center': justify === 'center',
            'justify-around': justify === 'space-around',
            'justify-between': justify === 'space-between',
          },
          gutterClass,
          className
        )}
        style={{
          marginLeft: gutterValue > 0 ? `-${gutterValue / 2}px` : '-0.5rem',
          marginRight: gutterValue > 0 ? `-${gutterValue / 2}px` : '-0.5rem',
        }}
      >
        {children}
      </div>
    );
  }
);
Row.displayName = 'Row';

interface ColProps {
  children: React.ReactNode;
  className?: string;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  xxl?: number;
  offset?: number;
  push?: number;
  pull?: number;
}

const Col = React.forwardRef<HTMLDivElement, ColProps>(
  ({
    children,
    className,
    xs,
    sm,
    md,
    lg,
    xl,
    xxl,
    offset
  }, ref) => {
    const widthClassMap: Record<number, string> = {
      1: 'w-1/12',    // ~4.17%
      2: 'w-1/6',     // ~16.67%
      3: 'w-1/4',     // 25%
      4: 'w-1/3',     // ~33.33%
      5: 'w-5/12',    // ~41.67%
      6: 'w-1/2',     // 50%
      7: 'w-7/12',    // ~58.33%
      8: 'w-2/3',     // ~66.67%
      9: 'w-3/4',     // 75%
      10: 'w-5/6',    // ~83.33%
      11: 'w-11/12',  // ~91.67%
      12: 'w-full',   // 100%
      13: 'w-full',   // 100% (fallback)
      14: 'w-full',   // 100% (fallback)
      15: 'w-full',   // 100% (fallback)
      16: 'w-full',   // 100% (fallback)
      17: 'w-full',   // 100% (fallback)
      18: 'w-full',   // 100% (fallback)
      19: 'w-full',   // 100% (fallback)
      20: 'w-full',   // 100% (fallback)
      21: 'w-full',   // 100% (fallback)
      22: 'w-full',   // 100% (fallback)
      23: 'w-full',   // 100% (fallback)
      24: 'w-full',   // 100%
    };

    const offsetClassMap: Record<number, string> = {
      1: 'ml-1/12',
      2: 'ml-1/6',
      3: 'ml-1/4',
      4: 'ml-1/3',
      5: 'ml-5/12',
      6: 'ml-1/2',
      7: 'ml-7/12',
      8: 'ml-2/3',
      9: 'ml-3/4',
      10: 'ml-5/6',
      11: 'ml-11/12',
      12: 'ml-full',
    };

    const getColClass = (size: number | undefined, breakpoint?: string) => {
      if (!size) return '';
      const prefix = breakpoint ? `${breakpoint}:` : '';

      const normalizedSize = Math.round((size / 24) * 12);
      const clampedSize = Math.max(1, Math.min(12, normalizedSize));

      const widthClass = widthClassMap[size] || widthClassMap[clampedSize] || 'w-full';
      return `${prefix}${widthClass}`;
    };

    return (
      <div
        ref={ref}
        className={cn(
          'px-2 flex-shrink-0', // Default padding
          getColClass(xs),
          getColClass(sm, 'sm'),
          getColClass(md, 'md'),
          getColClass(lg, 'lg'),
          getColClass(xl, 'xl'),
          getColClass(xxl, '2xl'),
          offset && (() => {
            const normalizedOffset = Math.round((offset / 24) * 12);
            const clampedOffset = Math.max(1, Math.min(12, normalizedOffset));
            return offsetClassMap[offset] || offsetClassMap[clampedOffset] || '';
          })(),
          className
        )}
      >
        {children}
      </div>
    );
  }
);
Col.displayName = 'Col';

interface StackProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'row' | 'column';
  spacing?: number | string;
  divider?: React.ReactNode;
  alignItems?: 'start' | 'center' | 'end' | 'stretch';
  justifyContent?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  wrap?: boolean;
}

const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ 
    children, 
    className,
    direction = 'column',
    spacing = 0,
    divider,
    alignItems = 'start',
    justifyContent = 'start',
    wrap = false
  }, ref) => {
    const spacingClass = typeof spacing === 'number' ? `gap-${spacing}` : `gap-${spacing}`;
    
    const childrenArray = React.Children.toArray(children);
    const childrenWithDividers = divider 
      ? childrenArray.reduce<React.ReactNode[]>((acc, child, index) => {
          acc.push(child);
          if (index < childrenArray.length - 1) {
            acc.push(
              <div key={`divider-${index}`} className="flex-shrink-0">
                {divider}
              </div>
            );
          }
          return acc;
        }, [])
      : childrenArray;
    
    return (
      <div
        ref={ref}
        className={cn(
          'flex',
          {
            'flex-row': direction === 'row',
            'flex-col': direction === 'column',
            'items-start': alignItems === 'start',
            'items-center': alignItems === 'center',
            'items-end': alignItems === 'end',
            'items-stretch': alignItems === 'stretch',
            'justify-start': justifyContent === 'start',
            'justify-center': justifyContent === 'center',
            'justify-end': justifyContent === 'end',
            'justify-between': justifyContent === 'between',
            'justify-around': justifyContent === 'around',
            'justify-evenly': justifyContent === 'evenly',
            'flex-wrap': wrap,
          },
          spacingClass,
          className
        )}
      >
        {childrenWithDividers}
      </div>
    );
  }
);
Stack.displayName = 'Stack';

interface DividerProps {
  className?: string;
  children?: React.ReactNode;
  vertical?: boolean;
  style?: React.CSSProperties;
}

const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  ({ className, children, vertical = false, style }, ref) => {
    if (children) {
      return (
        <div
          ref={ref}
          className={cn(
            'relative flex items-center',
            vertical ? 'flex-col py-4' : 'py-4',
            className
          )}
          style={style}
        >
          <div 
            className={cn(
              'absolute bg-gray-300',
              vertical ? 'w-px h-full left-1/2 transform -translate-x-1/2' : 'h-px w-full'
            )}
          />
          <div className={cn(
            'relative bg-white px-4 text-sm text-gray-600',
            vertical && 'py-2'
          )}>
            {children}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          'bg-gray-300',
          vertical ? 'w-px h-full' : 'h-px w-full',
          !vertical && 'my-4',
          vertical && 'mx-4',
          className
        )}
        style={style}
      />
    );
  }
);
Divider.displayName = 'Divider';

interface TextProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: string;
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  ({
    children, 
    className,
    style, 
    size = 'md',
    weight = 'normal',
    color,
    as: Component = 'span'
  }, ref) => {
    const combinedStyle = {
      ...style,
      ...(color && { color })
    };

    const componentProps = {
      className: cn(
        {
          'text-xs': size === 'xs',
          'text-sm': size === 'sm',
          'text-base': size === 'md',
          'text-lg': size === 'lg',
          'text-xl': size === 'xl',
          'text-2xl': size === '2xl',
          'font-normal': weight === 'normal',
          'font-medium': weight === 'medium',
          'font-semibold': weight === 'semibold',
          'font-bold': weight === 'bold',
        },
        className
      ),
      style: combinedStyle,
      ref: ref as React.Ref<HTMLElement>
    };

    return <Component {...(componentProps as Record<string, unknown>)}>{children}</Component>;
  }
);
Text.displayName = 'Text';

export { Grid, Row, Col, Stack, Divider, Text };
export type { GridProps, RowProps, ColProps, StackProps, DividerProps, TextProps };
