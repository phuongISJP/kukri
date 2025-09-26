'use client';

import React, { Suspense } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { RequireGuest } from '@/components/auth/AuthGuard';
import SignInForm from '@/components/auth/SignInForm';
import { LoadingSpinner } from '@/components/ui/tailwind';

function SignInPageContent() {
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get('returnUrl') || '/istools';

  return (
    <RequireGuest>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <div className="text-center">
              {/* AccessTrade Logo */}
              <div className="flex justify-center mb-8">
                <div className="relative flex items-center justify-center p-4">
                  <Image
                    src="/AT_logo.png"
                    alt="AccessTrade Logo"
                    width={280}
                    height={40}
                    className="h-8 sm:h-10 w-auto object-contain"
                    priority
                    style={{
                      maxWidth: '100%',
                      height: 'auto'
                    }}
                  />
                  {/* Logo background glow effect */}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-orange-100/50 via-yellow-100/30 to-red-100/50 rounded-2xl blur-xl"></div>
                </div>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome to Istools
              </h1>
            </div>

            <SignInForm returnUrl={returnUrl} />
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} AccessTrade. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </RequireGuest>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <div className="text-center">
          <LoadingSpinner size="lg" message="Loading..." />
        </div>
      </div>
    }>
      <SignInPageContent />
    </Suspense>
  );
}
