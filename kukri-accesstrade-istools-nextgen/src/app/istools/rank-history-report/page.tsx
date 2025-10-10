'use client';

import React from 'react';
import RankHistoryFilterPanel from '@/components/rank-history-report/RankHistoryFilterPanel';
import RankHistoryDataTable from '@/components/rank-history-report/RankHistoryDataTable';
import { usePublisherRankSearchWithPagination } from '@/hooks/useRankHistoryData';
import { PageContainer } from '@/components/ui/PageContainer';
import { PageTitle } from '@/components/ui/PageTitle';

export default function RankHistoryReportPage() {
  const publisherRankSearch = usePublisherRankSearchWithPagination();

  return (
    <PageContainer>
      <PageTitle>Rank History Report</PageTitle>
      <RankHistoryFilterPanel searchHook={publisherRankSearch} />
      <RankHistoryDataTable searchHook={publisherRankSearch} />
    </PageContainer>
  );
}

