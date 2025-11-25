import { ReportType } from '../../../constants/reports/common-report';

/**
 * Model for filter preferences API request/response
 */
export interface FilterPreferences {
    fieldNames: string[];
    reportType?: ReportType;
}

/**
 * Model for filter preferences API request body
 */
export interface SaveFilterPreferencesRequest {
    fieldNames: string[];
    reportType?: ReportType;
}

/**
 * Model for filter preferences API response
 */
export interface FilterPreferencesResponse {
    fieldNames: string[];
    reportType?: ReportType;
}

/**
 * Model for session storage filter preferences
 */
export interface SessionFilterPreferences {
    fieldNames: string[];
    lastUpdated: string;
    reportType?: ReportType;
}
