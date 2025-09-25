'use client';

import React from 'react';
import { Text } from '@/components/ui/tailwind';
import RankHistoryFilterPanel from '@/components/ui/RankHistoryFilterPanel';
import RankHistoryDataTable from '@/components/ui/RankHistoryDataTable';
import { usePublisherRankSearchWithPagination } from '@/hooks/useRankHistoryData';

export default function RankHistoryReportPage() {
  const publisherRankSearch = usePublisherRankSearchWithPagination();
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  };

  const headerStyle: React.CSSProperties = {
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#212529',
    marginBottom: 0,
  };

  return (
    <div style={containerStyle}>
      <Text as="h1" style={headerStyle}>
        Rank History Report
      </Text>
      
      <RankHistoryFilterPanel searchHook={publisherRankSearch} />
      <RankHistoryDataTable searchHook={publisherRankSearch} />
    </div>
  );
}

