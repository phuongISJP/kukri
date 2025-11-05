import { ServiceError } from '../ServiceError';
import {
  ErrorType,
  ErrorSeverity,
  RecoveryAction,
  ErrorContext,
} from '@/types/error';

describe('ServiceError', () => {
  describe('constructor', () => {
    it('should create a ServiceError with default values', () => {
      const error = new ServiceError('Test error');

      expect(error.name).toBe('ServiceError');
      expect(error.message).toBe('Test error');
      expect(error.type).toBe(ErrorType.SERVICE);
      expect(error.severity).toBe(ErrorSeverity.ERROR);
      expect(error.userMessage).toBe('An unexpected error occurred. Please try again.');
      expect(error.recoverable).toBe(true);
      expect(error.timestamp).toBeDefined();
      expect(error.timestamp).toBeGreaterThan(0);
    });

    it('should create a ServiceError with custom options', () => {
      const context: ErrorContext = {
        operation: 'testOperation',
        service: 'TestService',
        userId: 'user123',
      };

      const error = new ServiceError('Test error', {
        type: ErrorType.VALIDATION,
        severity: ErrorSeverity.WARNING,
        userMessage: 'Custom user message',
        code: 'TEST_ERROR',
        statusCode: 400,
        recoverable: false,
        context,
      });

      expect(error.type).toBe(ErrorType.VALIDATION);
      expect(error.severity).toBe(ErrorSeverity.WARNING);
      expect(error.userMessage).toBe('Custom user message');
      expect(error.code).toBe('TEST_ERROR');
      expect(error.statusCode).toBe(400);
      expect(error.recoverable).toBe(false);
      expect(error.context).toEqual(context);
    });

    it('should maintain proper prototype chain', () => {
      const error = new ServiceError('Test error');

      expect(error).toBeInstanceOf(ServiceError);
      expect(error).toBeInstanceOf(Error);
    });

    it('should capture stack trace', () => {
      const error = new ServiceError('Test error');

      expect(error.stack).toBeDefined();
      expect(error.stack).toContain('ServiceError');
    });
  });

  describe('toFormattedError', () => {
    it('should format error without details', () => {
      const error = new ServiceError('Technical error', {
        type: ErrorType.NETWORK,
        severity: ErrorSeverity.ERROR,
        userMessage: 'User-friendly message',
        code: 'NET_ERROR',
        recoverable: true,
      });

      const formatted = error.toFormattedError(false);

      expect(formatted.message).toBe('User-friendly message');
      expect(formatted.code).toBe('NET_ERROR');
      expect(formatted.type).toBe(ErrorType.NETWORK);
      expect(formatted.severity).toBe(ErrorSeverity.ERROR);
      expect(formatted.recoverable).toBe(true);
      expect(formatted.details).toBeUndefined();
    });

    it('should format error with details', () => {
      const context: ErrorContext = {
        operation: 'fetchData',
        service: 'ApiService',
      };

      const error = new ServiceError('Technical error', {
        userMessage: 'User message',
        code: 'API_ERROR',
        context,
      });

      const formatted = error.toFormattedError(true);

      expect(formatted.details).toBeDefined();
      expect(formatted.details?.technicalMessage).toBe('Technical error');
      expect(formatted.details?.stack).toBeDefined();
      expect(formatted.details?.context).toEqual(context);
    });

    it('should include recovery strategy in formatted error', () => {
      const recoveryStrategy = {
        action: RecoveryAction.RETRY,
        description: 'Retry the operation',
        automatic: false,
        maxRetries: 3,
      };

      const error = new ServiceError('Test error', {
        recoverable: true,
        recoveryStrategy,
      });

      const formatted = error.toFormattedError();

      expect(formatted.recoveryAction).toBe(RecoveryAction.RETRY);
      expect(formatted.recoveryDescription).toBe('Retry the operation');
    });
  });

  describe('toJSON', () => {
    it('should serialize error to JSON', () => {
      const context: ErrorContext = {
        operation: 'testOp',
        correlationId: 'corr-123',
      };

      const error = new ServiceError('Test error', {
        type: ErrorType.SERVICE,
        severity: ErrorSeverity.ERROR,
        userMessage: 'User message',
        code: 'TEST_CODE',
        statusCode: 500,
        recoverable: true,
        context,
      });

      const json = error.toJSON();

      expect(json.name).toBe('ServiceError');
      expect(json.type).toBe(ErrorType.SERVICE);
      expect(json.severity).toBe(ErrorSeverity.ERROR);
      expect(json.message).toBe('Test error');
      expect(json.userMessage).toBe('User message');
      expect(json.code).toBe('TEST_CODE');
      expect(json.statusCode).toBe(500);
      expect(json.recoverable).toBe(true);
      expect(json.context).toEqual(context);
      expect(json.timestamp).toBeDefined();
      expect(json.stack).toBeDefined();
    });

    it('should include original error in JSON', () => {
      const originalError = new Error('Original error');
      const error = new ServiceError('Wrapper error', {
        originalError,
      });

      const json = error.toJSON();

      expect(json.originalError).toBeDefined();
      expect(json.originalError).toMatchObject({
        name: 'Error',
        message: 'Original error',
      });
    });

    it('should include recovery strategy in JSON', () => {
      const recoveryStrategy = {
        action: RecoveryAction.REFRESH,
        description: 'Refresh data',
        automatic: true,
      };

      const error = new ServiceError('Test error', {
        recoveryStrategy,
      });

      const json = error.toJSON();

      expect(json.recoveryStrategy).toBeDefined();
      expect(json.recoveryStrategy).toMatchObject({
        action: RecoveryAction.REFRESH,
        description: 'Refresh data',
        automatic: true,
      });
    });
  });

  describe('fromError', () => {
    it('should return ServiceError as is', () => {
      const originalError = new ServiceError('Test error');
      const result = ServiceError.fromError(originalError);

      expect(result).toBe(originalError);
    });

    it('should convert Error to ServiceError', () => {
      const originalError = new Error('Error message');
      const result = ServiceError.fromError(originalError);

      expect(result).toBeInstanceOf(ServiceError);
      expect(result.message).toBe('Error message');
      expect(result.originalError).toBe(originalError);
    });

    it('should convert string to ServiceError', () => {
      const result = ServiceError.fromError('String error');

      expect(result).toBeInstanceOf(ServiceError);
      expect(result.message).toBe('String error');
    });

    it('should convert unknown error to ServiceError', () => {
      const result = ServiceError.fromError({ unknownError: true });

      expect(result).toBeInstanceOf(ServiceError);
      expect(result.message).toBe('An unexpected error occurred');
    });

    it('should apply custom options when converting', () => {
      const originalError = new Error('Test error');
      const context: ErrorContext = { operation: 'test' };

      const result = ServiceError.fromError(originalError, {
        type: ErrorType.NETWORK,
        severity: ErrorSeverity.WARNING,
        userMessage: 'Custom message',
        code: 'CUSTOM_CODE',
        context,
      });

      expect(result.type).toBe(ErrorType.NETWORK);
      expect(result.severity).toBe(ErrorSeverity.WARNING);
      expect(result.userMessage).toBe('Custom message');
      expect(result.code).toBe('CUSTOM_CODE');
      expect(result.context).toEqual(context);
      expect(result.originalError).toBe(originalError);
    });
  });

  describe('recovery strategy methods', () => {
    describe('createRetryStrategy', () => {
      it('should create retry strategy with defaults', () => {
        const strategy = ServiceError.createRetryStrategy();

        expect(strategy.action).toBe(RecoveryAction.RETRY);
        expect(strategy.description).toBe('Retry the operation');
        expect(strategy.automatic).toBe(false);
        expect(strategy.maxRetries).toBe(3);
        expect(strategy.retryDelay).toBe(1000);
      });

      it('should create retry strategy with custom values', () => {
        const execute = jest.fn();
        const strategy = ServiceError.createRetryStrategy(
          'Custom retry',
          5,
          2000,
          execute
        );

        expect(strategy.description).toBe('Custom retry');
        expect(strategy.maxRetries).toBe(5);
        expect(strategy.retryDelay).toBe(2000);
        expect(strategy.execute).toBe(execute);
      });
    });

    describe('createRefreshStrategy', () => {
      it('should create refresh strategy', () => {
        const strategy = ServiceError.createRefreshStrategy();

        expect(strategy.action).toBe(RecoveryAction.REFRESH);
        expect(strategy.description).toBe('Refresh the data');
        expect(strategy.automatic).toBe(false);
      });

      it('should create refresh strategy with custom description', () => {
        const execute = jest.fn();
        const strategy = ServiceError.createRefreshStrategy(
          'Reload page',
          execute
        );

        expect(strategy.description).toBe('Reload page');
        expect(strategy.execute).toBe(execute);
      });
    });

    describe('createRollbackStrategy', () => {
      it('should create rollback strategy', () => {
        const strategy = ServiceError.createRollbackStrategy();

        expect(strategy.action).toBe(RecoveryAction.ROLLBACK);
        expect(strategy.description).toBe('Undo the changes');
        expect(strategy.automatic).toBe(true);
      });

      it('should create rollback strategy with custom description', () => {
        const execute = jest.fn();
        const strategy = ServiceError.createRollbackStrategy(
          'Revert state',
          execute
        );

        expect(strategy.description).toBe('Revert state');
        expect(strategy.execute).toBe(execute);
        expect(strategy.automatic).toBe(true);
      });
    });

    describe('createFallbackStrategy', () => {
      it('should create fallback strategy', () => {
        const strategy = ServiceError.createFallbackStrategy();

        expect(strategy.action).toBe(RecoveryAction.FALLBACK);
        expect(strategy.description).toBe('Use cached data');
        expect(strategy.automatic).toBe(true);
      });

      it('should create fallback strategy with custom description', () => {
        const execute = jest.fn();
        const strategy = ServiceError.createFallbackStrategy(
          'Use default values',
          execute
        );

        expect(strategy.description).toBe('Use default values');
        expect(strategy.execute).toBe(execute);
      });
    });
  });

  describe('error properties', () => {
    it('should have readonly name property', () => {
      const error = new ServiceError('Test');
      expect(error.name).toBe('ServiceError');
    });

    it('should inherit from Error', () => {
      const error = new ServiceError('Test');
      expect(error).toBeInstanceOf(Error);
      expect(error.message).toBe('Test');
    });

    it('should be catchable as Error', () => {
      try {
        throw new ServiceError('Test error');
      } catch (error) {
        expect(error).toBeInstanceOf(Error);
        expect(error).toBeInstanceOf(ServiceError);
        expect((error as ServiceError).userMessage).toBeDefined();
      }
    });
  });
});
