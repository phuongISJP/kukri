/**
 * Postback Monitoring Types
 * Defines types for postback metrics monitoring dashboard
 */

/**
 * Single postback metric row displayed in the dashboard table
 */
export interface PostbackMetricRow {
  date: string; // ISO format: YYYY-MM-DD
  siteId: number;
  totalPostback: number;
  totalFailed: number;
  failureRate: number; // Percentage: 0-100
}

/**
 * API request parameters for searching postback metrics
 */
export interface PostbackMetricsSearchRequest {
  reportDateFrom: string; // ISO format: YYYY-MM-DD
  reportDateTo: string; // ISO format: YYYY-MM-DD
  siteIds?: string | null; // Optional - comma-separated site IDs filter
  page?: number; // Default: 1
  limit?: number; // Default: 50
}

/**
 * API response structure for postback metrics search
 */
export interface PostbackMetricsSearchResponse {
  data: PostbackMetricRow[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  success: boolean;
  message?: string;
}

/**
 * Raw API response (before transformation)
 * Used for RTK Query transformResponse handling
 */
export interface PostbackMetricsApiResponse {
  data: PostbackMetricRow[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
  success: boolean;
  message?: string;
}

/**
 * Filter state for the postback monitoring dashboard
 */
export interface PostbackFiltersState {
  reportDateFrom: string | null;
  reportDateTo: string | null;
  siteIds: string | null; // Comma-separated site IDs
  sortBy: 'date' | 'siteId' | 'totalPostback' | 'totalFailed' | 'failureRate';
  sortOrder: 'asc' | 'desc';
  page: number;
  limit: number;
}

/**
 * Postback monitoring dashboard state
 */
export interface PostbackMonitoringState {
  filters: PostbackFiltersState;
  metrics: PostbackMetricRow[];
  isLoading: boolean;
  isError: boolean;
  error: string | null;
  total: number;
}

/**
 * Failed postback detail for displaying in modal/dialog
 */
export interface FailedPostbackDetail {
  conversionId: string;
  postbackUrl: string;
  errorMessage: string;
  retryCount: number;
  failedAt?: string; // ISO timestamp
}

/**
 * Request parameters for fetching failed postback details
 */
export interface FailedPostbackDetailsRequest {
  date: string; // ISO format: YYYY-MM-DD
  siteId: number;
}

/**
 * Response structure for failed postback details
 */
export interface FailedPostbackDetailsResponse {
  data: FailedPostbackDetail[];
  success: boolean;
  message?: string;
  total: number;
}
