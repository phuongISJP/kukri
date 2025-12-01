'use client';

import React, {useState, useEffect} from 'react';
import {useRouter} from 'next/navigation';
import {PageContainer} from '@/components/ui/PageContainer';
import {PageTitle} from '@/components/ui/PageTitle';
import SessionFilterPanel from '@/components/click-session/SessionFilterPanel';
import SessionDataTable from '@/components/click-session/SessionDataTable';
import {useSearchSessionsMutation} from '@/store/features/session/sessionApi';
import {transformSessionData, generateSessionIds} from '@/utils/sessionUtils';
import {SessionTableRow} from '@/types/session';
import {toast} from 'sonner';
import {usePermission} from '@/hooks/usePermission';
import {LoadingSpinner} from '@/components/ui/tailwind';
import {PERMISSIONS} from '@/constants/permissions';

export default function ClickSessionPage() {
  const router = useRouter();
  const { hasPermission, loading } = usePermission(PERMISSIONS.CLICK_SESSION.VIEW);
  const [searchSessions, {isLoading}] = useSearchSessionsMutation();
  const [sessionResults, setSessionResults] = useState<SessionTableRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && hasPermission === false) {
      console.warn('Access denied: User does not have click_session:view permission');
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

  const handleSearch = async (campaignNo: string, sessionIds: string[]) => {
    try {
      setError(null);
      
      const fullIds = generateSessionIds(campaignNo, sessionIds);
      
      const result = await searchSessions({ids: fullIds}).unwrap();

      const tableData = transformSessionData(result);
      setSessionResults(tableData);

      if (result.length === 0) {
        toast.info('No sessions found', {
          description: 'Try searching with different session IDs',
        });
      } else {
        toast.success(`Found ${result.length} session${result.length !== 1 ? 's' : ''}`, {
          description: `Successfully retrieved session data`,
        });
      }
    } catch (err: unknown) {
      console.error('[Click Session] Search error:', err);
      
      const error = err as {
        data?: { message?: string };
        message?: string;
      };
      
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        'Failed to search sessions. Please try again.';
      
      setError(errorMessage);
      setSessionResults([]);
      
      toast.error('Search failed', {
        description: errorMessage,
      });
    }
  };

  return (
    <PageContainer>
      <PageTitle>Click Session</PageTitle>
      
      <SessionFilterPanel onSearch={handleSearch} isLoading={isLoading} />
      
      <SessionDataTable
        sessions={sessionResults}
        loading={isLoading}
        error={error}
      />
    </PageContainer>
  );
}
