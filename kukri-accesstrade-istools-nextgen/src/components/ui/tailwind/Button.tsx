'use client';

import React from 'react';
import {cn} from '@/lib/utils';
import {Loader2} from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  appearance?: 'default' | 'primary' | 'secondary' | 'link' | 'ghost' | 'subtle';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  loading?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  block?: boolean;
  fullWidth?: boolean;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    appearance = 'default',
    size = 'md',
    loading = false,
    startIcon,
    endIcon,
    block = false,
    fullWidth = false,
    variant,
    disabled,
    children,
    ...props
  }, ref) => {
    const finalVariant = variant || (() => {
      switch (appearance) {
        case 'primary':
          return 'default';
        case 'secondary':
        case 'subtle':
          return 'secondary';
        case 'ghost':
          return 'ghost';
        case 'link':
          return 'link';
        default:
          return 'outline';
      }
    })();

    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:pointer-events-none disabled:opacity-50',
          
          {
            'bg-primary text-primary-foreground hover:bg-primary/90': finalVariant === 'default',
            'bg-destructive text-destructive-foreground hover:bg-destructive/90': finalVariant === 'destructive',
            'border border-input bg-background hover:bg-accent hover:text-accent-foreground': finalVariant === 'outline',
            'bg-secondary text-secondary-foreground hover:bg-secondary/80': finalVariant === 'secondary',
            'hover:bg-accent hover:text-accent-foreground': finalVariant === 'ghost',
            'text-primary underline-offset-4 hover:underline': finalVariant === 'link',
          },
          
          {
            'h-7 px-2 text-xs': size === 'xs',
            'h-8 px-3 text-xs': size === 'sm',
            'h-10 px-4': size === 'md',
            'h-11 px-8': size === 'lg',
          },
          
          {
            'w-full': block || fullWidth,
          },
          
          className
        )}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {children}
          </>
        ) : (
          <>
            {startIcon && <span className="mr-2">{startIcon}</span>}
            {children}
            {endIcon && <span className="ml-2">{endIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };
