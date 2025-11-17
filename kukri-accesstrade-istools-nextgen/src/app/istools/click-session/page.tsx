'use client';

import React, {useState} from 'react';
import {PageContainer} from '@/components/ui/PageContainer';
import {PageTitle} from '@/components/ui/PageTitle';
import SessionFilterPanel from '@/components/click-session/SessionFilterPanel';
import SessionDataTable from '@/components/click-session/SessionDataTable';
import {useSearchSessionsMutation} from '@/store/features/session/sessionApi';
import {transformSessionData, generateSessionIds} from '@/utils/sessionUtils';
import {SessionTableRow} from '@/types/session';
import {toast} from 'sonner';

export default function ClickSessionPage() {
  const [searchSessions, {isLoading}] = useSearchSessionsMutation();
  const [sessionResults, setSessionResults] = useState<SessionTableRow[]>([]);
  const [error, setError] = useState<string | null>(null);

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
