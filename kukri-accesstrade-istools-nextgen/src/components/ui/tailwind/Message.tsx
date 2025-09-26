'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  CheckCircle, 
  AlertCircle, 
  AlertTriangle, 
  Info, 
  X 
} from 'lucide-react';

interface MessageProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  showIcon?: boolean;
  closable?: boolean;
  bordered?: boolean;
  children: React.ReactNode;
  className?: string;
  onClose?: () => void;
}

const Message = React.forwardRef<HTMLDivElement, MessageProps>(
  ({
    type = 'info',
    showIcon = false,
    closable = false,
    bordered = false,
    children,
    className,
    onClose,
  }, ref) => {
    const getIcon = () => {
      switch (type) {
        case 'success':
          return <CheckCircle className="h-5 w-5" />;
        case 'warning':
          return <AlertTriangle className="h-5 w-5" />;
        case 'error':
          return <AlertCircle className="h-5 w-5" />;
        case 'info':
        default:
          return <Info className="h-5 w-5" />;
      }
    };

    const getStyles = () => {
      const baseStyles = 'p-4 rounded-lg flex items-start gap-3';
      const borderStyles = bordered ? 'border' : '';
      
      switch (type) {
        case 'success':
          return cn(
            baseStyles,
            'bg-green-50 text-green-800',
            bordered && 'border-green-200',
            borderStyles
          );
        case 'warning':
          return cn(
            baseStyles,
            'bg-yellow-50 text-yellow-800',
            bordered && 'border-yellow-200',
            borderStyles
          );
        case 'error':
          return cn(
            baseStyles,
            'bg-red-50 text-red-800',
            bordered && 'border-red-200',
            borderStyles
          );
        case 'info':
        default:
          return cn(
            baseStyles,
            'bg-blue-50 text-blue-800',
            bordered && 'border-blue-200',
            borderStyles
          );
      }
    };

    const getIconColor = () => {
      switch (type) {
        case 'success':
          return 'text-green-500';
        case 'warning':
          return 'text-yellow-500';
        case 'error':
          return 'text-red-500';
        case 'info':
        default:
          return 'text-blue-500';
      }
    };

    return (
      <div
        ref={ref}
        className={cn(getStyles(), className)}
        role="alert"
      >
        {showIcon && (
          <div className={cn('flex-shrink-0', getIconColor())}>
            {getIcon()}
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          {children}
        </div>

        {closable && (
          <button
            type="button"
            className={cn(
              'flex-shrink-0 p-0.5 rounded-md hover:bg-black/5 transition-colors',
              getIconColor()
            )}
            onClick={onClose}
            aria-label="Dismiss"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    );
  }
);

Message.displayName = 'Message';

export { Message };
export type { MessageProps };
