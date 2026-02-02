'use client';

import React from 'react';
import {PulseRings3} from './tailwind/PulseRings3';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  className?: string;
}

/**
 * @deprecated Use LoadingSpinner from '@/components/ui/tailwind' instead
 */
export default function LoadingSpinner({
  size = 'md',
  message = 'Loading...',
  className = ''
}: LoadingSpinnerProps) {
  return (
    <div className={`flex flex-col items-center justify-center p-4 ${className}`}>
      <PulseRings3 size={size} className="text-blue-600" />
      {message && (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{message}</p>
      )}
    </div>
  );
}
