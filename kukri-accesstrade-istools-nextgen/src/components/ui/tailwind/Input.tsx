'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'error'> {
  inputSize?: 'sm' | 'md' | 'lg';
  error?: string | boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', inputSize = 'md', error, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex w-full rounded-md border border-gray-300 bg-background px-3 py-2 text-sm ring-offset-background',
          'file:border-0 file:bg-transparent file:text-sm file:font-medium',
          'placeholder:text-gray-500',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-red-500 focus-visible:ring-red-500',
          {
            'h-8 px-2 text-xs': inputSize === 'sm',
            'h-10 px-3': inputSize === 'md',
            'h-12 px-4 text-base': inputSize === 'lg',
          },

          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

interface InputGroupProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const InputGroup = React.forwardRef<HTMLDivElement, InputGroupProps>(
  ({ className, children, size = 'md' }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex rounded-md border border-gray-300 bg-background',
          'focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2',
          'focus-within:border-primary',
          {
            'h-8': size === 'sm',
            'h-10': size === 'md',
            'h-12': size === 'lg',
          },
          className
        )}
      >
        {children}
      </div>
    );
  }
);
InputGroup.displayName = 'InputGroup';

interface InputGroupAddonProps {
  children: React.ReactNode;
  className?: string;
}

const InputGroupAddon = React.forwardRef<HTMLDivElement, InputGroupAddonProps>(
  ({ className, children }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center px-3 text-sm text-gray-500 bg-gray-50 border-0',
          className
        )}
      >
        {children}
      </div>
    );
  }
);
InputGroupAddon.displayName = 'InputGroupAddon';

interface InputGroupButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const InputGroupButton = React.forwardRef<HTMLButtonElement, InputGroupButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center px-3 text-sm text-gray-500 bg-gray-50 border-0',
          'hover:bg-gray-100 focus:outline-none focus:bg-gray-100',
          'transition-colors',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
InputGroupButton.displayName = 'InputGroupButton';

const InputGroupInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex-1 bg-transparent px-3 py-2 text-sm border-0 outline-none',
          'placeholder:text-gray-500',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
InputGroupInput.displayName = 'InputGroupInput';

const InputForGroup = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex-1 bg-transparent px-3 py-2 text-sm border-0 outline-none',
          'placeholder:text-gray-500',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
InputForGroup.displayName = 'InputForGroup';

const InputGroupComponent = InputGroup as typeof InputGroup & {
  Addon: typeof InputGroupAddon;
  Button: typeof InputGroupButton;
};

InputGroupComponent.Addon = InputGroupAddon;
InputGroupComponent.Button = InputGroupButton;

export {
  Input,
  InputGroupComponent as InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputForGroup
};
export type { InputProps, InputGroupProps };
