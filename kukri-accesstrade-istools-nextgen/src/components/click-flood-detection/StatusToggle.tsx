'use client';

import React, { useCallback, useRef, useEffect, useState } from 'react';
import { Switch } from '@/components/ui/switch';
import {getTestId} from '@/utils/testId';
import { cn } from '@/lib/utils';

interface StatusToggleProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  loading?: boolean;
  'data-testid'?: string;
}

const StatusToggleComponent: React.FC<StatusToggleProps> = ({
  id,
  checked,
  onChange,
  disabled = false,
  loading = false,
  'data-testid': testId,
}) => {

  const checkedRef = useRef(checked);
  const [isProcessing, setIsProcessing] = useState(false);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);


  useEffect(() => {
    checkedRef.current = checked;
  }, [checked, id]);

  const handleToggle = useCallback((newChecked: boolean) => {
    // Prevent multiple rapid clicks only if already processing
    if (isProcessing || disabled || loading) {
      return;
    }

    // Check if the value has actually changed
    if (newChecked === checkedRef.current) {
      return;
    }

    // Clear any existing debounce timeout
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    // Update the ref immediately
    checkedRef.current = newChecked;

    // Set processing state briefly to prevent rapid clicks
    setIsProcessing(true);

    // Call onChange immediately (no debounce for better UX)
    onChange(newChecked);

    // Reset processing state quickly to keep toggle responsive
    setTimeout(() => {
      setIsProcessing(false);
    }, 100);

    if (typeof window !== 'undefined') {
      const win = window as Window & { testConsoleMessages?: string[] };
      if (win.testConsoleMessages) {
        win.testConsoleMessages.push(
          `Configuration ${id} status changed to: ${newChecked ? 'enabled' : 'disabled'}`
        );
      }
    }
  }, [onChange, id, isProcessing, disabled, loading]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const isDisabled = disabled || loading || isProcessing;

  return (
    <Switch
      id={`status-toggle-${id}`}
      checked={checked}
      onCheckedChange={handleToggle}
      disabled={isDisabled}
      aria-checked={checked}
      aria-label={checked ? 'Enabled' : 'Disabled'}
      {...getTestId(testId || `status-toggle-${id}`)}
      className={cn(
        isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
      )}
    />
  );
};

export const StatusToggle = React.memo(StatusToggleComponent, (prevProps, nextProps) => {
  return (
    prevProps.id === nextProps.id &&
    prevProps.checked === nextProps.checked &&
    prevProps.disabled === nextProps.disabled &&
    prevProps.onChange === nextProps.onChange &&
    prevProps.loading === nextProps.loading &&
    prevProps['data-testid'] === nextProps['data-testid']
  );
});

StatusToggle.displayName = 'StatusToggle';
