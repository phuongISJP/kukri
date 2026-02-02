/**
 * Test fixtures for Refresh Status feature
 *
 * Provides comprehensive mock data for testing refresh status components,
 * hooks, and API integrations.
 */

import {
  REFRESH_STATUS,
  PROCESSING_TYPE,
  RefreshStatus,
  ProcessingType,
  MonthStatus,
  CurrentProcessing,
  Summary,
  RefreshStatusData,
  RefreshStatusResponse,
} from '@/types/refresh-status';

// ==================== Constants ====================

/**
 * Re-export constants for convenience in tests
 */
export { REFRESH_STATUS, PROCESSING_TYPE };

// ==================== Mock Month Status Data ====================

/**
 * Generate a MonthStatus object
 */
export function generateMonthStatus(
  month: string,
  status: RefreshStatus = REFRESH_STATUS.PENDING
): MonthStatus {
  // Convert "2026/01" to "202601"
  const yearMonth = month.replace('/', '');
  return {
    month,
    yearMonth,
    status,
  };
}

/**
 * Generate an array of MonthStatus objects for a date range
 */
export function generateMonthStatusArray(
  startMonth: string,
  count: number,
  statusPattern: RefreshStatus[] = [REFRESH_STATUS.DONE, REFRESH_STATUS.IN_PROGRESS, REFRESH_STATUS.PENDING]
): MonthStatus[] {
  const [startYear, startMonthNum] = startMonth.split('/').map(Number);

  return Array.from({ length: count }, (_, index) => {
    const totalMonths = startMonthNum - 1 + index;
    const year = startYear + Math.floor(totalMonths / 12);
    const month = (totalMonths % 12) + 1;
    const monthStr = `${year}/${String(month).padStart(2, '0')}`;
    const status = statusPattern[index % statusPattern.length];

    return generateMonthStatus(monthStr, status);
  });
}

// Mock month status data with different statuses
export const mockMonthStatusDone: MonthStatus = {
  month: '2026/01',
  yearMonth: '202601',
  status: REFRESH_STATUS.DONE,
};

export const mockMonthStatusInProgress: MonthStatus = {
  month: '2025/12',
  yearMonth: '202512',
  status: REFRESH_STATUS.IN_PROGRESS,
};

export const mockMonthStatusPending: MonthStatus = {
  month: '2025/11',
  yearMonth: '202511',
  status: REFRESH_STATUS.PENDING,
};

// ==================== Mock Current Processing Data ====================

export const mockCurrentProcessingClickLog: CurrentProcessing = {
  month: '2025/12',
  type: PROCESSING_TYPE.CLICK_LOG,
};

export const mockCurrentProcessingConversionConfirmed: CurrentProcessing = {
  month: '2025/11',
  type: PROCESSING_TYPE.CONVERSION_CONFIRMED,
};

export const mockCurrentProcessingConversionOccurred: CurrentProcessing = {
  month: '2025/10',
  type: PROCESSING_TYPE.CONVERSION_OCCURRED,
};

/**
 * Generate a CurrentProcessing object
 */
export function generateCurrentProcessing(
  month: string = '2025/12',
  type: ProcessingType = PROCESSING_TYPE.CLICK_LOG
): CurrentProcessing {
  return { month, type };
}

// ==================== Mock Summary Data ====================

/**
 * Generate a Summary object with calculated values
 */
export function generateSummary(
  done: number,
  inProgress: number,
  pending: number
): Summary {
  const total = done + inProgress + pending;
  const percentage = total > 0 ? Math.round((done / total) * 100) : 0;

  return {
    total,
    done,
    inProgress,
    pending,
    percentage,
  };
}

// Mock summary data for various scenarios
export const mockSummaryAllDone: Summary = {
  total: 12,
  done: 12,
  inProgress: 0,
  pending: 0,
  percentage: 100,
};

export const mockSummaryAllPending: Summary = {
  total: 12,
  done: 0,
  inProgress: 0,
  pending: 12,
  percentage: 0,
};

export const mockSummaryMixed: Summary = {
  total: 12,
  done: 6,
  inProgress: 2,
  pending: 4,
  percentage: 50,
};

export const mockSummaryInProgress: Summary = {
  total: 12,
  done: 3,
  inProgress: 4,
  pending: 5,
  percentage: 25,
};

export const mockSummaryEmpty: Summary = {
  total: 0,
  done: 0,
  inProgress: 0,
  pending: 0,
  percentage: 0,
};

// ==================== Mock Refresh Status Data ====================

/**
 * Generate complete RefreshStatusData with customizable options
 */
export function generateRefreshStatusData(
  overrides: Partial<RefreshStatusData> = {}
): RefreshStatusData {
  const defaultData: RefreshStatusData = {
    country: 'VN',
    lastUpdated: new Date().toISOString(),
    conversionConfirmed: generateMonthStatusArray('2025/01', 12),
    conversionOccurred: generateMonthStatusArray('2025/01', 12),
    clickLog: generateMonthStatusArray('2025/01', 12),
    summary: mockSummaryMixed,
    currentProcessing: mockCurrentProcessingClickLog,
  };

  return { ...defaultData, ...overrides };
}

// Complete mock data for success scenario
export const mockRefreshStatusData: RefreshStatusData = {
  country: 'VN',
  lastUpdated: '2026-01-28T10:30:00Z',
  conversionConfirmed: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.DONE },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.DONE },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.IN_PROGRESS },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.PENDING },
  ],
  conversionOccurred: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.DONE },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.IN_PROGRESS },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.PENDING },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.PENDING },
  ],
  clickLog: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.DONE },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.DONE },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.DONE },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.IN_PROGRESS },
  ],
  summary: {
    total: 12,
    done: 7,
    inProgress: 3,
    pending: 2,
    percentage: 58,
  },
  currentProcessing: {
    month: '2025/10',
    type: PROCESSING_TYPE.CLICK_LOG,
  },
};

// Mock data with all statuses done (100% complete)
export const mockRefreshStatusDataAllDone: RefreshStatusData = {
  country: 'VN',
  lastUpdated: '2026-01-28T10:30:00Z',
  conversionConfirmed: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.DONE },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.DONE },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.DONE },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.DONE },
  ],
  conversionOccurred: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.DONE },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.DONE },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.DONE },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.DONE },
  ],
  clickLog: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.DONE },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.DONE },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.DONE },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.DONE },
  ],
  summary: mockSummaryAllDone,
  currentProcessing: null, // No processing when all done
};

// Mock data with all statuses pending (0% complete)
export const mockRefreshStatusDataAllPending: RefreshStatusData = {
  country: 'VN',
  lastUpdated: '2026-01-28T10:30:00Z',
  conversionConfirmed: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.PENDING },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.PENDING },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.PENDING },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.PENDING },
  ],
  conversionOccurred: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.PENDING },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.PENDING },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.PENDING },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.PENDING },
  ],
  clickLog: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.PENDING },
    { month: '2025/12', yearMonth: '202512', status: REFRESH_STATUS.PENDING },
    { month: '2025/11', yearMonth: '202511', status: REFRESH_STATUS.PENDING },
    { month: '2025/10', yearMonth: '202510', status: REFRESH_STATUS.PENDING },
  ],
  summary: mockSummaryAllPending,
  currentProcessing: null, // Nothing processing yet
};

// Mock data with null currentProcessing (idle state)
export const mockRefreshStatusDataIdle: RefreshStatusData = {
  ...mockRefreshStatusData,
  currentProcessing: null,
};

// Mock data for different countries
export const mockRefreshStatusDataID: RefreshStatusData = {
  ...mockRefreshStatusData,
  country: 'ID',
};

export const mockRefreshStatusDataTH: RefreshStatusData = {
  ...mockRefreshStatusData,
  country: 'TH',
};

// ==================== Mock Empty Data Scenarios ====================

export const mockRefreshStatusDataEmpty: RefreshStatusData = {
  country: 'VN',
  lastUpdated: '2026-01-28T10:30:00Z',
  conversionConfirmed: [],
  conversionOccurred: [],
  clickLog: [],
  summary: mockSummaryEmpty,
  currentProcessing: null,
};

// ==================== Mock API Responses ====================

/**
 * Generate a successful API response
 */
export function generateRefreshStatusResponse(
  data: RefreshStatusData = mockRefreshStatusData
): RefreshStatusResponse {
  return {
    success: true,
    data,
  };
}

// Success response with standard data
export const mockRefreshStatusResponseSuccess: RefreshStatusResponse = {
  success: true,
  data: mockRefreshStatusData,
};

// Success response with all done
export const mockRefreshStatusResponseAllDone: RefreshStatusResponse = {
  success: true,
  data: mockRefreshStatusDataAllDone,
};

// Success response with all pending
export const mockRefreshStatusResponseAllPending: RefreshStatusResponse = {
  success: true,
  data: mockRefreshStatusDataAllPending,
};

// Success response with empty data
export const mockRefreshStatusResponseEmpty: RefreshStatusResponse = {
  success: true,
  data: mockRefreshStatusDataEmpty,
};

// ==================== Error Scenarios ====================

export interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
  };
}

export const mockRefreshStatusResponseError: ErrorResponse = {
  success: false,
  error: {
    code: 'FETCH_ERROR',
    message: 'Failed to fetch refresh status data',
  },
};

export const mockRefreshStatusResponseNetworkError: ErrorResponse = {
  success: false,
  error: {
    code: 'NETWORK_ERROR',
    message: 'Network request failed. Please check your connection.',
  },
};

export const mockRefreshStatusResponseServerError: ErrorResponse = {
  success: false,
  error: {
    code: 'SERVER_ERROR',
    message: 'Internal server error. Please try again later.',
  },
};

export const mockRefreshStatusResponseUnauthorized: ErrorResponse = {
  success: false,
  error: {
    code: 'UNAUTHORIZED',
    message: 'Authentication required. Please sign in.',
  },
};

export const mockRefreshStatusResponseTimeout: ErrorResponse = {
  success: false,
  error: {
    code: 'TIMEOUT',
    message: 'Request timed out. Please try again.',
  },
};

// ==================== Edge Cases ====================

// Edge case: 0% progress
export const mockRefreshStatusData0Percent: RefreshStatusData = {
  ...mockRefreshStatusData,
  summary: {
    total: 12,
    done: 0,
    inProgress: 1,
    pending: 11,
    percentage: 0,
  },
};

// Edge case: 100% progress
export const mockRefreshStatusData100Percent: RefreshStatusData = {
  ...mockRefreshStatusDataAllDone,
  summary: {
    total: 12,
    done: 12,
    inProgress: 0,
    pending: 0,
    percentage: 100,
  },
};

// Edge case: Single month
export const mockRefreshStatusDataSingleMonth: RefreshStatusData = {
  country: 'VN',
  lastUpdated: '2026-01-28T10:30:00Z',
  conversionConfirmed: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.IN_PROGRESS },
  ],
  conversionOccurred: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.PENDING },
  ],
  clickLog: [
    { month: '2026/01', yearMonth: '202601', status: REFRESH_STATUS.DONE },
  ],
  summary: {
    total: 3,
    done: 1,
    inProgress: 1,
    pending: 1,
    percentage: 33,
  },
  currentProcessing: {
    month: '2026/01',
    type: PROCESSING_TYPE.CONVERSION_CONFIRMED,
  },
};

// Edge case: Large dataset (24 months)
export const mockRefreshStatusDataLarge: RefreshStatusData = {
  country: 'VN',
  lastUpdated: '2026-01-28T10:30:00Z',
  conversionConfirmed: generateMonthStatusArray('2024/01', 24),
  conversionOccurred: generateMonthStatusArray('2024/01', 24),
  clickLog: generateMonthStatusArray('2024/01', 24),
  summary: {
    total: 72,
    done: 48,
    inProgress: 8,
    pending: 16,
    percentage: 67,
  },
  currentProcessing: {
    month: '2025/09',
    type: PROCESSING_TYPE.CONVERSION_OCCURRED,
  },
};

// Edge case: Very old last updated timestamp
export const mockRefreshStatusDataStale: RefreshStatusData = {
  ...mockRefreshStatusData,
  lastUpdated: '2020-01-01T00:00:00Z',
};

// Edge case: Future last updated timestamp
export const mockRefreshStatusDataFuture: RefreshStatusData = {
  ...mockRefreshStatusData,
  lastUpdated: '2030-12-31T23:59:59Z',
};

// ==================== Utility Functions ====================

/**
 * Create a mock API response function for testing
 * Can be used with Jest mocks or MSW handlers
 */
export function createMockApiHandler(
  response: RefreshStatusResponse | ErrorResponse = mockRefreshStatusResponseSuccess,
  delay: number = 0
): () => Promise<RefreshStatusResponse | ErrorResponse> {
  return async () => {
    if (delay > 0) {
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    return response;
  };
}

/**
 * Create a mock API handler that fails after N successful calls
 */
export function createFlakeyApiHandler(
  successResponse: RefreshStatusResponse,
  errorResponse: ErrorResponse,
  failAfterCalls: number = 3
): () => Promise<RefreshStatusResponse | ErrorResponse> {
  let callCount = 0;
  return async () => {
    callCount++;
    if (callCount > failAfterCalls) {
      return errorResponse;
    }
    return successResponse;
  };
}

/**
 * Validate that a RefreshStatusData object has the expected structure
 */
export function validateRefreshStatusData(data: unknown): data is RefreshStatusData {
  if (!data || typeof data !== 'object') return false;

  const obj = data as Record<string, unknown>;

  return (
    typeof obj.country === 'string' &&
    typeof obj.lastUpdated === 'string' &&
    Array.isArray(obj.conversionConfirmed) &&
    Array.isArray(obj.conversionOccurred) &&
    Array.isArray(obj.clickLog) &&
    typeof obj.summary === 'object' &&
    obj.summary !== null &&
    (obj.currentProcessing === null || typeof obj.currentProcessing === 'object')
  );
}

/**
 * Get a random status from available statuses
 */
export function getRandomStatus(): RefreshStatus {
  const statuses = Object.values(REFRESH_STATUS);
  return statuses[Math.floor(Math.random() * statuses.length)];
}

/**
 * Get a random processing type
 */
export function getRandomProcessingType(): ProcessingType {
  const types = Object.values(PROCESSING_TYPE);
  return types[Math.floor(Math.random() * types.length)];
}

// ==================== Test Data Sets ====================

/**
 * Collection of all mock responses for parameterized testing
 */
export const allMockResponses = {
  success: mockRefreshStatusResponseSuccess,
  allDone: mockRefreshStatusResponseAllDone,
  allPending: mockRefreshStatusResponseAllPending,
  empty: mockRefreshStatusResponseEmpty,
};

/**
 * Collection of all error responses for error handling tests
 */
export const allErrorResponses = {
  generic: mockRefreshStatusResponseError,
  network: mockRefreshStatusResponseNetworkError,
  server: mockRefreshStatusResponseServerError,
  unauthorized: mockRefreshStatusResponseUnauthorized,
  timeout: mockRefreshStatusResponseTimeout,
};

/**
 * Collection of edge case data for boundary testing
 */
export const edgeCaseData = {
  zeroPercent: mockRefreshStatusData0Percent,
  hundredPercent: mockRefreshStatusData100Percent,
  singleMonth: mockRefreshStatusDataSingleMonth,
  largeDataset: mockRefreshStatusDataLarge,
  staleData: mockRefreshStatusDataStale,
  futureData: mockRefreshStatusDataFuture,
  nullProcessing: mockRefreshStatusDataIdle,
  emptyArrays: mockRefreshStatusDataEmpty,
};

/**
 * Collection of data by country for multi-country tests
 */
export const dataByCountry = {
  VN: mockRefreshStatusData,
  ID: mockRefreshStatusDataID,
  TH: mockRefreshStatusDataTH,
};
