/**
 * Redux Provider Component
 * Wraps the application with Redux store provider
 */

'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, AppStore } from '@/store';

interface ReduxProviderProps {
  children: React.ReactNode;
}

/**
 * Redux Provider wrapper for Next.js App Router
 * Creates a new store instance per request to avoid sharing state between requests
 */
export function ReduxProvider({ children }: ReduxProviderProps) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    // Create the store instance the first time this renders
    storeRef.current = makeStore();
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
