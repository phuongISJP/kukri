import { currentEnv } from '@/lib/environment';

/**
 * Mock helper utilities for enhanced API mocking functionality
 * Supports Apidog integration with per-endpoint control, delays, and error simulation
 */

/**
 * Checks if a specific endpoint should use mock API based on configuration
 * @param endpoint - The API endpoint to check
 * @returns True if the endpoint should use mock API
 */
export function shouldUseMock(endpoint: string): boolean {
  const { mockEndpoints } = currentEnv;

  // If no specific endpoints are configured, use mock for all endpoints
  if (!mockEndpoints || mockEndpoints.length === 0) {
    return true;
  }

  // Check if the endpoint matches any of the configured mock endpoints
  return mockEndpoints.some(mockEndpoint => {
    // Exact match
    if (endpoint === mockEndpoint) {
      return true;
    }

    // Prefix match (for endpoints with parameters)
    if (endpoint.startsWith(mockEndpoint)) {
      return true;
    }

    // Pattern match (supports wildcards like /api/campaigns/*)
    if (mockEndpoint.endsWith('/*')) {
      const baseEndpoint = mockEndpoint.slice(0, -2); // Remove '/*'
      return endpoint.startsWith(baseEndpoint);
    }

    return false;
  });
}

/**
 * Gets the mock delay with optional randomization for realistic simulation
 * @param customDelay - Optional custom delay to override the default
 * @returns Promise that resolves after the delay
 */
export async function applyMockDelay(customDelay?: number): Promise<void> {
  const { mockDelay } = currentEnv;
  const delay = customDelay ?? mockDelay ?? 0;

  if (delay <= 0) {
    return;
  }

  // Add 25% random variation to make it more realistic (±25% of the delay)
  const variation = delay * 0.25;
  const actualDelay = delay + (Math.random() - 0.5) * variation * 2;

  return new Promise(resolve => setTimeout(resolve, Math.max(0, actualDelay)));
}

/**
 * Determines if a mock call should simulate an error based on error rate
 * @param customErrorRate - Optional custom error rate to override the default
 * @returns True if an error should be simulated
 */
export function shouldSimulateError(customErrorRate?: number): boolean {
  const { mockErrorRate } = currentEnv;
  const errorRate = customErrorRate ?? mockErrorRate ?? 0;

  if (errorRate <= 0) {
    return false;
  }

  if (errorRate >= 100) {
    return true;
  }

  return Math.random() * 100 < errorRate;
}

/**
 * Gets the list of mock endpoints from environment configuration
 * @returns Array of mock endpoint patterns
 */
export function getMockEndpointsList(): string[] {
  return currentEnv.mockEndpoints || [];
}

/**
 * Checks if mock functionality is enabled and configured
 * @returns True if mock API is properly configured
 */
export function isMockEnabled(): boolean {
  return !!currentEnv.mockApiUrl;
}

/**
 * Gets the mock base URL from environment configuration
 * @returns The mock API base URL or null if not configured
 */
export function getMockBaseUrl(): string | null {
  return currentEnv.mockApiUrl || null;
}

/**
 * Determines the appropriate HTTP status code for a simulated error
 * @param endpoint - The API endpoint being called
 * @returns HTTP status code for error simulation
 */
export function getSimulatedErrorStatus(endpoint: string): number {
  // Common error status codes for different scenarios
  const errorCodes = [400, 401, 403, 404, 408, 429, 500, 502, 503, 504];

  // Weighted selection - some errors are more common than others
  const weights = [
    5, // 400 Bad Request
    10, // 401 Unauthorized
    5, // 403 Forbidden
    15, // 404 Not Found (most common)
    5, // 408 Request Timeout
    10, // 429 Too Many Requests
    15, // 500 Internal Server Error (most common)
    10, // 502 Bad Gateway
    15, // 503 Service Unavailable (most common)
    10, // 504 Gateway Timeout
  ];

  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  let random = Math.random() * totalWeight;

  for (let i = 0; i < errorCodes.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return errorCodes[i];
    }
  }

  return 500; // Fallback to Internal Server Error
}

/**
 * Generates a mock error response with realistic error message
 * @param status - HTTP status code
 * @param endpoint - The API endpoint
 * @returns Mock error response object
 */
export function generateMockErrorResponse(status: number, endpoint: string) {
  const errorMessages: Record<number, string> = {
    400: 'Bad Request: The request is invalid or malformed',
    401: 'Unauthorized: Authentication is required to access this resource',
    403: 'Forbidden: You do not have permission to access this resource',
    404: `Not Found: The endpoint ${endpoint} does not exist`,
    408: 'Request Timeout: The server took too long to respond',
    429: 'Too Many Requests: Rate limit exceeded. Please try again later',
    500: 'Internal Server Error: An unexpected error occurred on the server',
    502: 'Bad Gateway: The server received an invalid response',
    503: 'Service Unavailable: The server is temporarily unavailable',
    504: 'Gateway Timeout: The server took too long to respond',
  };

  const message = errorMessages[status] || 'Unknown Error: An unexpected error occurred';

  return {
    errorMessage: message,
    error: message.replace(/^(.+?):\s*/, ''), // Remove the prefix part
    status,
    timestamp: new Date().toISOString(),
    correlationId: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`,
  };
}

/**
 * Type guard to check if a value is a valid error rate (0-100)
 * @param value - Value to check
 * @returns True if valid error rate
 */
export function isValidErrorRate(value: unknown): value is number {
  return typeof value === 'number' && value >= 0 && value <= 100;
}

/**
 * Type guard to check if a value is a valid delay (>= 0)
 * @param value - Value to check
 * @returns True if valid delay
 */
export function isValidDelay(value: unknown): value is number {
  return typeof value === 'number' && value >= 0;
}

/**
 * Normalizes an endpoint URL for consistent matching
 * @param endpoint - The endpoint to normalize
 * @returns Normalized endpoint
 */
export function normalizeEndpoint(endpoint: string): string {
  // Remove leading/trailing slashes and ensure consistent format
  return endpoint.replace(/^\/+|\/+$/g, '');
}