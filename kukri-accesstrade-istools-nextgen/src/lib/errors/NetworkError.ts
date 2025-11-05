import { ServiceError } from './ServiceError';
import { ErrorType, ErrorSeverity, ErrorContext, RecoveryAction } from '@/types/error';
import { ApiError } from '@/lib/api-error';

/**
 * Network error types for categorizing network failures
 */
export enum NetworkErrorType {
  /** Connection refused or failed to establish */
  CONNECTION_FAILED = 'CONNECTION_FAILED',
  /** Request timeout */
  TIMEOUT = 'TIMEOUT',
  /** DNS resolution failure */
  DNS_ERROR = 'DNS_ERROR',
  /** Network unreachable */
  NETWORK_UNREACHABLE = 'NETWORK_UNREACHABLE',
  /** SSL/TLS certificate error */
  SSL_ERROR = 'SSL_ERROR',
  /** Request aborted by client */
  ABORTED = 'ABORTED',
  /** General network error */
  GENERAL = 'GENERAL',
}

/**
 * NetworkError class for network and connectivity failures
 * Extends ServiceError with network-specific error information
 */
export class NetworkError extends ServiceError {
  public readonly name = 'NetworkError';
  public readonly networkErrorType: NetworkErrorType;
  public readonly url?: string;
  public readonly method?: string;
  public readonly retryable: boolean;

  constructor(
    message: string,
    options: {
      networkErrorType?: NetworkErrorType;
      userMessage?: string;
      code?: string;
      statusCode?: number;
      url?: string;
      method?: string;
      retryable?: boolean;
      context?: ErrorContext;
      originalError?: Error;
    } = {}
  ) {
    const retryable = options.retryable ?? true;

    super(message, {
      type: ErrorType.NETWORK,
      severity: ErrorSeverity.ERROR,
      userMessage:
        options.userMessage ||
        NetworkError.getDefaultUserMessage(options.networkErrorType),
      code: options.code || 'NETWORK_ERROR',
      statusCode: options.statusCode,
      recoverable: retryable,
      recoveryStrategy: retryable
        ? ServiceError.createRetryStrategy('Retry the request', 3, 2000)
        : undefined,
      context: options.context,
      originalError: options.originalError,
    });

    this.networkErrorType = options.networkErrorType || NetworkErrorType.GENERAL;
    this.url = options.url;
    this.method = options.method;
    this.retryable = retryable;

    Object.setPrototypeOf(this, NetworkError.prototype);
  }

  /**
   * Gets default user message based on network error type
   */
  private static getDefaultUserMessage(networkErrorType?: NetworkErrorType): string {
    switch (networkErrorType) {
      case NetworkErrorType.CONNECTION_FAILED:
        return 'Unable to connect to the server. Please check your internet connection.';
      case NetworkErrorType.TIMEOUT:
        return 'The request took too long to complete. Please try again.';
      case NetworkErrorType.DNS_ERROR:
        return 'Unable to reach the server. Please check your internet connection.';
      case NetworkErrorType.NETWORK_UNREACHABLE:
        return 'Network is unreachable. Please check your internet connection.';
      case NetworkErrorType.SSL_ERROR:
        return 'Secure connection failed. Please try again later.';
      case NetworkErrorType.ABORTED:
        return 'The request was cancelled.';
      default:
        return 'A network error occurred. Please check your connection and try again.';
    }
  }

  /**
   * Creates a NetworkError from an ApiError
   */
  public static fromApiError(
    apiError: ApiError,
    options?: {
      context?: ErrorContext;
    }
  ): NetworkError {
    const networkErrorType = NetworkError.getNetworkErrorType(apiError);
    const retryable = apiError.isRetryable ?? NetworkError.isRetryableStatusCode(apiError.status);

    return new NetworkError(apiError.message, {
      networkErrorType,
      statusCode: apiError.status,
      url: apiError.config?.url,
      method: apiError.config?.method,
      retryable,
      code: apiError.code || 'NETWORK_ERROR',
      context: {
        ...options?.context,
        correlationId: apiError.correlationId,
        requestDetails: apiError.config
          ? {
              method: apiError.config.method,
              url: apiError.config.url,
              params: apiError.config.params,
            }
          : undefined,
      },
      originalError: apiError,
    });
  }

  /**
   * Determines network error type from ApiError
   */
  private static getNetworkErrorType(apiError: ApiError): NetworkErrorType {
    if (apiError.code === 'ECONNREFUSED' || apiError.code === 'ECONNRESET') {
      return NetworkErrorType.CONNECTION_FAILED;
    }
    if (apiError.code === 'ETIMEDOUT' || apiError.message.includes('timeout')) {
      return NetworkErrorType.TIMEOUT;
    }
    if (apiError.code === 'ENOTFOUND') {
      return NetworkErrorType.DNS_ERROR;
    }
    if (apiError.code === 'ENETUNREACH') {
      return NetworkErrorType.NETWORK_UNREACHABLE;
    }
    if (apiError.code === 'CERT_' || apiError.message.includes('certificate')) {
      return NetworkErrorType.SSL_ERROR;
    }
    if (apiError.code === 'ECONNABORTED' || apiError.message.includes('abort')) {
      return NetworkErrorType.ABORTED;
    }
    return NetworkErrorType.GENERAL;
  }

  /**
   * Creates a NetworkError for connection failure
   */
  public static connectionFailed(
    url: string,
    method?: string,
    context?: ErrorContext
  ): NetworkError {
    return new NetworkError('Failed to connect to server', {
      networkErrorType: NetworkErrorType.CONNECTION_FAILED,
      url,
      method,
      retryable: true,
      context,
    });
  }

  /**
   * Creates a NetworkError for timeout
   */
  public static timeout(
    url: string,
    method?: string,
    timeoutMs?: number,
    context?: ErrorContext
  ): NetworkError {
    const message = timeoutMs
      ? `Request timeout after ${timeoutMs}ms`
      : 'Request timeout';

    return new NetworkError(message, {
      networkErrorType: NetworkErrorType.TIMEOUT,
      url,
      method,
      retryable: true,
      context,
    });
  }

  /**
   * Creates a NetworkError for aborted request
   */
  public static aborted(url: string, method?: string, context?: ErrorContext): NetworkError {
    return new NetworkError('Request was aborted', {
      networkErrorType: NetworkErrorType.ABORTED,
      url,
      method,
      retryable: false,
      context,
    });
  }

  /**
   * Creates a NetworkError for DNS failure
   */
  public static dnsError(url: string, context?: ErrorContext): NetworkError {
    return new NetworkError('DNS resolution failed', {
      networkErrorType: NetworkErrorType.DNS_ERROR,
      url,
      retryable: true,
      context,
    });
  }

  /**
   * Determines if a status code is retryable
   */
  private static isRetryableStatusCode(statusCode?: number): boolean {
    if (!statusCode) return true;

    // Server errors (5xx) are generally retryable
    if (statusCode >= 500 && statusCode <= 599) return true;

    // Too Many Requests is retryable
    if (statusCode === 429) return true;

    // Request Timeout is retryable
    if (statusCode === 408) return true;

    // Client errors (4xx except above) are generally not retryable
    return false;
  }

  /**
   * Serializes network error to JSON including network-specific fields
   */
  public toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      networkErrorType: this.networkErrorType,
      url: this.url,
      method: this.method,
      retryable: this.retryable,
    };
  }
}
