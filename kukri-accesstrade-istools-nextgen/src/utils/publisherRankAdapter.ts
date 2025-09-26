import { CHANGE_TYPE_MAPPING, PUBLISHER_STATUS_MAPPING } from '@/constants/publishers';
import type { Publisher, MonthlyRecord, ChangeType, PublisherStatus } from '@/types/publisher';

export interface ApiPublisher {
  publisherId: number;
  publisherStatus: string;
  country: string;
  sitesCount: number;
  recentChanges: number;
  monthlyRecords: ApiMonthlyRecord[];
}

export interface ApiMonthlyRecord {
  month: string;
  siteId: number;
  campaignId: string;
  rank: number;
  previousRank?: number | null;
  updatedBy?: string | null;
  updatedOn?: string | null;
  hasChange: boolean;
  changeType: string;
}

export interface ApiResponse {
  publishers: ApiPublisher[];
  pagination: {
    currentPage: number;
    pageSize: number;
    totalPages: number;
    totalRecords: number;
  };
}

export function transformChangeType(apiChangeType: string): ChangeType {
  return CHANGE_TYPE_MAPPING[apiChangeType] || 'NO_CHANGE';
}

export function transformPublisherStatus(apiStatus: string): PublisherStatus {
  return (PUBLISHER_STATUS_MAPPING[apiStatus.toLowerCase()] || 'ACTIVATED') as PublisherStatus;
}


export function transformApiResponseToPublishers(apiResponse: ApiResponse): Publisher[] {
  return apiResponse.publishers.map(apiPublisher => ({
    id: String(apiPublisher.publisherId),
    name: `Publisher ${apiPublisher.publisherId}`,
    status: transformPublisherStatus(apiPublisher.publisherStatus),
    sitesCount: apiPublisher.sitesCount,
    recentChanges: apiPublisher.recentChanges,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    country: apiPublisher.country
  }));
}

export function transformApiMonthlyRecords(
  apiPublisher: ApiPublisher
): MonthlyRecord[] {
  return apiPublisher.monthlyRecords.map((record) => {
    return {
      id: `${apiPublisher.publisherId}-${record.month}-${record.siteId}-${record.campaignId}`,
      publisherId: String(apiPublisher.publisherId),
      month: record.month,
      siteId: String(record.siteId),
      campaignId: String(record.campaignId),
      currentRank: record.rank,
      previousRank: record.previousRank || null,
      updatedBy: record.updatedBy || null,
      updatedOn: record.updatedOn || null,
      changeType: transformChangeType(record.changeType),
      hasChange: record.hasChange,
    };
  });
}

export function transformPagination(apiPagination: ApiResponse['pagination']) {
  return {
    currentPage: apiPagination.currentPage,
    pageSize: apiPagination.pageSize,
    totalRecords: apiPagination.totalRecords,
    totalPages: apiPagination.totalPages,
  };
}