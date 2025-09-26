'use client';

import React, { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/ui/tailwind';

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
  requireAuth?: boolean;
}

/**
 * AuthGuard component that conditionally renders content based on authentication status
 * Similar to Angular guards but for React components
 */
export default function AuthGuard({ 
  children, 
  fallback,
  requireAuth = true 
}: AuthGuardProps) {
  const { authState, isSignedIn } = useAuth();

  if (authState.loading) {
    return fallback || <LoadingSpinner message="Checking authentication..." />;
  }

  if (requireAuth && !isSignedIn) {
    return fallback || null;
  }

  if (!requireAuth || isSignedIn()) {
    return <>{children}</>;
  }

  return null;
}

export function RequireAuth({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <AuthGuard requireAuth={true} fallback={fallback}>
      {children}
    </AuthGuard>
  );
}

export function RequireGuest({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <AuthGuard requireAuth={false} fallback={fallback}>
      {children}
    </AuthGuard>
  );
}
