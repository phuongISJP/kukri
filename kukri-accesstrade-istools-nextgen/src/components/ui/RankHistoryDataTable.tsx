import React from 'react';
import SearchResultsContainer from './SearchResultsContainer';
import { usePublisherRankSearch } from '@/hooks/usePublisherRankSearch';

interface RankHistoryDataTableProps {
  className?: string;
  searchHook?: ReturnType<typeof usePublisherRankSearch>;
}

export default function RankHistoryDataTable({
  className,
  searchHook
}: RankHistoryDataTableProps) {
  const handleExport = async () => {
  };

  return (
    <div className={className}>
      {/* Note: Filters are now handled by the filter panel and usePublisherRankSearch hook */}
      <SearchResultsContainer
        onExport={handleExport}
        className="mt-4"
        searchHook={searchHook}
      />
    </div>
  );
}
