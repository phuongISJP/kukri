'use client';

import React, {useEffect} from 'react';
import {useRouter} from 'next/navigation';
import ClickFloodDetectionClient from '@/components/click-flood-detection/ClickFloodDetectionClient';
import {PageContainer} from '@/components/ui/PageContainer';
import {PageTitle} from '@/components/ui/PageTitle';
import {usePermission} from '@/hooks/usePermission';
import {LoadingSpinner} from '@/components/ui/tailwind';
import {PERMISSIONS} from '@/constants/permissions';

export default function ClickFloodDetectionPage() {
  const router = useRouter();
  const { hasPermission, loading } = usePermission(PERMISSIONS.CLICK_FLOOD.READ);
  const { hasPermission: hasWritePermission, loading: loadingWritePermission } = usePermission(PERMISSIONS.CLICK_FLOOD.WRITE);

  useEffect(() => {
    // Redirect to dashboard if user doesn't have permission
    if (!loading && hasPermission === false) {
      console.warn('Access denied: User does not have click_flood:read permission');
      router.replace('/istools');
    }
  }, [hasPermission, loading, router]);

  // Show loading state while checking permissions
  if (loading || loadingWritePermission) {
    return (
      <PageContainer>
        <div className="flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="lg" message="Checking permissions..." />
        </div>
      </PageContainer>
    );
  }

  // If no permission, show nothing (will redirect)
  if (!hasPermission) {
    return (
      <PageContainer>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Access Denied</h2>
            <p className="text-gray-600 mb-4">You don&apos;t have permission to access this feature.</p>
            <p className="text-sm text-gray-500">Redirecting to dashboard...</p>
          </div>
        </div>
      </PageContainer>
    );
  }

  // User has permission, show the page
  return (
    <PageContainer>
      <PageTitle>Click Flood Detection</PageTitle>
      <ClickFloodDetectionClient hasWritePermission={hasWritePermission ?? false} />
    </PageContainer>
  );
}
