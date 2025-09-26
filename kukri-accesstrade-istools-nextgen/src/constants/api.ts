/**
 * API endpoint constants for staff-related operations
 */
export const API_ENDPOINTS = {
  CAMPAIGN_NAMES_IDS: '/v1/staff/campaigns/names-ids',
  PUBLISHER_RANKS_SEARCH: '/v1/staff/publisher-ranks/search',
} as const;

/**
 * Type for API endpoint keys
 */
export type ApiEndpointKey = keyof typeof API_ENDPOINTS;

/**
 * Get API endpoint by key
 */
export const getApiEndpoint = (key: ApiEndpointKey): string => {
  return API_ENDPOINTS[key];
};