'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  className?: string;
  trigger?: 'hover' | 'click' | 'focus';
  placement?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
  disabled?: boolean;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  ({
    children,
    content,
    className,
    trigger = 'hover',
    placement = 'top',
    delay = 200,
    disabled = false,
  }, ref) => {
    const [isVisible, setIsVisible] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const triggerRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const showTooltip = () => {
      if (disabled) return;
      
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        setIsVisible(true);
        updatePosition();
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsVisible(false);
    };

    const updatePosition = useCallback(() => {
      if (!triggerRef.current) return;

      const rect = triggerRef.current.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

      let top = 0;
      let left = 0;

      switch (placement) {
        case 'top':
          top = rect.top + scrollTop - 8;
          left = rect.left + scrollLeft + rect.width / 2;
          break;
        case 'bottom':
          top = rect.bottom + scrollTop + 8;
          left = rect.left + scrollLeft + rect.width / 2;
          break;
        case 'left':
          top = rect.top + scrollTop + rect.height / 2;
          left = rect.left + scrollLeft - 8;
          break;
        case 'right':
          top = rect.top + scrollTop + rect.height / 2;
          left = rect.right + scrollLeft + 8;
          break;
      }

      setPosition({ top, left });
    }, [placement]);

    const handleTriggerEvents = () => {
      if (trigger === 'hover') {
        return {
          onMouseEnter: showTooltip,
          onMouseLeave: hideTooltip,
        };
      } else if (trigger === 'click') {
        return {
          onClick: () => isVisible ? hideTooltip() : showTooltip(),
        };
      } else if (trigger === 'focus') {
        return {
          onFocus: showTooltip,
          onBlur: hideTooltip,
        };
      }
      return {};
    };

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (trigger === 'click' && isVisible && triggerRef.current && !triggerRef.current.contains(event.target as Node)) {
          hideTooltip();
        }
      };

      if (trigger === 'click') {
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
      }
    }, [isVisible, trigger]);

    useEffect(() => {
      const handleScroll = () => {
        if (isVisible) {
          updatePosition();
        }
      };

      if (isVisible) {
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleScroll);
        return () => {
          window.removeEventListener('scroll', handleScroll);
          window.removeEventListener('resize', handleScroll);
        };
      }
    }, [isVisible, placement, updatePosition]);

    useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);

    const getArrowClass = () => {
      switch (placement) {
        case 'top':
          return 'border-t-gray-800 border-l-transparent border-r-transparent border-b-transparent transform -translate-x-1/2 translate-y-full';
        case 'bottom':
          return 'border-b-gray-800 border-l-transparent border-r-transparent border-t-transparent transform -translate-x-1/2 -translate-y-full';
        case 'left':
          return 'border-l-gray-800 border-t-transparent border-b-transparent border-r-transparent transform translate-x-full -translate-y-1/2';
        case 'right':
          return 'border-r-gray-800 border-t-transparent border-b-transparent border-l-transparent transform -translate-x-full -translate-y-1/2';
      }
    };

    const getTooltipClass = () => {
      switch (placement) {
        case 'top':
          return 'transform -translate-x-1/2 -translate-y-full mb-1';
        case 'bottom':
          return 'transform -translate-x-1/2 mt-1';
        case 'left':
          return 'transform -translate-x-full -translate-y-1/2 mr-1';
        case 'right':
          return 'transform -translate-y-1/2 ml-1';
      }
    };

    const tooltipContent = isVisible && !disabled ? (
      <div
        className={cn(
          'absolute z-50 px-3 py-2 text-sm text-white bg-gray-800 rounded-md shadow-lg pointer-events-none',
          'max-w-xs break-words',
          getTooltipClass(),
        )}
        style={{
          top: position.top,
          left: position.left,
        }}
      >
        {content}
        <div
          className={cn(
            'absolute w-0 h-0 border-4',
            getArrowClass()
          )}
          style={{
            [placement === 'top' ? 'bottom' : placement === 'bottom' ? 'top' : placement === 'left' ? 'right' : 'left']: '-4px',
            [placement === 'top' || placement === 'bottom' ? 'left' : 'top']: '50%',
          }}
        />
      </div>
    ) : null;

    return (
      <>
        <div
          ref={ref || triggerRef}
          className={cn('inline-block', className)}
          {...handleTriggerEvents()}
        >
          {children}
        </div>
        {tooltipContent && createPortal(tooltipContent, document.body)}
      </>
    );
  }
);

Tooltip.displayName = 'Tooltip';

interface WhisperProps {
  speaker: React.ReactElement;
  children: React.ReactNode;
  trigger?: 'hover' | 'click' | 'focus';
  placement?: 'top' | 'bottom' | 'left' | 'right';
}

const Whisper = React.forwardRef<HTMLDivElement, WhisperProps>(
  ({ speaker, children, trigger = 'hover', placement = 'top' }, ref) => {
    const content = (speaker.props as { children?: React.ReactNode })?.children;

    return (
      <Tooltip
        ref={ref}
        content={content}
        trigger={trigger}
        placement={placement}
      >
        {children}
      </Tooltip>
    );
  }
);

Whisper.displayName = 'Whisper';

export { Tooltip, Whisper };
export type { TooltipProps, WhisperProps };
