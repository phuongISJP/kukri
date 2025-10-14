'use client';

import React, { useCallback, useRef, useEffect } from 'react';
import {Switch} from '@/components/ui/switch';
import {getTestIdValue} from '@/utils/testId';

interface StatusToggleProps {
    id: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    'data-testid'?: string;
}

const StatusToggleComponent: React.FC<StatusToggleProps> = ({
                                                              id,
                                                              checked,
                                                              onChange,
                                                              disabled = false,
                                                              'data-testid': testId,}) => {

  const checkedRef = useRef(checked);


  useEffect(() => {
    checkedRef.current = checked;
  }, [checked]);

    const handleToggle = useCallback((newChecked: boolean) => {


    if (newChecked === checkedRef.current) {
      return;
    }


    checkedRef.current = newChecked;


        onChange(newChecked);


        if (typeof window !== 'undefined') {
            const win = window as Window & { testConsoleMessages?: string[] };
            if (win.testConsoleMessages) {
                win.testConsoleMessages.push(
                    `Rule ${id} status changed to: ${newChecked ? 'enabled' : 'disabled'}`
                );
            }
        }
    }, [onChange, id]);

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



export const StatusToggle = React.memo(StatusToggleComponent, (prevProps, nextProps) => {
  return (
    prevProps.id === nextProps.id &&
    prevProps.checked === nextProps.checked &&
    prevProps.disabled === nextProps.disabled &&
    prevProps.onChange === nextProps.onChange
  );
});

StatusToggle.displayName = 'StatusToggle';
