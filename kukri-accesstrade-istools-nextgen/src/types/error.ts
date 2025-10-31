/**
 * Error type classifications for categorizing different kinds of errors
 */
export enum ErrorType {
  /** Validation errors - invalid input, missing required fields, etc. */
  VALIDATION = 'VALIDATION',
  /** Network errors - connection failures, timeouts, DNS errors, etc. */
  NETWORK = 'NETWORK',
  /** Business logic errors - rule violations, invalid operations, etc. */
  BUSINESS_LOGIC = 'BUSINESS_LOGIC',
  /** Service errors - internal service failures, dependencies down, etc. */
  SERVICE = 'SERVICE',
  /** Authentication errors - invalid credentials, expired tokens, etc. */
  AUTHENTICATION = 'AUTHENTICATION',
  /** Authorization errors - insufficient permissions, forbidden access, etc. */
  AUTHORIZATION = 'AUTHORIZATION',
  /** Not found errors - resource not found, endpoint not found, etc. */
  NOT_FOUND = 'NOT_FOUND',
  /** Conflict errors - duplicate resources, concurrent modifications, etc. */
  CONFLICT = 'CONFLICT',
  /** Rate limit errors - too many requests, quota exceeded, etc. */
  RATE_LIMIT = 'RATE_LIMIT',
  /** Unknown errors - unexpected errors that don't fit other categories */
  UNKNOWN = 'UNKNOWN',
}

/**
 * Error code constants for consistent error identification
 */
export const ErrorCodes = {
  /** Authentication related error codes */
  AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
  /** Authorization related error codes */
  AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
  /** Not found error codes */
  NOT_FOUND: 'NOT_FOUND',
  /** Validation error codes */
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  /** Conflict error codes */
  CONFLICT: 'CONFLICT',
  /** Rate limit error codes */
  RATE_LIMIT: 'RATE_LIMIT',
  /** Network error codes */
  NETWORK_ERROR: 'NETWORK_ERROR',
  /** Service error codes */
  SERVICE_ERROR: 'SERVICE_ERROR',
  /** Unknown error codes */
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

/**
 * Error severity levels for prioritizing and handling errors
 */
export enum ErrorSeverity {
  /** Informational - non-critical information, can be safely ignored */
  INFO = 'INFO',
  /** Warning - potential issues that don't prevent operation */
  WARNING = 'WARNING',
  /** Error - operation failed but system is stable */
  ERROR = 'ERROR',
  /** Critical - system stability affected, immediate attention required */
  CRITICAL = 'CRITICAL',
}

/**
 * Recovery action types for error recovery strategies
 */
export enum RecoveryAction {
  /** Retry the operation */
  RETRY = 'RETRY',
  /** Refresh data from server */
  REFRESH = 'REFRESH',
  /** Rollback to previous state */
  ROLLBACK = 'ROLLBACK',
  /** Use fallback/cached data */
  FALLBACK = 'FALLBACK',
  /** Redirect user to different page */
  REDIRECT = 'REDIRECT',
  /** Show user a manual action prompt */
  MANUAL = 'MANUAL',
  /** No recovery possible */
  NONE = 'NONE',
}

/**
 * Error context interface for tracking error metadata
 */
export interface ErrorContext {
  /** Operation that was being performed when error occurred */
  operation?: string;
  /** Service or component where error originated */
  service?: string;
  /** User ID or identifier */
  userId?: string;
  /** Request correlation ID for tracing */
  correlationId?: string;
  /** Additional metadata about the error */
  metadata?: Record<string, unknown>;
  /** HTTP request details if applicable */
  requestDetails?: {
    method?: string;
    url?: string;
    params?: Record<string, unknown>;
    body?: unknown;
  };
  /** Timestamp when error occurred */
  timestamp?: number;
}

/**
 * Error recovery strategy interface
 */
export interface ErrorRecoveryStrategy {
  /** Type of recovery action to perform */
  action: RecoveryAction;
  /** Description of recovery action for user */
  description: string;
  /** Whether recovery can be attempted automatically */
  automatic: boolean;
  /** Maximum number of retry attempts (for RETRY action) */
  maxRetries?: number;
  /** Delay between retry attempts in milliseconds */
  retryDelay?: number;
  /** Function to execute for recovery */
  execute?: () => Promise<void> | void;
}

/**
 * Base error information interface
 */
export interface ErrorInfo {
  /** Error type classification */
  type: ErrorType;
  /** Error severity level */
  severity: ErrorSeverity;
  /** Technical error message for developers */
  errorMessage: string;
  /** User-friendly error message */
  userMessage: string;
  /** Error code for identification */
  code?: string;
  /** HTTP status code if applicable */
  statusCode?: number;
  /** Whether this error can be recovered from */
  recoverable: boolean;
  /** Recovery strategy for this error */
  recoveryStrategy?: ErrorRecoveryStrategy;
  /** Error context and metadata */
  context?: ErrorContext;
  /** Original error if this is a wrapped error */
  originalError?: Error;
  /** Stack trace */
  stack?: string;
  /** Timestamp when error was created */
  timestamp: number;
}

/**
 * Formatted error response for API/UI consumption
 */
export interface FormattedError {
  /** User-friendly error message */
  message: string;
  /** Error code */
  code?: string;
  /** Error type */
  type: ErrorType;
  /** Severity level */
  severity: ErrorSeverity;
  /** Whether error is recoverable */
  recoverable: boolean;
  /** Suggested recovery action */
  recoveryAction?: RecoveryAction;
  /** Recovery description for user */
  recoveryDescription?: string;
  /** Additional details for debugging (only in development) */
  details?: {
    technicalMessage?: string;
    stack?: string;
    context?: ErrorContext;
  };
}

/**
 * User-friendly error messages mapped by error type
 */
export interface ErrorMessageMap {
  [key: string]: {
    message: string;
    recoveryDescription?: string;
  };
}

/**
 * Error handler options for customizing error handling behavior
 */
export interface ErrorHandlerOptions {
  /** Whether to log the error */
  log?: boolean;
  /** Whether to report error to external service */
  report?: boolean;
  /** Whether to show user notification */
  notify?: boolean;
  /** Custom recovery strategy */
  recoveryStrategy?: ErrorRecoveryStrategy;
  /** Additional context to attach */
  context?: Partial<ErrorContext>;
}
