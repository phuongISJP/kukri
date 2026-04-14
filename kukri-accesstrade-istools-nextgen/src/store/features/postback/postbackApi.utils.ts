import {
  PostbackMetricsSearchResponse,
  PostbackMetricRow,
} from '@/types/postback';

/**
 * Maps API response field names to application field names
 * Handles multiple response formats and type conversions
 */
export const mapPostbackMetrics = (item: any): PostbackMetricRow => {
  const dateValue = item.targetdate || item.targetDate || item.date || '';
  
  return {
    date: dateValue,
    siteId: Number(item.siteId) || 0,
    totalPostback: Number(item.totalSent ?? item.totalPostback ?? 0),
    totalFailed: Number(item.totalFailure ?? item.totalFailed ?? 0),
    failureRate: Number(item.failureRate ?? 0),
  };
};

/**
 * Transforms API response into standard PostbackMetricsSearchResponse format
 * Handles multiple response formats:
 * - Raw array
 * - Object with data and pagination
 * - Object with data, pagination, and success
 */
export const transformPostbackMetricsResponse = (
  response: any
): PostbackMetricsSearchResponse => {
  // Handle raw array response
  if (Array.isArray(response)) {
    const mappedData = response.map(mapPostbackMetrics);
    return {
      data: mappedData,
      pagination: {
        total: mappedData.length,
        page: 1,
        limit: 50,
        pages: mappedData.length > 0 ? 1 : 0,
      },
      success: true,
    } as PostbackMetricsSearchResponse;
  }

  // Handle wrapped response without success field
  if (
    'data' in response &&
    'pagination' in response &&
    !('success' in response)
  ) {
    const mappedData = Array.isArray(response.data)
      ? response.data.map(mapPostbackMetrics)
      : [];
    return {
      data: mappedData,
      pagination: response.pagination,
      success: true,
    } as PostbackMetricsSearchResponse;
  }

  // Handle response with data array
  if ('data' in response && Array.isArray(response.data)) {
    const mappedData = response.data.map(mapPostbackMetrics);
    return {
      ...response,
      data: mappedData,
    } as PostbackMetricsSearchResponse;
  }

  // Return as-is if already in correct format
  return response as PostbackMetricsSearchResponse;
};
