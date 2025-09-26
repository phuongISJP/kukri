'use client';

import React, { useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { AUTH_ROUTES } from '@/constants/auth';
import { LoadingSpinner } from '@/components/ui/tailwind';

interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
  redirectTo?: string;
}

export default function ProtectedRoute({ 
  children, 
  fallback,
  redirectTo = AUTH_ROUTES.signIn 
}: ProtectedRouteProps) {
  const { authState, isSignedIn } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!authState.loading && !isSignedIn()) {
      const signInUrl = `${redirectTo}?returnUrl=${encodeURIComponent(pathname)}`;
      router.push(signInUrl);
    }
  }, [isSignedIn, authState.loading, router, pathname, redirectTo]);

  if (authState.loading) {
    return fallback || <LoadingSpinner />;
  }

  if (!isSignedIn()) {
    return null;
  }

  return <>{children}</>;
}

export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  options?: {
    fallback?: ReactNode;
    redirectTo?: string;
  }
) {
  return function AuthenticatedComponent(props: P) {
    return (
      <ProtectedRoute 
        fallback={options?.fallback}
        redirectTo={options?.redirectTo}
      >
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}
