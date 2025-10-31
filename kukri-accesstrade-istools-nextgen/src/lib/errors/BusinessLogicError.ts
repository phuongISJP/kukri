import { ServiceError } from './ServiceError';
import { ErrorType, ErrorSeverity, ErrorContext, RecoveryAction } from '@/types/error';

/**
 * Business rule types for categorizing business logic violations
 */
export enum BusinessRuleType {
  /** Duplicate resource violation */
  DUPLICATE = 'DUPLICATE',
  /** Resource not found */
  NOT_FOUND = 'NOT_FOUND',
  /** Conflicting operation */
  CONFLICT = 'CONFLICT',
  /** Invalid state transition */
  INVALID_STATE = 'INVALID_STATE',
  /** Business constraint violation */
  CONSTRAINT_VIOLATION = 'CONSTRAINT_VIOLATION',
  /** Insufficient permissions */
  INSUFFICIENT_PERMISSION = 'INSUFFICIENT_PERMISSION',
  /** Resource limit exceeded */
  LIMIT_EXCEEDED = 'LIMIT_EXCEEDED',
  /** Operation not allowed */
  NOT_ALLOWED = 'NOT_ALLOWED',
  /** General business rule violation */
  GENERAL = 'GENERAL',
}

/**
 * BusinessLogicError class for business rule violations
 * Extends ServiceError with business-rule-specific error information
 */
export class BusinessLogicError extends ServiceError {
  public readonly name = 'BusinessLogicError';
  public readonly ruleType: BusinessRuleType;
  public readonly rule?: string;
  public readonly entity?: string;
  public readonly entityId?: string | number;

  constructor(
    message: string,
    options: {
      ruleType?: BusinessRuleType;
      rule?: string;
      entity?: string;
      entityId?: string | number;
      userMessage?: string;
      code?: string;
      statusCode?: number;
      recoverable?: boolean;
      context?: ErrorContext;
      originalError?: Error;
    } = {}
  ) {
    super(message, {
      type: ErrorType.BUSINESS_LOGIC,
      severity: ErrorSeverity.WARNING,
      userMessage:
        options.userMessage ||
        BusinessLogicError.getDefaultUserMessage(options.ruleType, options.entity),
      code: options.code || 'BUSINESS_LOGIC_ERROR',
      statusCode: options.statusCode || 422,
      recoverable: options.recoverable ?? false,
      recoveryStrategy: options.recoverable
        ? {
            action: RecoveryAction.MANUAL,
            description: 'Please review and correct the operation',
            automatic: false,
          }
        : undefined,
      context: options.context,
      originalError: options.originalError,
    });

    this.ruleType = options.ruleType || BusinessRuleType.GENERAL;
    this.rule = options.rule;
    this.entity = options.entity;
    this.entityId = options.entityId;

    Object.setPrototypeOf(this, BusinessLogicError.prototype);
  }

  /**
   * Gets default user message based on rule type
   */
  private static getDefaultUserMessage(
    ruleType?: BusinessRuleType,
    entity?: string
  ): string {
    const entityName = entity || 'Resource';

    switch (ruleType) {
      case BusinessRuleType.DUPLICATE:
        return `${entityName} already exists`;
      case BusinessRuleType.NOT_FOUND:
        return `${entityName} not found`;
      case BusinessRuleType.CONFLICT:
        return `This operation conflicts with existing ${entity || 'data'}`;
      case BusinessRuleType.INVALID_STATE:
        return `This operation is not allowed in the current state`;
      case BusinessRuleType.CONSTRAINT_VIOLATION:
        return `This operation violates business rules`;
      case BusinessRuleType.INSUFFICIENT_PERMISSION:
        return `You do not have permission to perform this operation`;
      case BusinessRuleType.LIMIT_EXCEEDED:
        return `${entityName} limit exceeded`;
      case BusinessRuleType.NOT_ALLOWED:
        return `This operation is not allowed`;
      default:
        return `Business rule validation failed`;
    }
  }

  /**
   * Creates a BusinessLogicError for duplicate resource
   */
  public static duplicate(
    entity: string,
    entityId?: string | number,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(`Duplicate ${entity}`, {
      ruleType: BusinessRuleType.DUPLICATE,
      entity,
      entityId,
      code: 'DUPLICATE_RESOURCE',
      statusCode: 409,
      context,
    });
  }

  /**
   * Creates a BusinessLogicError for resource not found
   */
  public static notFound(
    entity: string,
    entityId?: string | number,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(`${entity} not found`, {
      ruleType: BusinessRuleType.NOT_FOUND,
      entity,
      entityId,
      code: 'NOT_FOUND',
      statusCode: 404,
      context,
    });
  }

  /**
   * Creates a BusinessLogicError for conflict
   */
  public static conflict(
    message: string,
    entity?: string,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(message, {
      ruleType: BusinessRuleType.CONFLICT,
      entity,
      code: 'CONFLICT',
      statusCode: 409,
      context,
    });
  }

  /**
   * Creates a BusinessLogicError for invalid state
   */
  public static invalidState(
    message: string,
    entity?: string,
    currentState?: string,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(message, {
      ruleType: BusinessRuleType.INVALID_STATE,
      entity,
      code: 'INVALID_STATE',
      statusCode: 422,
      context: {
        ...context,
        metadata: {
          ...context?.metadata,
          currentState,
        },
      },
    });
  }

  /**
   * Creates a BusinessLogicError for constraint violation
   */
  public static constraintViolation(
    rule: string,
    message: string,
    entity?: string,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(message, {
      ruleType: BusinessRuleType.CONSTRAINT_VIOLATION,
      rule,
      entity,
      code: 'CONSTRAINT_VIOLATION',
      statusCode: 422,
      context,
    });
  }

  /**
   * Creates a BusinessLogicError for insufficient permission
   */
  public static insufficientPermission(
    operation: string,
    entity?: string,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(
      `Insufficient permission to ${operation}`,
      {
        ruleType: BusinessRuleType.INSUFFICIENT_PERMISSION,
        entity,
        code: 'INSUFFICIENT_PERMISSION',
        statusCode: 403,
        context: {
          ...context,
          metadata: {
            ...context?.metadata,
            operation,
          },
        },
      }
    );
  }

  /**
   * Creates a BusinessLogicError for limit exceeded
   */
  public static limitExceeded(
    entity: string,
    limit: number,
    current: number,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(
      `${entity} limit of ${limit} exceeded (current: ${current})`,
      {
        ruleType: BusinessRuleType.LIMIT_EXCEEDED,
        entity,
        code: 'LIMIT_EXCEEDED',
        statusCode: 422,
        context: {
          ...context,
          metadata: {
            ...context?.metadata,
            limit,
            current,
          },
        },
      }
    );
  }

  /**
   * Creates a BusinessLogicError for not allowed operation
   */
  public static notAllowed(
    operation: string,
    reason: string,
    entity?: string,
    context?: ErrorContext
  ): BusinessLogicError {
    return new BusinessLogicError(`${operation} is not allowed: ${reason}`, {
      ruleType: BusinessRuleType.NOT_ALLOWED,
      entity,
      code: 'NOT_ALLOWED',
      statusCode: 422,
      userMessage: reason,
      context: {
        ...context,
        metadata: {
          ...context?.metadata,
          operation,
        },
      },
    });
  }

  /**
   * Serializes business logic error to JSON including business-rule-specific fields
   */
  public toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      ruleType: this.ruleType,
      rule: this.rule,
      entity: this.entity,
      entityId: this.entityId,
    };
  }
}
