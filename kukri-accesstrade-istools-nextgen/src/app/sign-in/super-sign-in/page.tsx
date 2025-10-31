'use client';

import React, {Suspense, useEffect, useState} from 'react';
import {useRouter, useSearchParams} from 'next/navigation';
import {useAuth} from '@/hooks/useAuth';
import {LoadingSpinner} from '@/components/ui/tailwind';
import {AUTH_ROUTES} from '@/constants/auth';
import { getTestId } from '@/utils/testId';

function SuperSignInPageContent() {
  const [isProcessing, setIsProcessing] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const { superSignIn } = useAuth();

  useEffect(() => {
    const processSuperSignIn = async () => {
      try {
        let token: string | null = null;
        let returnUrl: string = AUTH_ROUTES.dashboard;

        token = searchParams.get('token');
        returnUrl = searchParams.get('returnUrl') || searchParams.get('redirectUri') || AUTH_ROUTES.dashboard;

        if (!token && typeof window !== 'undefined') {
          const hash = window.location.hash;
          if (hash) {
            const hashParams = new URLSearchParams(hash.split('?')[1] || '');
            token = hashParams.get('token');

            if (!returnUrl || returnUrl === AUTH_ROUTES.dashboard) {
              returnUrl = hashParams.get('returnUrl') || hashParams.get('redirectUri') || AUTH_ROUTES.dashboard;
            }
          }
        }

        if (!token) {
          throw new Error('Super sign-in token is missing from both query parameters and URL hash');
        }

        await superSignIn(token);

        if (typeof window !== 'undefined') {
          window.location.hash = '';
        }

        router.push(returnUrl);
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Super sign-in authentication failed');
        setIsProcessing(false);
      }
    };

    processSuperSignIn();
  }, [searchParams, superSignIn, router]);

  const handleClose = () => {
    window.close();
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <LoadingSpinner size="lg" message="Processing authentication..." />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 text-red-600">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" {...getTestId('error-icon')}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
              Authentication Failed
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
              {error}
            </p>
          </div>
          
          <div className="mt-8">
            <button
              onClick={handleClose}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function SuperSignInPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <LoadingSpinner size="lg" message="Loading..." />
        </div>
      </div>
    }>
      <SuperSignInPageContent />
    </Suspense>
  );
}
