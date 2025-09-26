// Publisher-related types for rank history and data management

export type PublisherStatus = 'ACTIVATED' | 'NOT_ACTIVATED' | 'DENIED';

export type ChangeType = 'NEW' | 'DEMOTED' | 'PROMOTED' | 'NO_CHANGE';

export interface Publisher {
  id: string;
  name: string;
  status: PublisherStatus;
  sitesCount: number;
  recentChanges: number;
  createdAt: string;
  updatedAt: string;
  email?: string;
  country?: string;
  isExpanded?: boolean;
  monthlyRecordsLoading?: boolean;
}

export interface MonthlyRecord {
  id: string;
  publisherId: string;
  month: string;
  siteId: string;
  campaignId: string;
  currentRank: number | null;
  previousRank: number | null;
  updatedBy: string | null;
  updatedOn: string | null;
  changeType: ChangeType;
  hasChange: boolean;
  campaignName?: string;
}

export interface SearchFilters {
  publisherIds?: string[];
  siteIds?: string[];
  campaignIds?: string[];
  statuses?: PublisherStatus[];
  dateRange?: {
    startDate: string;
    endDate: string;
  };
  countries?: string[];
  changeTypes?: ChangeType[];
  hasChangesOnly?: boolean;
  searchQuery?: string;
}

export interface PaginationConfig {
  currentPage: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

export interface SortConfig {
  field: keyof Publisher | keyof MonthlyRecord;
  direction: 'asc' | 'desc';
}

export interface SearchResultsState {
  publishers: Publisher[];
  loading: boolean;
  error: string | null;
  pagination: PaginationConfig;
  sort: SortConfig;
  filters: SearchFilters;
  selectedPublisherIds: string[];
  expandedPublisherIds: string[];
  monthlyRecords: Record<string, MonthlyRecord[]>;
}

export interface ExportConfig {
  format: 'csv' | 'excel';
  includeFilters: boolean;
  filename?: string;
  columns?: string[];
}

export interface TableColumn<T = unknown> {
  key: string;
  title: string;
  dataIndex: keyof T;
  width?: number;
  sortable?: boolean;
  render?: (value: unknown, record: T, index: number) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  fixed?: 'left' | 'right';
  resizable?: boolean;
}

export interface PublisherSearchResponse {
  data: Publisher[];
  pagination: {
    current: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  filters: SearchFilters;
  sort: SortConfig;
}

export interface MonthlyRecordsResponse {
  publisherId: string;
  data: MonthlyRecord[];
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export interface PublisherTableProps {
  data: Publisher[];
  loading: boolean;
  pagination: PaginationConfig;
  onPageChange: (page: number, pageSize: number) => void;
  onExpandPublisher: (publisherId: string) => void;
  onSelectPublisher: (publisherIds: string[]) => void;
  selectedPublisherIds: string[];
  expandedPublisherIds: string[];
  monthlyRecords: Record<string, MonthlyRecord[]>;
  monthlyRecordsLoading: Record<string, boolean>;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export interface MonthlyRecordsTableProps {
  data: MonthlyRecord[];
  loading: boolean;
  publisherId: string;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

export interface SearchResultsProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  onExport: (config: ExportConfig) => Promise<void>;
}
