import { ApiError as ApiErrorInterface, ApiResponse, ApiRequestConfig } from '@/types/api';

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
    if (this.status >= 500 && this.status <= 599) return true;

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

    const message =
      typeof error === 'object' && error !== null && 'message' in error ? (error as { message: string }).message : 'An unexpected error occurred';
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
