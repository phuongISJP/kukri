/**
 * ErrorHandlerService Tests
 * Tests for error handling, classification, and logging functionality
 */

import { ErrorHandlerService } from '../ErrorHandlerService';
import { ServiceError, ValidationError, NetworkError, BusinessLogicError } from '@/lib/errors';
import { ApiError } from '@/lib/api-error';
import { ErrorType, ErrorSeverity, RecoveryAction } from '@/types/error';

describe('ErrorHandlerService', () => {
  let service: ErrorHandlerService;

  beforeEach(() => {
    // given
    service = new ErrorHandlerService();
    // Clear console spies
    jest.spyOn(console, 'error').mockImplementation();
    jest.spyOn(console, 'warn').mockImplementation();
    jest.spyOn(console, 'info').mockImplementation();
    jest.spyOn(console, 'log').mockImplementation();
  });

  afterEach(() => {
    // cleanup
    jest.restoreAllMocks();
    service.clearErrorLog();
  });

  describe('handleError', () => {
    it('SHOULD return ServiceError WHEN error is provided', () => {
      // given
      const error = new Error('Test error');

      // when
      const result = service.handleError(error);

      // then
      expect(result).toBeInstanceOf(ServiceError);
      expect(result.message).toBe('Test error');
    });

    it('SHOULD not log error WHEN log option is false', () => {
      // given
      const error = new Error('Test error');

      // when
      service.handleError(error, { log: false });

      // then
      expect(console.error).not.toHaveBeenCalled();
    });

    it('SHOULD log error WHEN no log option is specified', () => {
      // given
      const error = new Error('Test error');

      // when
      service.handleError(error);

      // then
      expect(console.error).toHaveBeenCalled();
    });

    it('SHOULD add context to error WHEN context is provided', () => {
      // given
      const error = new Error('Test error');
      const context = { operation: 'testOp', userId: 'user123' };

      // when
      const result = service.handleError(error, { context });

      // then
      expect(result.context?.operation).toBe('testOp');
      expect(result.context?.userId).toBe('user123');
    });

    it('SHOULD override recovery strategy WHEN custom strategy is provided', () => {
      // given
      const error = new Error('Test error');
      const customStrategy = {
        action: RecoveryAction.REFRESH,
        description: 'Custom refresh',
        automatic: true,
      };

      // when
      const result = service.handleError(error, {
        recoveryStrategy: customStrategy,
      });

      // then
      expect(result.recoveryStrategy).toEqual(customStrategy);
    });

    it('SHOULD add error to error log WHEN error is handled', () => {
      // given
      const error = new Error('Test error');

      // when
      service.handleError(error);

      // then
      const log = service.getErrorLog();
      expect(log.length).toBe(1);
      expect(log[0].error.message).toBe('Test error');
    });

    it('SHOULD report error WHEN report option is true', () => {
      // given
      const originalEnv = process.env.NODE_ENV;
      (process.env as any).NODE_ENV = 'production';

      const error = new Error('Test error');

      // when
      service.handleError(error, { report: true });

      // then
      expect(console.info).toHaveBeenCalledWith('Error reported:', expect.any(Object));

      // cleanup
      (process.env as any).NODE_ENV = originalEnv;
    });
  });

  describe('classifyError', () => {
    it('SHOULD return ServiceError as is WHEN ServiceError is provided', () => {
      // given
      const serviceError = new ServiceError('Test');

      // when
      const result = service.classifyError(serviceError);

      // then
      expect(result).toBe(serviceError);
    });

    it('SHOULD classify as authentication error WHEN ApiError has 401 status', () => {
      // given
      const apiError = new ApiError('Unauthorized', 401);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result.type).toBe(ErrorType.AUTHENTICATION);
      expect(result.statusCode).toBe(401);
    });

    it('SHOULD classify as authorization error WHEN ApiError has 403 status', () => {
      // given
      const apiError = new ApiError('Forbidden', 403);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result.type).toBe(ErrorType.AUTHORIZATION);
      expect(result.statusCode).toBe(403);
    });

    it('SHOULD classify as not found error WHEN ApiError has 404 status', () => {
      // given
      const apiError = new ApiError('Not Found', 404);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(BusinessLogicError);
      expect(result.statusCode).toBe(404);
    });

    it('SHOULD classify as conflict error WHEN ApiError has 409 status', () => {
      // given
      const apiError = new ApiError('Conflict', 409);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(BusinessLogicError);
      expect(result.statusCode).toBe(409);
    });

    it('SHOULD preserve API error message WHEN 409 conflict error is classified', () => {
      // given
      const apiError = new ApiError('Configuration already exists for campaign 12', 409);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(BusinessLogicError);
      expect(result.userMessage).toBe('Configuration already exists for campaign 12');
      expect(result.message).toBe('Configuration already exists for campaign 12');
    });

    it('SHOULD classify as validation error WHEN ApiError has 422 status', () => {
      // given
      const apiError = new ApiError('Validation Failed', 422);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(ValidationError);
      expect(result.statusCode).toBe(400); // ValidationError defaults to 400
    });

    it('SHOULD preserve API error message WHEN 400 validation error is classified', () => {
      // given
      const apiError = new ApiError('Invalid threshold value: must be greater than 0', 400);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(ValidationError);
      expect(result.userMessage).toBe('Invalid threshold value: must be greater than 0');
    });

    it('SHOULD classify as rate limit error WHEN ApiError has 429 status', () => {
      // given
      const apiError = new ApiError('Too Many Requests', 429);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result.type).toBe(ErrorType.RATE_LIMIT);
      expect(result.statusCode).toBe(429);
      expect(result.recoveryStrategy?.action).toBe(RecoveryAction.RETRY);
    });

    it('SHOULD classify as network error WHEN ApiError has 500 status', () => {
      // given
      const apiError = new ApiError('Internal Server Error', 500);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(NetworkError);
      expect(result.statusCode).toBe(500);
    });

    it('SHOULD classify as network error WHEN Error contains network keywords', () => {
      // given
      const error = new Error('Network connection failed');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD classify as validation error WHEN Error contains validation keywords', () => {
      // given
      const error = new Error('Invalid input provided');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(ValidationError);
    });

    it('SHOULD classify as ServiceError WHEN string error is provided', () => {
      // given
      const stringError = 'String error message';

      // when
      const result = service.classifyError(stringError);

      // then
      expect(result).toBeInstanceOf(ServiceError);
      expect(result.message).toBe('String error message');
      expect(result.type).toBe(ErrorType.UNKNOWN);
    });

    it('SHOULD classify as unknown error WHEN unknown error type is provided', () => {
      // given
      const unknownError = { unknown: true };

      // when
      const result = service.classifyError(unknownError);

      // then
      expect(result).toBeInstanceOf(ServiceError);
      expect(result.type).toBe(ErrorType.UNKNOWN);
    });

    it('SHOULD set originalError WHEN Error instance is provided as unknown', () => {
      // given
      const originalError = new Error('Original error');

      // when
      const result = service.classifyError(originalError);

      // then
      expect(result.originalError).toBe(originalError);
    });
  });

  describe('formatErrorForUser', () => {
    it('SHOULD format ServiceError for user WHEN ServiceError is provided', () => {
      // given
      const error = new ServiceError('Technical error', {
        userMessage: 'User-friendly message',
        code: 'TEST_ERROR',
      });

      // when
      const formatted = service.formatErrorForUser(error, false);

      // then
      expect(formatted.message).toBe('User-friendly message');
      expect(formatted.code).toBe('TEST_ERROR');
      expect(formatted.details).toBeUndefined();
    });

    it('SHOULD include details WHEN development mode is enabled', () => {
      // given
      const error = new ServiceError('Technical error');

      // when
      const formatted = service.formatErrorForUser(error, true);

      // then
      expect(formatted.details).toBeDefined();
      expect(formatted.details?.technicalMessage).toBe('Technical error');
      expect(formatted.details?.stack).toBeDefined();
    });

    it('SHOULD format non-ServiceError WHEN standard Error is provided', () => {
      // given
      const error = new Error('Standard error');

      // when
      const formatted = service.formatErrorForUser(error);

      // then
      expect(formatted).toBeDefined();
      expect(formatted.message).toBeDefined();
    });
  });

  describe('getUserMessage', () => {
    it('SHOULD get message from ServiceError WHEN ServiceError is provided', () => {
      // given
      const error = new ServiceError('Technical', {
        userMessage: 'User message',
      });

      // when
      const message = service.getUserMessage(error);

      // then
      expect(message).toBe('User message');
    });

    it('SHOULD get message from ApiError WHEN ApiError is provided', () => {
      // given
      const error = new ApiError('API error', 400);

      // when
      const message = service.getUserMessage(error);

      // then
      expect(message).toBeDefined();
    });

    it('SHOULD get message from standard Error WHEN Error is provided', () => {
      // given
      const error = new Error('Error message');

      // when
      const message = service.getUserMessage(error);

      // then
      expect(message).toBe('Error message');
    });

    it('SHOULD get message from string WHEN string is provided', () => {
      // given
      const stringError = 'String error';

      // when
      const message = service.getUserMessage(stringError);

      // then
      expect(message).toBe('String error');
    });

    it('SHOULD return default message WHEN unknown error is provided', () => {
      // given
      const unknownError = { unknown: true };

      // when
      const message = service.getUserMessage(unknownError);

      // then
      expect(message).toBe('An unexpected error occurred. Please try again.');
    });

    it('SHOULD extract message from RTK Query error WHEN data.message is available', () => {
      // given
      const rtkError = {
        data: { message: 'RTK Message' },
        status: 400,
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('RTK Message');
    });

    it('SHOULD extract message from RTK Query error WHEN data.error is available', () => {
      // given
      const rtkError = {
        data: { error: 'RTK Error' },
        status: 400,
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('RTK Error');
    });

    it('SHOULD return default message WHEN Error has no message', () => {
      // given
      const error = new Error('');

      // when
      const message = service.getUserMessage(error);

      // then
      expect(message).toBe('An unexpected error occurred. Please try again.');
    });
  });

  describe('shouldRetry', () => {
    it('SHOULD return true WHEN ServiceError is retryable', () => {
      // given
      const error = new ServiceError('Test', {
        recoverable: true,
        recoveryStrategy: ServiceError.createRetryStrategy(),
      });

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(true);
    });

    it('SHOULD return false WHEN ServiceError is not retryable', () => {
      // given
      const error = new ServiceError('Test', {
        recoverable: false,
      });

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN ServiceError has recoverable true but no RETRY strategy', () => {
      // given
      const error = new ServiceError('Test', {
        recoverable: true,
        recoveryStrategy: {
          action: RecoveryAction.REFRESH,
          description: 'Refresh',
          automatic: true,
        },
      });

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return true WHEN ApiError is retryable', () => {
      // given
      const error = new ApiError('Test', 503);

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(true);
    });

    it('SHOULD return false WHEN ApiError is not retryable', () => {
      // given
      const error = new ApiError('Test', 400);

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN ApiError has isRetryable false', () => {
      // given
      const error = new ApiError('Test', 500);
      error.isRetryable = false;

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN ApiError has isRetryable true', () => {
      // given
      const error = new ApiError('Test', 400);
      error.isRetryable = true;

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(true);
    });

    it('SHOULD return false WHEN ApiError has isRetryable null', () => {
      // given
      const error = new ApiError('Test', 500);
      (error as unknown as { isRetryable: null }).isRetryable = null;

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN unknown error is provided', () => {
      // given
      const error = new Error('Test');

      // when
      const result = service.shouldRetry(error);

      // then
      expect(result).toBe(false);
    });
  });

  describe('logError', () => {
    it('SHOULD log error with appropriate level WHEN severity is ERROR', () => {
      // given
      const error = new ServiceError('Test', {
        severity: ErrorSeverity.ERROR,
      });

      // when
      service.logError(error);

      // then
      expect(console.error).toHaveBeenCalled();
    });

    it('SHOULD log warning WHEN severity is WARNING', () => {
      // given
      const error = new ServiceError('Test', {
        severity: ErrorSeverity.WARNING,
      });

      // when
      service.logError(error);

      // then
      expect(console.warn).toHaveBeenCalled();
    });

    it('SHOULD log info WHEN severity is INFO', () => {
      // given
      const error = new ServiceError('Test', {
        severity: ErrorSeverity.INFO,
      });

      // when
      service.logError(error);

      // then
      expect(console.info).toHaveBeenCalled();
    });

    it('SHOULD log original error WHEN originalError is present', () => {
      // given
      const originalError = new Error('Original');
      const error = new ServiceError('Wrapped', {
        originalError,
      });

      // when
      service.logError(error);

      // then
      expect(console.error).toHaveBeenCalledWith(
        'Original error:',
        originalError
      );
    });
  });

  describe('error log management', () => {
    it('SHOULD maintain error log WHEN errors are handled', () => {
      // given
      const error1 = new Error('Error 1');
      const error2 = new Error('Error 2');

      // when
      service.handleError(error1);
      service.handleError(error2);

      // then
      const log = service.getErrorLog();
      expect(log.length).toBe(2);
      expect(log[0].error.message).toBe('Error 1');
      expect(log[1].error.message).toBe('Error 2');
    });

    it('SHOULD limit error log size WHEN more errors than max size are added', () => {
      // given
      const maxErrors = 150;

      // when
      for (let i = 0; i < maxErrors; i++) {
        service.handleError(new Error(`Error ${i}`));
      }

      // then
      const log = service.getErrorLog();
      expect(log.length).toBeLessThanOrEqual(100);
    });

    it('SHOULD return limited number of errors WHEN limit is specified', () => {
      // given
      const totalErrors = 20;
      const limit = 10;

      // when
      for (let i = 0; i < totalErrors; i++) {
        service.handleError(new Error(`Error ${i}`));
      }
      const log = service.getErrorLog(limit);

      // then
      expect(log.length).toBe(limit);
    });

    it('SHOULD clear error log WHEN clearErrorLog is called', () => {
      // given
      service.handleError(new Error('Error 1'));
      service.handleError(new Error('Error 2'));

      // when
      service.clearErrorLog();

      // then
      const log = service.getErrorLog();
      expect(log.length).toBe(0);
    });
  });

  describe('getErrorStats', () => {
    it('SHOULD return error statistics WHEN errors are logged', () => {
      // given
      service.handleError(new Error('Network error'));
      service.handleError(new Error('Invalid input'));
      service.handleError(new ServiceError('Test', { type: ErrorType.SERVICE }));

      // when
      const stats = service.getErrorStats();

      // then
      expect(stats.total).toBe(3);
      expect(stats.byType).toBeDefined();
      expect(stats.bySeverity).toBeDefined();
    });

    it('SHOULD count errors by type WHEN errors with different types are logged', () => {
      // given
      service.handleError(new ServiceError('Test 1', { type: ErrorType.NETWORK }));
      service.handleError(new ServiceError('Test 2', { type: ErrorType.NETWORK }));
      service.handleError(new ServiceError('Test 3', { type: ErrorType.VALIDATION }));

      // when
      const stats = service.getErrorStats();

      // then
      expect(stats.byType[ErrorType.NETWORK]).toBe(2);
      expect(stats.byType[ErrorType.VALIDATION]).toBe(1);
    });

    it('SHOULD count errors by severity WHEN errors with different severities are logged', () => {
      // given
      service.handleError(
        new ServiceError('Test 1', { severity: ErrorSeverity.ERROR })
      );
      service.handleError(
        new ServiceError('Test 2', { severity: ErrorSeverity.ERROR })
      );
      service.handleError(
        new ServiceError('Test 3', { severity: ErrorSeverity.WARNING })
      );

      // when
      const stats = service.getErrorStats();

      // then
      expect(stats.bySeverity[ErrorSeverity.ERROR]).toBe(2);
      expect(stats.bySeverity[ErrorSeverity.WARNING]).toBe(1);
    });

    it('SHOULD return empty stats WHEN no errors are logged', () => {
      // when
      const stats = service.getErrorStats();

      // then
      expect(stats.total).toBe(0);
      expect(stats.byType).toEqual({});
      expect(stats.bySeverity).toEqual({});
    });
  });

  describe('extractApiErrorMessage', () => {
    it('SHOULD extract errorMessage from response data WHEN available', () => {
      // given
      const apiError = new ApiError('Original message', 400, 'Bad Request', undefined, undefined, {
        data: { errorMessage: 'API Error Message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      });

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('API Error Message');
    });

    it('SHOULD extract message from response data WHEN errorMessage not available', () => {
      // given
      const apiError = new ApiError('Original message', 400, 'Bad Request', undefined, undefined, {
        data: { message: 'API Message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      });

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('API Message');
    });

    it('SHOULD extract error from response data WHEN message not available', () => {
      // given
      const apiError = new ApiError('Original message', 400, 'Bad Request', undefined, undefined, {
        data: { error: 'API Error' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      });

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('API Error');
    });

    it('SHOULD extract string response data WHEN object data not available', () => {
      // given
      const apiError = new ApiError('Original message', 400, 'Bad Request', undefined, undefined, {
        data: 'String error message',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      });

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('String error message');
    });

    it('SHOULD return original message WHEN no response data', () => {
      // given
      const apiError = new ApiError('Original message', 400, 'Bad Request');

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('Original message');
    });

    it('SHOULD return fallback message WHEN no message available', () => {
      // given
      const apiError = new ApiError('', 400, 'Bad Request');

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle empty string response data WHEN response data is empty string', () => {
      // given
      const apiError = new ApiError('Original message', 400, 'Bad Request', undefined, undefined, {
        data: '',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      });

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('Original message');
    });

    it('SHOULD handle null response data WHEN response data is null', () => {
      // given
      const apiError = new ApiError('Original message', 400, 'Bad Request', undefined, undefined, {
        data: null,
        status: 400,
        statusText: 'Bad Request',
        headers: {},
      });

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('Original message');
    });
  });

  describe('getUserMessage RTK Query errors', () => {
    it('SHOULD extract message from RTK Query error WHEN RTK Query error is passed', () => {
      // given
      const rtkError = {
        data: { errorMessage: 'RTK Error Message' },
        status: 400,
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('RTK Error Message');
    });

    it('SHOULD extract message from string data WHEN RTK Query error has string data', () => {
      // given
      const rtkError = {
        data: 'String error message',
        status: 400,
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('String error message');
    });

    it('SHOULD handle empty RTK Query error data WHEN data is empty', () => {
      // given
      const rtkError = {
        data: {},
        status: 400,
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('An unexpected error occurred. Please try again.');
    });

    it('SHOULD handle null RTK Query error data WHEN data is null', () => {
      // given
      const rtkError = {
        data: null,
        status: 400,
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('An unexpected error occurred. Please try again.');
    });
  });

  describe('logError edge cases', () => {
    it('SHOULD log error with DEBUG level WHEN severity is unknown', () => {
      // given
      const error = new ServiceError('Test', {
        severity: 'UNKNOWN' as ErrorSeverity,
      });

      // when
      service.logError(error);

      // then
      expect(console.log).toHaveBeenCalled();
    });

    it('SHOULD log stack trace WHEN error has stack', () => {
      // given
      const error = new ServiceError('Test', {
        severity: ErrorSeverity.ERROR,
      });
      error.stack = 'Error stack trace';

      // when
      service.logError(error);

      // then
      expect(console.error).toHaveBeenCalledWith('Stack trace:', 'Error stack trace');
    });

    it('SHOULD not log stack trace WHEN error has no stack', () => {
      // given
      const error = new ServiceError('Test', {
        severity: ErrorSeverity.ERROR,
      });
      error.stack = undefined;

      // when
      service.logError(error);

      // then
      expect(console.error).toHaveBeenCalledTimes(1);
    });
  });

  describe('reportError', () => {
    it('SHOULD report error in production WHEN severity is ERROR', () => {
      // given
      const originalEnv = process.env.NODE_ENV;
      (process.env as any).NODE_ENV = 'production';

      const error = new ServiceError('Test error', {
        severity: ErrorSeverity.ERROR,
      });

      // when
      service['reportError'](error);

      // then
      expect(console.info).toHaveBeenCalledWith('Error reported:', expect.any(Object));

      // cleanup
      (process.env as any).NODE_ENV = originalEnv;
    });

    it('SHOULD not report error in development WHEN severity is ERROR', () => {
      // given
      const originalEnv = process.env.NODE_ENV;
      (process.env as any).NODE_ENV = 'development';

      // Create a new service instance to pick up the environment change
      const devService = new ErrorHandlerService();
      const error = new ServiceError('Test error', {
        severity: ErrorSeverity.ERROR,
      });

      // when
      devService['reportError'](error);

      // then
      expect(console.info).not.toHaveBeenCalledWith('Error reported:', expect.any(Object));

      // cleanup
      (process.env as any).NODE_ENV = originalEnv;
    });

    it('SHOULD not report error WHEN severity is WARNING', () => {
      // given
      const originalEnv = process.env.NODE_ENV;
      (process.env as any).NODE_ENV = 'production';

      const error = new ServiceError('Test error', {
        severity: ErrorSeverity.WARNING,
      });

      // when
      service['reportError'](error);

      // then
      expect(console.info).not.toHaveBeenCalledWith('Error reported:', expect.any(Object));

      // cleanup
      (process.env as any).NODE_ENV = originalEnv;
    });

    it('SHOULD report error WHEN severity is CRITICAL', () => {
      // given
      const originalEnv = process.env.NODE_ENV;
      (process.env as any).NODE_ENV = 'production';

      // Create a new service instance to pick up the environment change
      const prodService = new ErrorHandlerService();
      const error = new ServiceError('Test error', {
        severity: ErrorSeverity.CRITICAL,
      });

      // when
      prodService['reportError'](error);

      // then
      expect(console.info).toHaveBeenCalledWith('Error reported:', expect.any(Object));

      // cleanup
      (process.env as any).NODE_ENV = originalEnv;
    });
  });

  describe('getLogCategory', () => {
    it('SHOULD return correct category for each error type', () => {
      // given
      const testCases = [
        { type: ErrorType.NETWORK, expected: 'Network' },
        { type: ErrorType.VALIDATION, expected: 'Validation' },
        { type: ErrorType.BUSINESS_LOGIC, expected: 'BusinessLogic' },
        { type: ErrorType.SERVICE, expected: 'Service' },
        { type: ErrorType.UNKNOWN, expected: 'Unknown' },
      ];

      testCases.forEach(({ type, expected }) => {
        // when
        const result = service['getLogCategory'](type);

        // then
        expect(result).toBe(expected);
      });
    });
  });

  describe('getLogLevel', () => {
    it('SHOULD return correct log level for each severity', () => {
      // given
      const testCases = [
        { severity: ErrorSeverity.CRITICAL, expected: 'error' },
        { severity: ErrorSeverity.ERROR, expected: 'error' },
        { severity: ErrorSeverity.WARNING, expected: 'warn' },
        { severity: ErrorSeverity.INFO, expected: 'info' },
      ];

      testCases.forEach(({ severity, expected }) => {
        // when
        const result = service['getLogLevel'](severity);

        // then
        expect(result).toBe(expected);
      });
    });
  });

  describe('addToErrorLog', () => {
    it('SHOULD maintain max log size WHEN exceeding limit', () => {
      // given
      const maxLogSize = 5;
      service['maxLogSize'] = maxLogSize;

      // Add more errors than the limit
      for (let i = 0; i < maxLogSize + 3; i++) {
        const error = new ServiceError(`Error ${i}`, {
          type: ErrorType.SERVICE,
          severity: ErrorSeverity.ERROR,
        });
        service.handleError(error);
      }

      // when
      const result = service.getErrorLog();

      // then
      expect(result).toHaveLength(maxLogSize);
      // Should keep the most recent errors (slice(-maxLogSize) keeps the last maxLogSize items)
      // With maxLogSize=5 and 8 total errors (0-7), we keep errors 3,4,5,6,7
      expect(result[0].error.message).toBe(`Error 3`);
      expect(result[maxLogSize - 1].error.message).toBe(`Error ${maxLogSize + 2}`);
    });
  });

  describe('extractApiErrorMessage', () => {
    it('SHOULD extract errorMessage from response data WHEN available', () => {
      // given
      const apiError = new ApiError('Test error', 400);
      apiError.response = {
        data: { errorMessage: 'API error message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('API error message');
    });

    it('SHOULD extract message from response data WHEN errorMessage not available', () => {
      // given
      const apiError = new ApiError('Test error', 400);
      apiError.response = {
        data: { message: 'API message' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('API message');
    });

    it('SHOULD extract error from response data WHEN message not available', () => {
      // given
      const apiError = new ApiError('Test error', 400);
      apiError.response = {
        data: { error: 'API error' },
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('API error');
    });

    it('SHOULD extract string response data WHEN object data not available', () => {
      // given
      const apiError = new ApiError('Test error', 400);
      apiError.response = {
        data: 'String error message',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('String error message');
    });

    it('SHOULD return original message WHEN no response data', () => {
      // given
      const apiError = new ApiError('Original error message', 400);

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('Original error message');
    });

    it('SHOULD return fallback message WHEN no message available', () => {
      // given
      const apiError = new ApiError('', 400);

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('An unexpected error occurred');
    });

    it('SHOULD handle empty string response data WHEN response data is empty string', () => {
      // given
      const apiError = new ApiError('Test error', 400);
      apiError.response = {
        data: '',
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('Test error');
    });

    it('SHOULD handle null response data WHEN response data is null', () => {
      // given
      const apiError = new ApiError('Test error', 400);
      apiError.response = {
        data: null,
        status: 400,
        statusText: 'Bad Request',
        headers: {},
        config: {},
      };

      // when
      const result = service['extractApiErrorMessage'](apiError);

      // then
      expect(result).toBe('Test error');
    });
  });

  describe('getUserMessage RTK Query errors', () => {
    it('SHOULD extract message from RTK Query error WHEN RTK Query error is passed', () => {
      // given
      const rtkError = {
        data: {
          errorMessage: 'RTK Query error message',
        },
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('RTK Query error message');
    });

    it('SHOULD extract message from string data WHEN RTK Query error has string data', () => {
      // given
      const rtkError = {
        data: 'RTK Query string error',
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('RTK Query string error');
    });

    it('SHOULD handle empty RTK Query error data WHEN data is empty', () => {
      // given
      const rtkError = {
        data: {},
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('An unexpected error occurred. Please try again.');
    });

    it('SHOULD handle null RTK Query error data WHEN data is null', () => {
      // given
      const rtkError = {
        data: null,
      };

      // when
      const result = service.getUserMessage(rtkError);

      // then
      expect(result).toBe('An unexpected error occurred. Please try again.');
    });
  });

  describe('integration scenarios', () => {
    it('SHOULD handle complete error workflow WHEN error with context is processed', () => {
      // given
      const originalError = new Error('Database connection failed');
      const context = {
        operation: 'fetchData',
        service: 'DatabaseService',
        userId: 'user123',
      };

      // when
      const result = service.handleError(originalError, { context });

      // then
      expect(result).toBeInstanceOf(ServiceError);
      expect(result.context?.operation).toBe('fetchData');
      expect(result.context?.service).toBe('DatabaseService');

      const formatted = service.formatErrorForUser(result);
      expect(formatted.message).toBeDefined();

      const stats = service.getErrorStats();
      expect(stats.total).toBe(1);
    });

    it('SHOULD handle API error scenarios WHEN ApiError with correlation ID is processed', () => {
      // given
      const apiError = new ApiError('Validation failed', 422);
      apiError.correlationId = 'corr-123';

      // when
      const result = service.handleError(apiError);

      // then
      expect(result).toBeInstanceOf(ValidationError);
      expect(result.context?.correlationId).toBe('corr-123');

      const message = service.getUserMessage(result);
      expect(message).toBeDefined();
      expect(message.length).toBeGreaterThan(0);
    });
  });

  describe('classifyApiError - unhandled status codes', () => {
    it('SHOULD classify as NetworkError WHEN ApiError has unhandled status code 302', () => {
      // given
      const apiError = new ApiError('Redirect', 302);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD classify as NetworkError WHEN ApiError has status 503', () => {
      // given
      const apiError = new ApiError('Service Unavailable', 503);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD classify as NetworkError WHEN ApiError has status 502', () => {
      // given
      const apiError = new ApiError('Bad Gateway', 502);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD classify as NetworkError WHEN ApiError has no status code', () => {
      // given
      const apiError = new ApiError('No status', undefined as unknown as number);

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD include correlationId in context WHEN ApiError has correlationId and 401 status', () => {
      // given
      const apiError = new ApiError('Unauthorized', 401);
      apiError.correlationId = 'corr-abc';

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result.context?.correlationId).toBe('corr-abc');
    });

    it('SHOULD include correlationId in context WHEN ApiError has correlationId and 403 status', () => {
      // given
      const apiError = new ApiError('Forbidden', 403);
      apiError.correlationId = 'corr-def';

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result.context?.correlationId).toBe('corr-def');
    });

    it('SHOULD include correlationId in context WHEN ApiError has correlationId and 404 status', () => {
      // given
      const apiError = new ApiError('Not Found', 404);
      apiError.correlationId = 'corr-ghi';

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result.context?.correlationId).toBe('corr-ghi');
    });

    it('SHOULD include correlationId in context WHEN ApiError has correlationId and 429 status', () => {
      // given
      const apiError = new ApiError('Too Many Requests', 429);
      apiError.correlationId = 'corr-rate';

      // when
      const result = service.classifyError(apiError);

      // then
      expect(result.context?.correlationId).toBe('corr-rate');
    });
  });

  describe('classifyStandardError - keyword detection', () => {
    it('SHOULD classify as NetworkError WHEN Error message contains "connection"', () => {
      // given
      const error = new Error('Connection refused');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD classify as NetworkError WHEN Error message contains "timeout"', () => {
      // given
      const error = new Error('Request timeout exceeded');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD classify as NetworkError WHEN Error message contains "fetch"', () => {
      // given
      const error = new Error('Failed to fetch');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(NetworkError);
    });

    it('SHOULD classify as ValidationError WHEN Error message contains "required"', () => {
      // given
      const error = new Error('Field is required');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(ValidationError);
    });

    it('SHOULD classify as ValidationError WHEN Error message contains "validation"', () => {
      // given
      const error = new Error('Validation failed for field');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(ValidationError);
    });

    it('SHOULD classify as ServiceError WHEN Error message has no matching keywords', () => {
      // given
      const error = new Error('Something went wrong internally');

      // when
      const result = service.classifyError(error);

      // then
      expect(result).toBeInstanceOf(ServiceError);
      expect(result).not.toBeInstanceOf(NetworkError);
      expect(result).not.toBeInstanceOf(ValidationError);
      expect(result.type).toBe(ErrorType.SERVICE);
    });

    it('SHOULD preserve originalError WHEN classifying standard Error to NetworkError', () => {
      // given
      const error = new Error('Network connection lost');

      // when
      const result = service.classifyError(error);

      // then
      expect(result.originalError).toBe(error);
    });

    it('SHOULD preserve originalError WHEN classifying standard Error to ValidationError', () => {
      // given
      const error = new Error('Invalid email provided');

      // when
      const result = service.classifyError(error);

      // then
      expect(result.originalError).toBe(error);
    });

    it('SHOULD preserve originalError WHEN classifying standard Error to default ServiceError', () => {
      // given
      const error = new Error('Generic error');

      // when
      const result = service.classifyError(error);

      // then
      expect(result.originalError).toBe(error);
    });
  });

  describe('handleError - context merge behavior', () => {
    it('SHOULD not override context WHEN pre-existing ServiceError has no context but options.context provided', () => {
      // given
      const existingServiceError = new ServiceError('Pre-existing error', {
        type: ErrorType.SERVICE,
      });
      // context is undefined on the existing error

      // when
      const result = service.handleError(existingServiceError, {
        context: { operation: 'myOp' },
      });

      // then
      // classifyError returns it as-is; merge block requires serviceError.context truthy
      expect(result).toBeInstanceOf(ServiceError);
      expect(result.message).toBe('Pre-existing error');
    });

    it('SHOULD merge context WHEN pre-existing ServiceError has context and options.context provided', () => {
      // given
      const existingServiceError = new ServiceError('Pre-existing error', {
        type: ErrorType.SERVICE,
        context: { operation: 'original', service: 'MyService' },
      });

      // when
      const result = service.handleError(existingServiceError, {
        context: { operation: 'overridden', userId: 'user42' },
      });

      // then
      expect(result.context?.operation).toBe('overridden');
      expect(result.context?.userId).toBe('user42');
      expect(result.context?.service).toBe('MyService');
    });

    it('SHOULD not add context WHEN no options.context provided', () => {
      // given
      const error = new Error('Test error');

      // when
      const result = service.handleError(error);

      // then
      expect(result).toBeInstanceOf(ServiceError);
      // No unintended context injection
    });
  });

  describe('logError - CRITICAL severity', () => {
    it('SHOULD log as error level WHEN severity is CRITICAL', () => {
      // given
      const error = new ServiceError('Critical failure', {
        severity: ErrorSeverity.CRITICAL,
      });

      // when
      service.logError(error);

      // then
      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('getErrorLog - default limit', () => {
    it('SHOULD return at most 50 entries WHEN no limit is specified', () => {
      // given
      for (let i = 0; i < 60; i++) {
        service.handleError(new Error(`Error ${i}`), { log: false });
      }

      // when
      const log = service.getErrorLog();

      // then
      expect(log.length).toBe(50);
    });

    it('SHOULD store context in error log entry WHEN handleError is called with context', () => {
      // given
      const error = new Error('Test');
      const context = { operation: 'testOp', correlationId: 'req-123' };

      // when
      service.handleError(error, { context });

      // then
      const log = service.getErrorLog();
      expect(log[0].context).toEqual(context);
    });

    it('SHOULD include timestamp in error log entry WHEN error is handled', () => {
      // given
      const beforeTime = Date.now();
      const error = new Error('Test');

      // when
      service.handleError(error, { log: false });

      // then
      const log = service.getErrorLog();
      expect(log[0].timestamp).toBeGreaterThanOrEqual(beforeTime);
      expect(log[0].timestamp).toBeLessThanOrEqual(Date.now());
    });
  });

  describe('formatErrorForUser - default isDevelopment param', () => {
    it('SHOULD use isDevelopment as default WHEN no includeDetails arg provided', () => {
      // given - service in development mode (NODE_ENV=test is treated as non-development)
      const error = new ServiceError('Technical detail');

      // when
      const formatted = service.formatErrorForUser(error);

      // then
      expect(formatted).toBeDefined();
      expect(formatted.message).toBeDefined();
    });
  });

  describe('classifyError - with context parameter', () => {
    it('SHOULD forward context to classifyApiError WHEN ApiError is classified with context', () => {
      // given
      const apiError = new ApiError('Server error', 500);
      apiError.correlationId = 'req-456';
      const context = { operation: 'fetchData', correlationId: 'req-456' };

      // when
      const result = service.classifyError(apiError, context);

      // then
      expect(result.context?.operation).toBe('fetchData');
      expect(result.context?.correlationId).toBe('req-456');
    });

    it('SHOULD forward context to classifyStandardError WHEN standard Error is classified with context', () => {
      // given
      const error = new Error('Network failure');
      const context = { operation: 'loadData', service: 'DataService' };

      // when
      const result = service.classifyError(error, context);

      // then
      expect(result.context?.operation).toBe('loadData');
      expect(result.context?.service).toBe('DataService');
    });

    it('SHOULD attach context to unknown error type WHEN classified with context', () => {
      // given
      const unknownError = { code: 'SOME_CODE' };
      const context = { operation: 'someOp' };

      // when
      const result = service.classifyError(unknownError, context);

      // then
      expect(result).toBeInstanceOf(ServiceError);
      expect(result.context?.operation).toBe('someOp');
    });

    it('SHOULD attach context to string error WHEN classified with context', () => {
      // given
      const stringError = 'Something broke';
      const context = { operation: 'parseData' };

      // when
      const result = service.classifyError(stringError, context);

      // then
      expect(result).toBeInstanceOf(ServiceError);
      expect(result.context?.operation).toBe('parseData');
    });
  });

  describe('getLogCategory - unmapped error types', () => {
    it('SHOULD return Unknown category WHEN error type is AUTHENTICATION', () => {
      // given / when
      const result = service['getLogCategory'](ErrorType.AUTHENTICATION);

      // then
      expect(result).toBe('Unknown');
    });

    it('SHOULD return Unknown category WHEN error type is AUTHORIZATION', () => {
      // given / when
      const result = service['getLogCategory'](ErrorType.AUTHORIZATION);

      // then
      expect(result).toBe('Unknown');
    });

    it('SHOULD return Unknown category WHEN error type is RATE_LIMIT', () => {
      // given / when
      const result = service['getLogCategory'](ErrorType.RATE_LIMIT);

      // then
      expect(result).toBe('Unknown');
    });
  });
});
