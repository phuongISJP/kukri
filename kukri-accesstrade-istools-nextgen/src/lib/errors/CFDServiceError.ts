import { ServiceError } from './ServiceError';
import { ErrorType, ErrorSeverity, ErrorContext, RecoveryAction } from '@/types/error';

/**
 * CFD operation types for categorizing CFD-specific errors
 */
export enum CFDOperationType {
  /** Fetching CFD configurations */
  FETCH_CONFIGURATIONS = 'FETCH_CONFIGURATIONS',
  /** Creating a new CFD configuration */
  CREATE_CONFIGURATION = 'CREATE_CONFIGURATION',
  /** Updating an existing CFD configuration */
  UPDATE_CONFIGURATION = 'UPDATE_CONFIGURATION',
  /** Toggling single configuration status */
  TOGGLE_STATUS = 'TOGGLE_STATUS',
  /** Bulk toggling configuration status */
  BULK_TOGGLE_STATUS = 'BULK_TOGGLE_STATUS',
  /** Validating CFD configuration */
  VALIDATE_CONFIGURATION = 'VALIDATE_CONFIGURATION',
  /** Transforming CFD data */
  TRANSFORM_DATA = 'TRANSFORM_DATA',
}

/**
 * CFDServiceError class for Click Flood Detection service errors
 * Extends ServiceError with CFD-specific error information
 */
export class CFDServiceError extends ServiceError {
  public readonly name = 'CFDServiceError';
  public readonly operation: CFDOperationType;
  public readonly configurationId?: number;
  public readonly configurationIds?: number[];

  constructor(
    message: string,
    operation: CFDOperationType,
    options?: {
      configurationId?: number;
      configurationIds?: number[];
      userMessage?: string;
      code?: string;
      statusCode?: number;
      severity?: ErrorSeverity;
      recoverable?: boolean;
      context?: ErrorContext;
      originalError?: Error;
    }
  ) {
    super(message, {
      type: ErrorType.SERVICE,
      severity: options?.severity || ErrorSeverity.ERROR,
      userMessage:
        options?.userMessage ||
        CFDServiceError.getDefaultUserMessage(operation),
      code: options?.code || `CFD_${operation}`,
      statusCode: options?.statusCode,
      recoverable: options?.recoverable ?? true,
      recoveryStrategy: CFDServiceError.getRecoveryStrategy(operation),
      context: {
        ...options?.context,
        service: 'CFDService',
        operation,
      },
      originalError: options?.originalError,
    });

    this.operation = operation;
    this.configurationId = options?.configurationId;
    this.configurationIds = options?.configurationIds;

    Object.setPrototypeOf(this, CFDServiceError.prototype);
  }

  /**
   * Gets default user message based on operation type
   */
  private static getDefaultUserMessage(operation: CFDOperationType): string {
    switch (operation) {
      case CFDOperationType.FETCH_CONFIGURATIONS:
        return 'Failed to load Click Flood Detection configurations. Please try again.';
      case CFDOperationType.CREATE_CONFIGURATION:
        return 'Failed to create Click Flood Detection configuration. Please check your input and try again.';
      case CFDOperationType.TOGGLE_STATUS:
        return 'Failed to change configuration status. Please try again.';
      case CFDOperationType.BULK_TOGGLE_STATUS:
        return 'Failed to update multiple configuration statuses. Please try again.';
      case CFDOperationType.VALIDATE_CONFIGURATION:
        return 'Configuration validation failed. Please check your input.';
      case CFDOperationType.TRANSFORM_DATA:
        return 'Failed to process configuration data. Please try again.';
      default:
        return 'An error occurred with Click Flood Detection. Please try again.';
    }
  }

  /**
   * Gets recovery strategy based on operation type
   */
  private static getRecoveryStrategy(operation: CFDOperationType) {
    switch (operation) {
      case CFDOperationType.FETCH_CONFIGURATIONS:
        return ServiceError.createRetryStrategy(
          'Retry loading configurations',
          3,
          2000
        );
      case CFDOperationType.CREATE_CONFIGURATION:
        return {
          action: RecoveryAction.MANUAL,
          description: 'Review your changes and try again',
          automatic: false,
        };
      case CFDOperationType.TOGGLE_STATUS:
      case CFDOperationType.BULK_TOGGLE_STATUS:
        return ServiceError.createRetryStrategy(
          'Retry status update',
          2,
          1500
        );
      case CFDOperationType.VALIDATE_CONFIGURATION:
        return {
          action: RecoveryAction.MANUAL,
          description: 'Correct the validation errors and try again',
          automatic: false,
        };
      default:
        return ServiceError.createRetryStrategy(
          'Retry the operation',
          2,
          1500
        );
    }
  }

  /**
   * Creates a CFDServiceError for fetch configurations operation
   */
  public static fetchConfigurationsFailed(
    originalError?: Error,
    context?: ErrorContext
  ): CFDServiceError {
    return new CFDServiceError(
      'Failed to fetch CFD configurations',
      CFDOperationType.FETCH_CONFIGURATIONS,
      {
        code: 'CFD_FETCH_FAILED',
        originalError,
        context,
      }
    );
  }

  /**
   * Creates a CFDServiceError for create configuration operation
   */
  public static createConfigurationFailed(
    originalError?: Error,
    context?: ErrorContext
  ): CFDServiceError {
    const errorWithMessage = originalError as Error & { userMessage?: string; statusCode?: number };
    const message =
      (originalError && 'userMessage' in originalError && errorWithMessage.userMessage) ||
      originalError?.message ||
      'Failed to create CFD configuration';
    const statusCode =
      (originalError && 'statusCode' in originalError && errorWithMessage.statusCode) || 400;

    return new CFDServiceError(message, CFDOperationType.CREATE_CONFIGURATION, {
      code: 'CFD_CREATE_FAILED',
      statusCode: statusCode,
      userMessage: message,
      originalError,
      context,
    });
  }

  public static updateConfigurationFailed(
    originalError?: Error,
    context?: ErrorContext
  ): CFDServiceError {
    const errorWithMessage = originalError as Error & { userMessage?: string; statusCode?: number };
    const message =
      (originalError && 'userMessage' in originalError && errorWithMessage.userMessage) ||
      originalError?.message ||
      'Failed to update CFD configuration';
    const statusCode =
      (originalError && 'statusCode' in originalError && errorWithMessage.statusCode) || 400;

    return new CFDServiceError(message, CFDOperationType.UPDATE_CONFIGURATION, {
      code: 'CFD_UPDATE_FAILED',
      statusCode: statusCode,
      userMessage: message,
      originalError,
      context,
    });
  }


  /**
   * Creates a CFDServiceError for toggle status operation
   */
  public static toggleStatusFailed(
    configurationId: number,
    status: boolean,
    originalError?: Error,
    context?: ErrorContext
  ): CFDServiceError {
    return new CFDServiceError(
      `Failed to ${status ? 'enable' : 'disable'} CFD configuration ${configurationId}`,
      CFDOperationType.TOGGLE_STATUS,
      {
        configurationId,
        code: 'CFD_TOGGLE_FAILED',
        userMessage: `Failed to ${status ? 'enable' : 'disable'} the configuration. Please try again.`,
        originalError,
        context: {
          ...context,
          metadata: {
            ...context?.metadata,
            targetStatus: status,
          },
        },
      }
    );
  }

  /**
   * Creates a CFDServiceError for bulk toggle status operation
   */
  public static bulkToggleStatusFailed(
    configurationIds: number[],
    status: boolean,
    originalError?: Error,
    context?: ErrorContext
  ): CFDServiceError {
    const errorWithMessage = originalError as Error & { userMessage?: string; statusCode?: number };
    const message =
      (originalError && 'userMessage' in originalError && errorWithMessage.userMessage) ||
      originalError?.message ||
      `Failed to ${status ? 'enable' : 'disable'} ${configurationIds.length} CFD configurations`;
    const statusCode =
      (originalError && 'statusCode' in originalError && errorWithMessage.statusCode) || 400;

    return new CFDServiceError(message, CFDOperationType.BULK_TOGGLE_STATUS, {
      configurationIds,
      code: 'CFD_BULK_TOGGLE_FAILED',
      statusCode: statusCode,
      userMessage: message,
      originalError,
      context: {
        ...context,
        metadata: {
          ...context?.metadata,
          targetStatus: status,
          configurationCount: configurationIds.length,
        },
      },
    });
  }

  /**
   * Creates a CFDServiceError for validation failure
   */
  public static validationFailed(
    message: string,
    context?: ErrorContext
  ): CFDServiceError {
    return new CFDServiceError(
      `CFD configuration validation failed: ${message}`,
      CFDOperationType.VALIDATE_CONFIGURATION,
      {
        code: 'CFD_VALIDATION_FAILED',
        severity: ErrorSeverity.WARNING,
        userMessage: message,
        recoverable: false,
        context,
      }
    );
  }

  /**
   * Creates a CFDServiceError for transformation failure
   */
  public static transformationFailed(
    message: string,
    originalError?: Error,
    context?: ErrorContext
  ): CFDServiceError {
    return new CFDServiceError(
      `CFD data transformation failed: ${message}`,
      CFDOperationType.TRANSFORM_DATA,
      {
        code: 'CFD_TRANSFORM_FAILED',
        userMessage: 'Failed to process configuration data. Please try again.',
        originalError,
        context,
      }
    );
  }

  /**
   * Creates a CFDServiceError for invalid response
   */
  public static invalidResponse(
    operation: CFDOperationType,
    reason: string,
    context?: ErrorContext
  ): CFDServiceError {
    return new CFDServiceError(
      `Invalid response from server: ${reason}`,
      operation,
      {
        code: 'CFD_INVALID_RESPONSE',
        userMessage: 'Received invalid data from server. Please try again.',
        context,
      }
    );
  }

  /**
   * Creates a CFDServiceError for empty configuration IDs
   */
  public static emptyConfigurationIds(
    operation: CFDOperationType,
    context?: ErrorContext
  ): CFDServiceError {
    return new CFDServiceError(
      'No configuration IDs provided',
      operation,
      {
        code: 'CFD_EMPTY_CONFIGURATION_IDS',
        severity: ErrorSeverity.WARNING,
        userMessage: 'Please select at least one configuration.',
        recoverable: false,
        context,
      }
    );
  }

  /**
   * Serializes CFD service error to JSON including CFD-specific fields
   */
  public toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      operation: this.operation,
      configurationId: this.configurationId,
      configurationIds: this.configurationIds,
    };
  }
}
