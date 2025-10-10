'use client';

import React from 'react';
import { Switch } from '@/components/ui/switch';
import { getTestIdValue } from '@/utils/testId';

interface StatusToggleProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  'data-testid'?: string;
}

export const StatusToggle: React.FC<StatusToggleProps> = ({
  id,
  checked,
  onChange,
  disabled = false,
  'data-testid': testId,
}) => {
  const handleToggle = (newChecked: boolean) => {
    onChange(newChecked);

    // Test helper for E2E tests
    if (typeof window !== 'undefined') {
      const win = window as Window & { testConsoleMessages?: string[] };
      if (win.testConsoleMessages) {
        win.testConsoleMessages.push(
          `Rule ${id} status changed to: ${newChecked ? 'enabled' : 'disabled'}`
        );
      }
    }
  };

  return (
    <Switch
      id={`status-toggle-${id}`}
      checked={checked}
      onCheckedChange={handleToggle}
      disabled={disabled}
      aria-checked={checked}
      aria-label={checked ? 'Enabled' : 'Disabled'}
      data-testid={getTestIdValue(testId || `status-toggle-${id}`)}
      className={`${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    />
  );
};
