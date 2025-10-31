'use client';

import React, {ReactNode, useEffect} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {useAuth} from '@/hooks/useAuth';
import {LoadingSpinner} from '@/components/ui/tailwind';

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
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!requireAuth && !authState.loading && isSignedIn()) {
      const returnUrl = searchParams.get('returnUrl') || '/istools';
      router.replace(returnUrl);
    }
  }, [requireAuth, authState.loading, isSignedIn, router, searchParams]);

  if (authState.loading) {
    return fallback || <LoadingSpinner message="Checking authentication..." />;
  }

  if (!requireAuth && isSignedIn()) {
    return fallback || <LoadingSpinner message="Redirecting..." />;
  }

  if (requireAuth && !isSignedIn()) {
    return fallback || null;
  }

  return <>{children}</>;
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
