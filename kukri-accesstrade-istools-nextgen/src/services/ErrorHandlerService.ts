import {
  ErrorType,
  ErrorSeverity,
  ErrorContext,
  ErrorHandlerOptions,
  FormattedError,
  RecoveryAction,
  ErrorCodes,
} from '@/types/error';
import { ApiError } from '@/lib/api-error';
import {
  ServiceError,
  ValidationError,
  NetworkError,
  BusinessLogicError,
  BusinessRuleType,
} from '@/lib/errors';
import {
  getHttpStatusMessage,
  DEFAULT_ERROR_MESSAGE,
  ERROR_LOG_CATEGORIES,
} from '@/constants/errors';

/**
 * ErrorHandlerService - Centralized error handling service
 *
 * Provides comprehensive error handling capabilities including:
 * - Error classification and categorization
 * - User-friendly error formatting
 * - Context tracking and metadata
 * - Centralized logging
 * - Recovery strategies
 * - Error reporting
 */
export class ErrorHandlerService {
  private isDevelopment: boolean;
  private errorLog: Array<{
    error: ServiceError;
    timestamp: number;
    context?: ErrorContext;
  }> = [];
  private maxLogSize = 100;

  constructor() {
    this.isDevelopment = process.env.NODE_ENV === 'development';
  }

  /**
   * Main error handling method
   * Handles any error, classifies it, logs it, and returns a ServiceError
   *
   * @param error - The error to handle
   * @param options - Error handling options
   * @returns ServiceError instance
   */
  public handleError(
    error: unknown,
    options: ErrorHandlerOptions = {}
  ): ServiceError {
    // Classify the error
    let serviceError = this.classifyError(error, options.context);

    // Add additional context if provided
    if (options.context && serviceError.context) {
      // Create a new ServiceError with merged context since context is readonly
      serviceError = new ServiceError(serviceError.message, {
        type: serviceError.type,
        severity: serviceError.severity,
        userMessage: serviceError.userMessage,
        code: serviceError.code,
        statusCode: serviceError.statusCode,
        recoverable: serviceError.recoverable,
        recoveryStrategy: serviceError.recoveryStrategy,
        context: {
          ...serviceError.context,
          ...options.context,
        },
        originalError: serviceError.originalError,
      });
    }

    // Override recovery strategy if provided
    if (options.recoveryStrategy) {
      // Create a new ServiceError with updated recovery strategy since it's readonly
      serviceError = new ServiceError(serviceError.message, {
        type: serviceError.type,
        severity: serviceError.severity,
        userMessage: serviceError.userMessage,
        code: serviceError.code,
        statusCode: serviceError.statusCode,
        recoverable: serviceError.recoverable,
        recoveryStrategy: options.recoveryStrategy,
        context: serviceError.context,
        originalError: serviceError.originalError,
      });
    }

    // Log the error if enabled (default true)
    if (options.log !== false) {
      this.logError(serviceError, options.context);
    }

    // Report to external service if enabled
    if (options.report) {
      this.reportError(serviceError);
    }

    // Add to error log
    this.addToErrorLog(serviceError, options.context);

    return serviceError;
  }

  /**
   * Classifies an unknown error into appropriate ServiceError type
   *
   * @param error - The error to classify
   * @param context - Additional context
   * @returns Classified ServiceError
   */
  public classifyError(error: unknown, context?: ErrorContext): ServiceError {
    // Already a ServiceError, return as is
    if (error instanceof ServiceError) {
      return error;
    }

    // ApiError from our API service
    if (error instanceof ApiError) {
      return this.classifyApiError(error, context);
    }

    // Standard Error
    if (error instanceof Error) {
      return this.classifyStandardError(error, context);
    }

    // String error
    if (typeof error === 'string') {
      return new ServiceError(error, {
        type: ErrorType.UNKNOWN,
        severity: ErrorSeverity.ERROR,
        userMessage: error,
        context,
      });
    }

    // Unknown error type
    return new ServiceError('An unexpected error occurred', {
      type: ErrorType.UNKNOWN,
      severity: ErrorSeverity.ERROR,
      userMessage: DEFAULT_ERROR_MESSAGE,
      context,
      originalError: error instanceof Error ? error : undefined,
    });
  }

  /**
   * Extracts error message from API response data
   * Prioritizes 'errorMessage' field from API response over generic error message
   */
  private extractApiErrorMessage(error: ApiError): string {
    if (error.response?.data) {
      const responseData = error.response.data;

      if (typeof responseData === 'object' && responseData !== null) {
        const data = responseData as Record<string, unknown>;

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

      if (typeof responseData === 'string' && responseData.trim()) {
        return responseData.trim();
      }
    }

    return error.message || 'An unexpected error occurred';
  }

  /**
   * Classifies an ApiError into appropriate error type
   */
  private classifyApiError(error: ApiError, context?: ErrorContext): ServiceError {
    const statusCode = error.status;
    const extractedMessage = this.extractApiErrorMessage(error);

    if (!statusCode || (statusCode >= 500 && statusCode <= 599)) {
      return NetworkError.fromApiError(error, { context });
    }

    // Authentication errors
    if (statusCode === 401) {
      return new ServiceError(extractedMessage, {
        type: ErrorType.AUTHENTICATION,
        severity: ErrorSeverity.ERROR,
        userMessage: extractedMessage, // Use extracted API error message
        code: ErrorCodes.AUTHENTICATION_ERROR,
        statusCode: 401,
        recoverable: false,
        recoveryStrategy: {
          action: RecoveryAction.REDIRECT,
          description: 'Redirect to sign in',
          automatic: true,
        },
        context: {
          ...context,
          correlationId: error.correlationId,
        },
        originalError: error,
      });
    }

    // Authorization errors
    if (statusCode === 403) {
      return new ServiceError(extractedMessage, {
        type: ErrorType.AUTHORIZATION,
        severity: ErrorSeverity.WARNING,
        userMessage: extractedMessage, // Use extracted API error message
        code: ErrorCodes.AUTHORIZATION_ERROR,
        statusCode: 403,
        recoverable: false,
        context: {
          ...context,
          correlationId: error.correlationId,
        },
        originalError: error,
      });
    }

    // Not found errors
    if (statusCode === 404) {
      return new BusinessLogicError(extractedMessage, {
        ruleType: BusinessRuleType.NOT_FOUND,
        code: ErrorCodes.NOT_FOUND,
        statusCode: 404,
        userMessage: extractedMessage,
        context: {
          ...context,
          correlationId: error.correlationId,
        },
        originalError: error,
      });
    }

    // Conflict errors
    if (statusCode === 409) {
      return new BusinessLogicError(extractedMessage, {
        ruleType: BusinessRuleType.CONFLICT,
        code: ErrorCodes.CONFLICT,
        statusCode: 409,
        userMessage: extractedMessage,
        context: {
          ...context,
          correlationId: error.correlationId,
        },
        originalError: error,
      });
    }

    // Validation errors
    if (statusCode === 422 || statusCode === 400) {
      return new ValidationError(
        extractedMessage,
        [],
        {
          userMessage: extractedMessage,
          code: ErrorCodes.VALIDATION_ERROR,
          context: {
            ...context,
            correlationId: error.correlationId,
          },
          originalError: error,
        }
      );
    }

    // Rate limit errors
    if (statusCode === 429) {
      return new ServiceError(extractedMessage, {
        type: ErrorType.RATE_LIMIT,
        severity: ErrorSeverity.WARNING,
        userMessage: extractedMessage, // Use extracted API error message
        code: ErrorCodes.RATE_LIMIT,
        statusCode: 429,
        recoverable: true,
        recoveryStrategy: ServiceError.createRetryStrategy(
          'Wait and retry',
          3,
          5000
        ),
        context: {
          ...context,
          correlationId: error.correlationId,
        },
        originalError: error,
      });
    }

    // Default to network error for other status codes
    return NetworkError.fromApiError(error, { context });
  }

  /**
   * Classifies a standard Error into appropriate error type
   */
  private classifyStandardError(error: Error, context?: ErrorContext): ServiceError {
    const message = error.message.toLowerCase();

    // Network-related errors
    if (
      message.includes('network') ||
      message.includes('connection') ||
      message.includes('timeout') ||
      message.includes('fetch')
    ) {
      return new NetworkError(error.message, {
        userMessage: 'Network error occurred. Please check your connection.',
        context,
        originalError: error,
      });
    }

    // Validation-related errors
    if (
      message.includes('invalid') ||
      message.includes('validation') ||
      message.includes('required')
    ) {
      return new ValidationError(error.message, [], {
        userMessage: error.message,
        context,
        originalError: error,
      });
    }

    // Default to service error
    return new ServiceError(error.message, {
      type: ErrorType.SERVICE,
      severity: ErrorSeverity.ERROR,
      userMessage: DEFAULT_ERROR_MESSAGE,
      context,
      originalError: error,
    });
  }

  /**
   * Formats an error for display to users
   *
   * @param error - The error to format
   * @param includeDetails - Whether to include technical details (dev only)
   * @returns Formatted error object
   */
  public formatErrorForUser(
    error: unknown,
    includeDetails: boolean = this.isDevelopment
  ): FormattedError {
    const serviceError = error instanceof ServiceError
      ? error
      : this.classifyError(error);

    return serviceError.toFormattedError(includeDetails);
  }

  /**
   * Gets a user-friendly error message from any error
   * Handles RTK Query errors, ServiceError, ApiError, and standard errors
   *
   * @param error - The error to get message from
   * @returns User-friendly error message
   */
  public getUserMessage(error: unknown): string {
    if (error instanceof ServiceError) {
      return error.userMessage;
    }

    if (error instanceof ApiError) {
      // Use extractApiErrorMessage for ApiError to get the actual API error message
      return this.extractApiErrorMessage(error);
    }

    // Handle RTK Query error structure: { status, data: { errorMessage, message, error } }
    if (error && typeof error === 'object' && 'data' in error && error.data) {
      // Handle data as object
      if (typeof error.data === 'object' && error.data !== null) {
        const data = error.data as Record<string, unknown>;
        
        // Priority order: errorMessage > message > error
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
      
      // Handle data as string
      if (typeof error.data === 'string' && error.data.trim()) {
        return error.data.trim();
      }
    }

    if (error instanceof Error) {
      return error.message || DEFAULT_ERROR_MESSAGE;
    }

    if (typeof error === 'string') {
      return error;
    }

    return DEFAULT_ERROR_MESSAGE;
  }

  /**
   * Determines if an error should be retried
   *
   * @param error - The error to check
   * @returns Whether the error is retryable
   */
  public shouldRetry(error: unknown): boolean {
    if (error instanceof ServiceError) {
      return error.recoverable &&
             error.recoveryStrategy?.action === RecoveryAction.RETRY;
    }

    if (error instanceof ApiError) {
      return error.isRetryable ?? false;
    }

    return false;
  }

  /**
   * Logs an error with appropriate context
   *
   * @param error - The error to log
   * @param context - Additional context
   */
  public logError(error: ServiceError, context?: ErrorContext): void {
    const logCategory = this.getLogCategory(error.type);
    const logLevel = this.getLogLevel(error.severity);

    const logData = {
      category: logCategory,
      type: error.type,
      severity: error.severity,
      message: error.message,
      userMessage: error.userMessage,
      code: error.code,
      statusCode: error.statusCode,
      context: error.context || context,
      timestamp: error.timestamp,
      correlationId: error.context?.correlationId,
    };

    // Log to console based on severity
    switch (logLevel) {
      case 'error':
        console.error(`[${logCategory}] ${error.message}`, logData);
        if (error.stack) {
          console.error('Stack trace:', error.stack);
        }
        break;
      case 'warn':
        console.warn(`[${logCategory}] ${error.message}`, logData);
        break;
      case 'info':
        console.info(`[${logCategory}] ${error.message}`, logData);
        break;
      case 'debug':
      default:
        console.log(`[${logCategory}] ${error.message}`, logData);
        break;
    }

    // Log original error if present
    if (error.originalError) {
      console.error('Original error:', error.originalError);
    }
  }

  /**
   * Reports an error to external error tracking service
   * (Placeholder for integration with services like Sentry, Rollbar, etc.)
   *
   * @param error - The error to report
   */
  private reportError(error: ServiceError): void {
    // Only report critical and error severity in production
    if (
      !this.isDevelopment &&
      (error.severity === ErrorSeverity.ERROR ||
        error.severity === ErrorSeverity.CRITICAL)
    ) {
      // TODO: Integrate with external error tracking service
      // Example: Sentry.captureException(error);
      console.info('Error reported:', error.toJSON());
    }
  }

  /**
   * Adds error to internal error log
   */
  private addToErrorLog(error: ServiceError, context?: ErrorContext): void {
    this.errorLog.push({
      error,
      timestamp: Date.now(),
      context,
    });

    // Maintain log size limit
    if (this.errorLog.length > this.maxLogSize) {
      this.errorLog = this.errorLog.slice(-this.maxLogSize);
    }
  }

  /**
   * Gets log category based on error type
   */
  private getLogCategory(errorType: ErrorType): string {
    switch (errorType) {
      case ErrorType.NETWORK:
        return ERROR_LOG_CATEGORIES.NETWORK;
      case ErrorType.VALIDATION:
        return ERROR_LOG_CATEGORIES.VALIDATION;
      case ErrorType.BUSINESS_LOGIC:
        return ERROR_LOG_CATEGORIES.BUSINESS_LOGIC;
      case ErrorType.SERVICE:
        return ERROR_LOG_CATEGORIES.SERVICE;
      default:
        return ERROR_LOG_CATEGORIES.UNKNOWN;
    }
  }

  /**
   * Gets log level based on error severity
   */
  private getLogLevel(severity: ErrorSeverity): 'error' | 'warn' | 'info' | 'debug' {
    switch (severity) {
      case ErrorSeverity.CRITICAL:
      case ErrorSeverity.ERROR:
        return 'error';
      case ErrorSeverity.WARNING:
        return 'warn';
      case ErrorSeverity.INFO:
        return 'info';
      default:
        return 'debug';
    }
  }

  /**
   * Gets recent error log entries
   *
   * @param limit - Maximum number of entries to return
   * @returns Array of recent error log entries
   */
  public getErrorLog(limit: number = 50): typeof this.errorLog {
    return this.errorLog.slice(-limit);
  }

  /**
   * Clears the error log
   */
  public clearErrorLog(): void {
    this.errorLog = [];
  }

  /**
   * Gets error statistics
   */
  public getErrorStats(): {
    total: number;
    byType: Record<string, number>;
    bySeverity: Record<string, number>;
  } {
    const stats = {
      total: this.errorLog.length,
      byType: {} as Record<string, number>,
      bySeverity: {} as Record<string, number>,
    };

    this.errorLog.forEach(({ error }) => {
      stats.byType[error.type] = (stats.byType[error.type] || 0) + 1;
      stats.bySeverity[error.severity] = (stats.bySeverity[error.severity] || 0) + 1;
    });

    return stats;
  }
}

// Export singleton instance
export const errorHandlerService = new ErrorHandlerService();
