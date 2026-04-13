'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PostbackMonitoringClient from '@/components/postback-monitoring/PostbackMonitoringClient';
import { PageContainer } from '@/components/ui/PageContainer';
import { PageTitle } from '@/components/ui/PageTitle';
import { usePermission } from '@/hooks/usePermission';
import { LoadingSpinner } from '@/components/ui/tailwind';
import { PERMISSIONS } from '@/constants/permissions';

export default function PostbackMonitoringPage() {
  const router = useRouter();
  const { hasPermission, loading } = usePermission(PERMISSIONS.POSTBACK_MONITORING.VIEW);

  useEffect(() => {
    if (!loading && hasPermission === false) {
      console.warn('Access denied: User does not have postback_summary:view permission');
      router.replace('/istools');
    }
  }, [hasPermission, loading, router]);

  if (loading) {
    return (
      <PageContainer>
        <div className="flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="lg" message="Checking permissions..." />
        </div>
      </PageContainer>
    );
  }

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

  return (
    <PageContainer>
      <PageTitle>Postback Monitoring Dashboard</PageTitle>
      <div className="mt-6">
        <PostbackMonitoringClient />
      </div>
    </PageContainer>
  );
}
