import {
  ErrorType,
  ErrorSeverity,
  ErrorContext,
  ErrorRecoveryStrategy,
  ErrorInfo,
  FormattedError,
  RecoveryAction,
} from '@/types/error';

/**
 * Base ServiceError class that all custom errors extend from
 * Provides comprehensive error tracking, context, and recovery mechanisms
 */
export class ServiceError extends Error implements ErrorInfo {
  public readonly name: string = 'ServiceError';
  public readonly type: ErrorType;
  public readonly severity: ErrorSeverity;
  public readonly errorMessage: string;
  public readonly userMessage: string;
  public readonly code?: string;
  public readonly statusCode?: number;
  public readonly recoverable: boolean;
  public readonly recoveryStrategy?: ErrorRecoveryStrategy;
  public readonly context?: ErrorContext;
  public readonly originalError?: Error;
  public readonly timestamp: number;

  constructor(
    message: string,
    options: {
      type?: ErrorType;
      severity?: ErrorSeverity;
      userMessage?: string;
      code?: string;
      statusCode?: number;
      recoverable?: boolean;
      recoveryStrategy?: ErrorRecoveryStrategy;
      context?: ErrorContext;
      originalError?: Error;
    } = {}
  ) {
    super(message);

    this.type = options.type || ErrorType.SERVICE;
    this.severity = options.severity || ErrorSeverity.ERROR;
    this.errorMessage = message; // Technical message for developers
    this.userMessage = options.userMessage || 'An unexpected error occurred. Please try again.';
    this.code = options.code;
    this.statusCode = options.statusCode;
    this.recoverable = options.recoverable ?? true;
    this.recoveryStrategy = options.recoveryStrategy;
    this.context = options.context;
    this.originalError = options.originalError;
    this.timestamp = Date.now();

    // Maintains proper stack trace for where our error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    // Set prototype explicitly for proper instanceof checks
    Object.setPrototypeOf(this, ServiceError.prototype);
  }

  /**
   * Formats the error for API/UI consumption
   * Includes user-friendly messages and recovery information
   */
  public toFormattedError(includeDetails: boolean = false): FormattedError {
    const formatted: FormattedError = {
      message: this.userMessage,
      code: this.code,
      type: this.type,
      severity: this.severity,
      recoverable: this.recoverable,
    };

    if (this.recoveryStrategy) {
      formatted.recoveryAction = this.recoveryStrategy.action;
      formatted.recoveryDescription = this.recoveryStrategy.description;
    }

    if (includeDetails) {
      formatted.details = {
        technicalMessage: this.errorMessage,
        stack: this.stack,
        context: this.context,
      };
    }

    return formatted;
  }

  /**
   * Serializes error to JSON for logging and reporting
   */
  public toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      type: this.type,
      severity: this.severity,
      message: this.message,
      errorMessage: this.errorMessage,
      userMessage: this.userMessage,
      code: this.code,
      statusCode: this.statusCode,
      recoverable: this.recoverable,
      recoveryStrategy: this.recoveryStrategy
        ? {
            action: this.recoveryStrategy.action,
            description: this.recoveryStrategy.description,
            automatic: this.recoveryStrategy.automatic,
          }
        : undefined,
      context: this.context,
      timestamp: this.timestamp,
      stack: this.stack,
      originalError: this.originalError
        ? {
            name: this.originalError.name,
            message: this.originalError.message,
            stack: this.originalError.stack,
          }
        : undefined,
    };
  }

  /**
   * Creates a ServiceError from an unknown error
   * Useful for normalizing errors from external libraries
   */
  public static fromError(
    error: unknown,
    options?: {
      type?: ErrorType;
      severity?: ErrorSeverity;
      userMessage?: string;
      code?: string;
      context?: ErrorContext;
    }
  ): ServiceError {
    if (error instanceof ServiceError) {
      return error;
    }

    let message = 'An unexpected error occurred';
    let originalError: Error | undefined;

    if (error instanceof Error) {
      message = error.message;
      originalError = error;
    } else if (typeof error === 'string') {
      message = error;
    } else if (error && typeof error === 'object') {
      message = (error as { message?: string }).message || message;
    }

    return new ServiceError(message, {
      ...options,
      originalError,
    });
  }

  /**
   * Creates a recovery strategy for retrying operations
   */
  public static createRetryStrategy(
    description: string = 'Retry the operation',
    maxRetries: number = 3,
    retryDelay: number = 1000,
    execute?: () => Promise<void> | void
  ): ErrorRecoveryStrategy {
    return {
      action: RecoveryAction.RETRY,
      description,
      automatic: false,
      maxRetries,
      retryDelay,
      execute,
    };
  }

  /**
   * Creates a recovery strategy for refreshing data
   */
  public static createRefreshStrategy(
    description: string = 'Refresh the data',
    execute?: () => Promise<void> | void
  ): ErrorRecoveryStrategy {
    return {
      action: RecoveryAction.REFRESH,
      description,
      automatic: false,
      execute,
    };
  }

  /**
   * Creates a recovery strategy for rollback
   */
  public static createRollbackStrategy(
    description: string = 'Undo the changes',
    execute?: () => Promise<void> | void
  ): ErrorRecoveryStrategy {
    return {
      action: RecoveryAction.ROLLBACK,
      description,
      automatic: true,
      execute,
    };
  }

  /**
   * Creates a recovery strategy for using fallback data
   */
  public static createFallbackStrategy(
    description: string = 'Use cached data',
    execute?: () => Promise<void> | void
  ): ErrorRecoveryStrategy {
    return {
      action: RecoveryAction.FALLBACK,
      description,
      automatic: true,
      execute,
    };
  }
}
