import {ApiError as ApiErrorInterface, ApiRequestConfig, ApiResponse} from '@/types/api';

export class ApiError extends Error implements ApiErrorInterface {
  public name = 'ApiError' as const;
  public status?: number;
  public statusText?: string;
  public code?: string;
  public config?: ApiRequestConfig;
  public request?: ApiErrorInterface['request'];
  public response?: ApiResponse;
  public correlationId?: string;
  public isRetryable?: boolean;
  public retryCount?: number;
  public timestamp?: number;

  constructor(
    message: string,
    status?: number,
    statusText?: string,
    config?: ApiRequestConfig,
    request?: unknown,
    response?: ApiResponse
  ) {
    super(message);
    this.status = status;
    this.statusText = statusText;
    this.config = config;
    this.request = request as ApiErrorInterface['request'];
    this.response = response;
    this.timestamp = Date.now();

    if (response?.headers) {
      this.correlationId = response.headers['x-correlation-id'] || response.headers['X-Correlation-ID'];
    }

    this.isRetryable = this.checkIfRetryable();

    Object.setPrototypeOf(this, ApiError.prototype);
  }

  private checkIfRetryable(): boolean {
    if (!this.status) return true;
    if (this.status === 502 || this.status === 503 || this.status === 504 || this.status === 429) {
      return true;
    }

    return false;
  }

  public toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      statusText: this.statusText,
      code: this.code,
      correlationId: this.correlationId,
      isRetryable: this.isRetryable,
      retryCount: this.retryCount,
      timestamp: this.timestamp,
      config: this.config,
      response: {
        data: this.response?.data,
        status: this.response?.status,
        headers: this.response?.headers,
      },
      stack: this.stack,
    };
  }

  /**
   * Extracts error message from API response data
   * Prioritizes original error message over response data fields
   */
  private static extractErrorMessage(error: unknown, response?: ApiResponse): string {
    // First, try to get the original error message
    const originalMessage = typeof error === 'object' && error !== null && 'message' in error
      ? (error as { message: string }).message
      : null;

    if (originalMessage && originalMessage.trim()) {
      return originalMessage.trim();
    }

    // If no original message, try to extract from response data
    if (response?.data) {
      const responseData = response.data;

      // Check for errorMessage field (case-sensitive)
      if (typeof responseData === 'object' && responseData !== null) {
        const data = responseData as Record<string, unknown>;

        // Priority order: errorMessage, message, error
        if (typeof data.errorMessage === 'string' && data.errorMessage.trim()) {
          return data.errorMessage.trim();
        }

        if (typeof data.message === 'string' && data.message.trim()) {
          return data.message.trim();
        }

        if (typeof data.error === 'string' && data.error.trim()) {
          return data.error.trim();
        }
      }

      // If response data is a string, use it directly
      if (typeof responseData === 'string' && responseData.trim()) {
        return responseData.trim();
      }
    }

    // Final fallback
    return 'An unexpected error occurred';
  }

  /**
   * Creates an ApiError instance from a generic error object.
   * This is useful for handling errors from underlying libraries like axios or fetch.
   */
  public static create(error: unknown, config?: ApiRequestConfig): ApiError {
    if (error instanceof ApiError) {
      return error;
    }

    let response: ApiResponse | undefined;
    if (typeof error === 'object' && error !== null && 'response' in error) {
      const errWithResponse = error as { response: { data: unknown; status: number; statusText: string; headers: Record<string, string>; config?: ApiRequestConfig } };
      response = {
        data: errWithResponse.response.data,
        status: errWithResponse.response.status,
        statusText: errWithResponse.response.statusText,
        headers: errWithResponse.response.headers,
        config: errWithResponse.response.config || undefined,
      };
    }

    // Extract the proper error message using the new method
    const message = this.extractErrorMessage(error, response);
    const status = response?.status;
    const statusText = response?.statusText;
    const request =
      typeof error === 'object' && error !== null && 'request' in error ? (error as { request: unknown }).request : undefined;

    const apiError = new ApiError(message, status, statusText, config, request, response);

    if (typeof error === 'object' && error !== null && 'code' in error) {
      apiError.code = (error as { code: string }).code;
    }

    return apiError;
  }
}
