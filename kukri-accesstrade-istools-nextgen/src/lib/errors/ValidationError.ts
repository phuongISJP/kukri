import { ServiceError } from './ServiceError';
import { ErrorType, ErrorSeverity, ErrorContext, RecoveryAction } from '@/types/error';

/**
 * Validation field error details
 */
export interface ValidationFieldError {
  /** Field name that failed validation */
  field: string;
  /** Validation error message */
  message: string;
  /** Validation rule that failed */
  rule?: string;
  /** Expected value or format */
  expected?: unknown;
  /** Actual value provided */
  actual?: unknown;
}

/**
 * ValidationError class for input validation failures
 * Extends ServiceError with field-specific validation error tracking
 */
export class ValidationError extends ServiceError {
  public readonly name = 'ValidationError';
  public readonly fieldErrors: ValidationFieldError[];

  constructor(
    message: string,
    fieldErrors: ValidationFieldError[] = [],
    options?: {
      userMessage?: string;
      code?: string;
      context?: ErrorContext;
      originalError?: Error;
    }
  ) {
    super(message, {
      type: ErrorType.VALIDATION,
      severity: ErrorSeverity.WARNING,
      userMessage: options?.userMessage || ValidationError.formatUserMessage(fieldErrors),
      code: options?.code || 'VALIDATION_ERROR',
      statusCode: 400,
      recoverable: true,
      recoveryStrategy: {
        action: RecoveryAction.MANUAL,
        description: 'Please correct the highlighted fields and try again',
        automatic: false,
      },
      context: options?.context,
      originalError: options?.originalError,
    });

    this.fieldErrors = fieldErrors;

    Object.setPrototypeOf(this, ValidationError.prototype);
  }

  /**
   * Formats field errors into a user-friendly message
   */
  private static formatUserMessage(fieldErrors: ValidationFieldError[]): string {
    if (fieldErrors.length === 0) {
      return 'Please check your input and try again';
    }

    if (fieldErrors.length === 1) {
      return fieldErrors[0].message;
    }

    return `Please correct the following errors: ${fieldErrors.map(e => e.field).join(', ')}`;
  }

  /**
   * Creates a ValidationError for a single field
   */
  public static forField(
    field: string,
    message: string,
    options?: {
      rule?: string;
      expected?: unknown;
      actual?: unknown;
      context?: ErrorContext;
    }
  ): ValidationError {
    const fieldError: ValidationFieldError = {
      field,
      message,
      rule: options?.rule,
      expected: options?.expected,
      actual: options?.actual,
    };

    return new ValidationError(`Validation failed for field: ${field}`, [fieldError], {
      userMessage: message,
      context: options?.context,
    });
  }

  /**
   * Creates a ValidationError for multiple fields
   */
  public static forFields(
    fieldErrors: ValidationFieldError[],
    options?: {
      context?: ErrorContext;
    }
  ): ValidationError {
    const fields = fieldErrors.map(e => e.field).join(', ');
    return new ValidationError(`Validation failed for fields: ${fields}`, fieldErrors, {
      context: options?.context,
    });
  }

  /**
   * Creates a ValidationError for required field
   */
  public static requiredField(field: string, context?: ErrorContext): ValidationError {
    return ValidationError.forField(field, `${field} is required`, {
      rule: 'required',
      context,
    });
  }

  /**
   * Creates a ValidationError for invalid format
   */
  public static invalidFormat(
    field: string,
    expected: string,
    actual?: unknown,
    context?: ErrorContext
  ): ValidationError {
    return ValidationError.forField(
      field,
      `${field} has an invalid format. Expected: ${expected}`,
      {
        rule: 'format',
        expected,
        actual,
        context,
      }
    );
  }

  /**
   * Creates a ValidationError for value out of range
   */
  public static outOfRange(
    field: string,
    min: number,
    max: number,
    actual?: unknown,
    context?: ErrorContext
  ): ValidationError {
    return ValidationError.forField(
      field,
      `${field} must be between ${min} and ${max}`,
      {
        rule: 'range',
        expected: { min, max },
        actual,
        context,
      }
    );
  }

  /**
   * Creates a ValidationError for minimum value
   */
  public static minValue(
    field: string,
    min: number,
    actual?: unknown,
    context?: ErrorContext
  ): ValidationError {
    return ValidationError.forField(field, `${field} must be at least ${min}`, {
      rule: 'min',
      expected: min,
      actual,
      context,
    });
  }

  /**
   * Creates a ValidationError for maximum value
   */
  public static maxValue(
    field: string,
    max: number,
    actual?: unknown,
    context?: ErrorContext
  ): ValidationError {
    return ValidationError.forField(field, `${field} must be at most ${max}`, {
      rule: 'max',
      expected: max,
      actual,
      context,
    });
  }

  /**
   * Creates a ValidationError for invalid length
   */
  public static invalidLength(
    field: string,
    min: number,
    max: number,
    actual?: number,
    context?: ErrorContext
  ): ValidationError {
    return ValidationError.forField(
      field,
      `${field} length must be between ${min} and ${max} characters`,
      {
        rule: 'length',
        expected: { min, max },
        actual,
        context,
      }
    );
  }

  /**
   * Serializes validation error to JSON including field errors
   */
  public toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      fieldErrors: this.fieldErrors,
    };
  }
}
