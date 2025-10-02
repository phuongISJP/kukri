/**
 * Model for filter preferences API request/response
 */
export interface FilterPreferences {
    fieldNames: string[];
}

/**
 * Model for filter preferences API request body
 */
export interface SaveFilterPreferencesRequest {
    fieldNames: string[];
}

/**
 * Model for filter preferences API response
 */
export interface FilterPreferencesResponse {
    fieldNames: string[];
}

/**
 * Model for session storage filter preferences
 */
export interface SessionFilterPreferences {
    fieldNames: string[];
    lastUpdated: string;
}
