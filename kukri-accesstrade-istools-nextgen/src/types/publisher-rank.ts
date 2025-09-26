export interface PublisherRankSearchRequest {
  campaignId: string;
  publisherIds?: number[];
  siteIds?: number[];
  countryCode: string;
  ranks?: number[];
  startMonth: string;
  endMonth: string;
  page: number;
  pageSize: number;
}

export interface PublisherRankData {
  id: number;
  publisherId: number;
  siteId: number;
  campaignId: string;
  rank: number;
  previousRank?: number | null;
  month: string; 
  countryCode: string;
  hasChange: boolean;
  changeType: string;
  updatedBy?: string | null;
  updatedOn?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PublisherRankSearchResponse {
  publishers: PublisherRankData[];
  pagination: {
    currentPage: number;
    pageSize: number;
    totalRecords: number;
    totalPages: number;
  };
  success: boolean;
  message?: string;
}

export interface PublisherRankFilters {
  campaignId: string | null;
  publisherIds: string;
  siteIds: string;
  countryCode: string | null;
  ranks: string;
  startMonth: string | null;
  endMonth: string | null;
  page?: number;
  pageSize?: number;
}