'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
}

const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, onSubmit, children, ...props }, ref) => {
    return (
      <form
        ref={ref}
        className={cn('space-y-6', className)}
        onSubmit={onSubmit}
        {...props}
      >
        {children}
      </form>
    );
  }
);
Form.displayName = 'Form';

interface FormGroupProps {
  children: React.ReactNode;
  className?: string;
}

const FormGroup = React.forwardRef<HTMLDivElement, FormGroupProps>(
  ({ className, children }, ref) => {
    return (
      <div ref={ref} className={cn('space-y-2', className)}>
        {children}
      </div>
    );
  }
);
FormGroup.displayName = 'FormGroup';

interface FormControlLabelProps {
  children: React.ReactNode;
  className?: string;
  required?: boolean;
  htmlFor?: string;
}

const FormControlLabel = React.forwardRef<HTMLLabelElement, FormControlLabelProps>(
  ({ className, children, required = false, htmlFor }, ref) => {
    return (
      <label
        ref={ref}
        htmlFor={htmlFor}
        className={cn(
          'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
          'text-gray-700',
          className
        )}
      >
        {children}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    );
  }
);
FormControlLabel.displayName = 'FormControlLabel';

interface FormControlProps {
  name?: string;
  value?: string | number | readonly string[] | undefined;
  onChange?: (value: string | number | readonly string[] | undefined) => void;
  placeholder?: string;
  required?: boolean;
  error?: boolean | string;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: unknown;
}

const FormControl = React.forwardRef<HTMLDivElement, FormControlProps>(
  ({
    name, 
    value, 
    onChange, 
    placeholder, 
    required, 
    error, 
    disabled, 
    className,
    style,
    ...props
  }, ref) => {
    const classNameString = typeof className === 'string' ? className : undefined;
    const styleObject = (typeof style === 'object' && style !== null && !Array.isArray(style)) ? style as React.CSSProperties : undefined;
    const nameString = typeof name === 'string' ? name : undefined;
    const placeholderString = typeof placeholder === 'string' ? placeholder : undefined;
    const valueString = (typeof value === 'string' || typeof value === 'number') ? value : undefined;
    const handleChange = typeof onChange === 'function' ? onChange : undefined;
    const isRequired = typeof required === 'boolean' ? required : undefined;
    const isDisabled = typeof disabled === 'boolean' ? disabled : undefined;
    const hasError = typeof error === 'boolean' ? error : (typeof error === 'string' && error.length > 0);

    return (
      <div ref={ref} className={classNameString} style={styleObject}>
        <input
          name={nameString}
          value={valueString}
          onChange={(e) => handleChange?.(e.target.value)}
          placeholder={placeholderString}
          required={isRequired}
          disabled={isDisabled}
          className={cn(
            'input',
            hasError && 'border-red-500 focus-visible:ring-red-500',
            classNameString
          )}
          {...props}
        />
      </div>
    );
  }
);
FormControl.displayName = 'FormControl';

interface FormErrorTextProps {
  children: React.ReactNode;
  className?: string;
}

const FormErrorText = React.forwardRef<HTMLParagraphElement, FormErrorTextProps>(
  ({ className, children }, ref) => {
    return (
      <p
        ref={ref}
        className={cn('text-xs text-red-500 mt-1', className)}
      >
        {children}
      </p>
    );
  }
);
FormErrorText.displayName = 'FormErrorText';
interface FormHelperTextProps {
  children: React.ReactNode;
  className?: string;
}

const FormHelperText = React.forwardRef<HTMLParagraphElement, FormHelperTextProps>(
  ({ className, children }, ref) => {
    return (
      <p
        ref={ref}
        className={cn('text-xs text-gray-500 mt-1', className)}
      >
        {children}
      </p>
    );
  }
);
FormHelperText.displayName = 'FormHelperText';

const FormComponent = Form as typeof Form & {
  Group: typeof FormGroup;
  Control: typeof FormControl;
  ControlLabel: typeof FormControlLabel;
  ErrorText: typeof FormErrorText;
  HelpText: typeof FormHelperText;
};

FormComponent.Group = FormGroup;
FormComponent.Control = FormControl;
FormComponent.ControlLabel = FormControlLabel;
FormComponent.ErrorText = FormErrorText;
FormComponent.HelpText = FormHelperText;

export { FormComponent as Form, FormGroup, FormControl, FormControlLabel, FormErrorText, FormHelperText };
export type { FormProps, FormGroupProps, FormControlLabelProps, FormControlProps };
