import { ValidationError, ValidationFieldError } from '../ValidationError';
import { NetworkError, NetworkErrorType } from '../NetworkError';
import { BusinessLogicError, BusinessRuleType } from '../BusinessLogicError';
import { CFDServiceError, CFDOperationType } from '../CFDServiceError';
import { ApiError } from '@/lib/api-error';
import { ErrorType, ErrorSeverity } from '@/types/error';

describe('ValidationError', () => {
  describe('constructor', () => {
    it('SHOULD create a validation error with field errors WHEN instantiated', () => {
      // given
      const fieldErrors: ValidationFieldError[] = [
        { field: 'email', message: 'Invalid email' },
        { field: 'password', message: 'Password too short' },
      ];

      // when
      const underTest = new ValidationError('Validation failed', fieldErrors);

      // then
      expect(underTest.name).toBe('ValidationError');
      expect(underTest.type).toBe(ErrorType.VALIDATION);
      expect(underTest.severity).toBe(ErrorSeverity.WARNING);
      expect(underTest.fieldErrors).toEqual(fieldErrors);
      expect(underTest.statusCode).toBe(400);
    });
  });

    describe('static factory methods', () => {
    it('SHOULD create an error for a single field WHEN forField is called', () => {
      // given
      const field = 'username';
      const message = 'Username is required';

      // when
      const underTest = ValidationError.forField(field, message);

      // then
      expect(underTest.fieldErrors).toHaveLength(1);
      expect(underTest.fieldErrors[0].field).toBe('username');
      expect(underTest.fieldErrors[0].message).toBe('Username is required');
    });

    it('SHOULD create an error for multiple fields WHEN forFields is called', () => {
      // given
      const fieldErrors: ValidationFieldError[] = [
        { field: 'name', message: 'Name is required' },
        { field: 'age', message: 'Age must be positive' },
      ];

      // when
      const underTest = ValidationError.forFields(fieldErrors);

      // then
      expect(underTest.fieldErrors).toHaveLength(2);
    });

    it('SHOULD create a required field error WHEN requiredField is called', () => {
      // given
      const field = 'email';

      // when
      const underTest = ValidationError.requiredField(field);

      // then
      expect(underTest.fieldErrors[0].rule).toBe('required');
      expect(underTest.userMessage).toContain('required');
    });

    it('SHOULD create an invalid format error WHEN invalidFormat is called', () => {
      // given
      const field = 'email';
      const expected = 'user@example.com';

      // when
      const underTest = ValidationError.invalidFormat(field, expected);

      // then
      expect(underTest.fieldErrors[0].rule).toBe('format');
      expect(underTest.fieldErrors[0].expected).toBe(expected);
    });

    it('SHOULD create an out of range error WHEN outOfRange is called', () => {
      // given
      const field = 'age';
      const min = 1;
      const max = 100;
      const actual = 150;

      // when
      const underTest = ValidationError.outOfRange(field, min, max, actual);

      // then
      expect(underTest.fieldErrors[0].rule).toBe('range');
      expect(underTest.fieldErrors[0].expected).toEqual({ min, max });
      expect(underTest.fieldErrors[0].actual).toBe(actual);
    });
  });

  describe('formatUserMessage', () => {
    it('SHOULD return default message WHEN no field errors', () => {
      // given
      const fieldErrors: ValidationFieldError[] = [];

      // when
      const result = ValidationError['formatUserMessage'](fieldErrors);

      // then
      expect(result).toBe('Please check your input and try again');
    });

    it('SHOULD return single field message WHEN one field error', () => {
      // given
      const fieldErrors: ValidationFieldError[] = [
        { field: 'email', message: 'Invalid email format' },
      ];

      // when
      const result = ValidationError['formatUserMessage'](fieldErrors);

      // then
      expect(result).toBe('Invalid email format');
    });

    it('SHOULD return multiple field message WHEN multiple field errors', () => {
      // given
      const fieldErrors: ValidationFieldError[] = [
        { field: 'email', message: 'Invalid email format' },
        { field: 'password', message: 'Password too short' },
        { field: 'name', message: 'Name is required' },
      ];

      // when
      const result = ValidationError['formatUserMessage'](fieldErrors);

      // then
      expect(result).toBe('Please correct the following errors: email, password, name');
    });
  });

  describe('minValue and maxValue', () => {
    it('SHOULD create min value error WHEN minValue is called', () => {
      // given
      const field = 'price';
      const min = 0;
      const actual = -10;

      // when
      const underTest = ValidationError.minValue(field, min, actual);

      // then
      expect(underTest.fieldErrors[0].rule).toBe('min');
      expect(underTest.fieldErrors[0].expected).toBe(min);
      expect(underTest.fieldErrors[0].actual).toBe(actual);
    });

    it('SHOULD create max value error WHEN maxValue is called', () => {
      // given
      const field = 'quantity';
      const max = 100;
      const actual = 150;

      // when
      const underTest = ValidationError.maxValue(field, max, actual);

      // then
      expect(underTest.fieldErrors[0].rule).toBe('max');
      expect(underTest.fieldErrors[0].expected).toBe(max);
      expect(underTest.fieldErrors[0].actual).toBe(actual);
    });
  });

  describe('invalidLength', () => {
    it('SHOULD create invalid length error WHEN invalidLength is called', () => {
      // given
      const field = 'password';
      const min = 8;
      const max = 20;
      const actual = 5;

      // when
      const underTest = ValidationError.invalidLength(field, min, max, actual);

      // then
      expect(underTest.fieldErrors[0].rule).toBe('length');
      expect(underTest.fieldErrors[0].expected).toEqual({ min, max });
      expect(underTest.fieldErrors[0].actual).toBe(actual);
    });
  });

  describe('toJSON', () => {
    it('SHOULD include field errors in JSON WHEN toJSON is called', () => {
      // given
      const fieldErrors: ValidationFieldError[] = [
        { field: 'email', message: 'Invalid' },
      ];
      const underTest = new ValidationError('Test', fieldErrors);

      // when
      const json = underTest.toJSON();

      // then
      expect(json.fieldErrors).toEqual(fieldErrors);
    });
  });
});

  describe('NetworkError', () => {
    describe('constructor', () => {
      it('SHOULD create a network error with default values WHEN instantiated', () => {
        // given
        const message = 'Connection failed';

        // when
        const underTest = new NetworkError(message);

        // then
        expect(underTest.name).toBe('NetworkError');
        expect(underTest.type).toBe(ErrorType.NETWORK);
        expect(underTest.networkErrorType).toBe(NetworkErrorType.GENERAL);
        expect(underTest.retryable).toBe(true);
      });

      it('SHOULD create a network error with custom options WHEN options are provided', () => {
        // given
        const message = 'Timeout';
        const options = {
          networkErrorType: NetworkErrorType.TIMEOUT,
          url: 'https://api.example.com',
          method: 'GET',
          statusCode: 408,
          retryable: true,
        };

        // when
        const underTest = new NetworkError(message, options);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.TIMEOUT);
        expect(underTest.url).toBe('https://api.example.com');
        expect(underTest.method).toBe('GET');
        expect(underTest.statusCode).toBe(408);
        expect(underTest.retryable).toBe(true);
      });
    });

    describe('getDefaultUserMessage', () => {
      it('SHOULD return correct message for each network error type', () => {
        // given
        const testCases = [
          { type: NetworkErrorType.CONNECTION_FAILED, expected: 'Unable to connect to the server. Please check your internet connection.' },
          { type: NetworkErrorType.TIMEOUT, expected: 'The request took too long to complete. Please try again.' },
          { type: NetworkErrorType.DNS_ERROR, expected: 'Unable to reach the server. Please check your internet connection.' },
          { type: NetworkErrorType.NETWORK_UNREACHABLE, expected: 'Network is unreachable. Please check your internet connection.' },
          { type: NetworkErrorType.SSL_ERROR, expected: 'Secure connection failed. Please try again later.' },
          { type: NetworkErrorType.ABORTED, expected: 'The request was cancelled.' },
          { type: NetworkErrorType.GENERAL, expected: 'A network error occurred. Please check your connection and try again.' },
        ];

        testCases.forEach(({ type, expected }) => {
          // when
          const underTest = new NetworkError('Test', { networkErrorType: type });

          // then
          expect(underTest.userMessage).toBe(expected);
        });
      });
    });

    describe('fromApiError', () => {
      it('SHOULD convert ApiError to NetworkError WHEN fromApiError is called', () => {
        // given
        const apiError = new ApiError('Network failure', 500);

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest).toBeInstanceOf(NetworkError);
        expect(underTest.statusCode).toBe(500);
        expect(underTest.originalError).toBe(apiError);
      });

      it('SHOULD handle timeout errors WHEN ApiError has ETIMEDOUT code', () => {
        // given
        const apiError = new ApiError('Request timeout', undefined, 'Timeout');
        apiError.code = 'ETIMEDOUT';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.TIMEOUT);
      });

      it('SHOULD handle timeout errors WHEN ApiError message contains timeout', () => {
        // given
        const apiError = new ApiError('Request timeout occurred');

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.TIMEOUT);
      });

      it('SHOULD handle connection refused errors WHEN ApiError has ECONNREFUSED code', () => {
        // given
        const apiError = new ApiError('Connection refused');
        apiError.code = 'ECONNREFUSED';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.CONNECTION_FAILED);
      });

      it('SHOULD handle connection reset errors WHEN ApiError has ECONNRESET code', () => {
        // given
        const apiError = new ApiError('Connection reset');
        apiError.code = 'ECONNRESET';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.CONNECTION_FAILED);
      });

      it('SHOULD handle DNS errors WHEN ApiError has ENOTFOUND code', () => {
        // given
        const apiError = new ApiError('DNS resolution failed');
        apiError.code = 'ENOTFOUND';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.DNS_ERROR);
      });

      it('SHOULD handle network unreachable errors WHEN ApiError has ENETUNREACH code', () => {
        // given
        const apiError = new ApiError('Network unreachable');
        apiError.code = 'ENETUNREACH';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.NETWORK_UNREACHABLE);
      });

      it('SHOULD handle SSL errors WHEN ApiError has CERT_ code', () => {
        // given
        const apiError = new ApiError('SSL certificate error');
        apiError.code = 'CERT_INVALID';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.SSL_ERROR);
      });

      it('SHOULD handle SSL errors WHEN ApiError message contains certificate', () => {
        // given
        const apiError = new ApiError('SSL certificate verification failed');
        apiError.code = 'UNKNOWN'; // Ensure code doesn't match CERT_ pattern

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.SSL_ERROR);
      });

      it('SHOULD handle aborted errors WHEN ApiError has ECONNABORTED code', () => {
        // given
        const apiError = new ApiError('Request aborted');
        apiError.code = 'ECONNABORTED';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.ABORTED);
      });

      it('SHOULD handle aborted errors WHEN ApiError message contains abort', () => {
        // given
        const apiError = new ApiError('Request was aborted by user');

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.ABORTED);
      });

      it('SHOULD handle general errors WHEN ApiError has unknown code', () => {
        // given
        const apiError = new ApiError('Unknown network error');
        apiError.code = 'UNKNOWN_ERROR';

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.GENERAL);
      });

      it('SHOULD use apiError.isRetryable WHEN isRetryable is defined', () => {
        // given
        const apiError = new ApiError('Test error', 500);
        apiError.isRetryable = false; // Explicitly set to false

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.retryable).toBe(false);
      });

      it('SHOULD set requestDetails to undefined WHEN apiError.config is not provided', () => {
        // given
        const apiError = new ApiError('Test error', 500);
        // apiError.config is undefined

        // when
        const underTest = NetworkError.fromApiError(apiError);

        // then
        expect(underTest.context?.requestDetails).toBeUndefined();
      });
    });

    describe('static factory methods', () => {
      it('SHOULD create a connection failed error WHEN connectionFailed is called', () => {
        // given
        const url = 'https://api.example.com';
        const method = 'POST';

        // when
        const underTest = NetworkError.connectionFailed(url, method);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.CONNECTION_FAILED);
        expect(underTest.url).toBe(url);
        expect(underTest.method).toBe(method);
      });

      it('SHOULD create a timeout error WHEN timeout is called', () => {
        // given
        const url = 'https://api.example.com';
        const method = 'GET';
        const timeout = 5000;

        // when
        const underTest = NetworkError.timeout(url, method, timeout);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.TIMEOUT);
        expect(underTest.message).toContain('5000ms');
      });

      it('SHOULD create a timeout error without timeout value WHEN timeout is called without timeout', () => {
        // given
        const url = 'https://api.example.com';
        const method = 'GET';

        // when
        const underTest = NetworkError.timeout(url, method);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.TIMEOUT);
        expect(underTest.message).toBe('Request timeout');
      });

      it('SHOULD create an aborted error WHEN aborted is called', () => {
        // given
        const url = 'https://api.example.com';

        // when
        const underTest = NetworkError.aborted(url);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.ABORTED);
        expect(underTest.retryable).toBe(false);
      });

      it('SHOULD create a DNS error WHEN dnsError is called', () => {
        // given
        const url = 'https://unknown.domain';

        // when
        const underTest = NetworkError.dnsError(url);

        // then
        expect(underTest.networkErrorType).toBe(NetworkErrorType.DNS_ERROR);
        expect(underTest.retryable).toBe(true);
      });
    });

    describe('isRetryableStatusCode', () => {
      it('SHOULD return true for undefined status code', () => {
        // when
        const result = NetworkError['isRetryableStatusCode'](undefined);

        // then
        expect(result).toBe(true);
      });

      it('SHOULD return true for 5xx status codes', () => {
        // given
        const statusCodes = [500, 502, 503, 504, 599];

        statusCodes.forEach(statusCode => {
          // when
          const result = NetworkError['isRetryableStatusCode'](statusCode);

          // then
          expect(result).toBe(true);
        });
      });

      it('SHOULD return true for 429 status code', () => {
        // when
        const result = NetworkError['isRetryableStatusCode'](429);

        // then
        expect(result).toBe(true);
      });

      it('SHOULD return true for 408 status code', () => {
        // when
        const result = NetworkError['isRetryableStatusCode'](408);

        // then
        expect(result).toBe(true);
      });

      it('SHOULD return false for 4xx status codes except 408 and 429', () => {
        // given
        const statusCodes = [400, 401, 403, 404, 422];

        statusCodes.forEach(statusCode => {
          // when
          const result = NetworkError['isRetryableStatusCode'](statusCode);

          // then
          expect(result).toBe(false);
        });
      });

      it('SHOULD return false for 2xx and 3xx status codes', () => {
        // given
        const statusCodes = [200, 201, 301, 302];

        statusCodes.forEach(statusCode => {
          // when
          const result = NetworkError['isRetryableStatusCode'](statusCode);

          // then
          expect(result).toBe(false);
        });
      });
    });

    describe('toJSON', () => {
      it('SHOULD include network-specific fields in JSON WHEN toJSON is called', () => {
        // given
        const underTest = new NetworkError('Test', {
          networkErrorType: NetworkErrorType.TIMEOUT,
          url: 'https://api.example.com',
          method: 'GET',
          retryable: true,
        });

        // when
        const json = underTest.toJSON();

        // then
        expect(json.networkErrorType).toBe(NetworkErrorType.TIMEOUT);
        expect(json.url).toBe('https://api.example.com');
        expect(json.method).toBe('GET');
        expect(json.retryable).toBe(true);
      });
    });
  });

describe('BusinessLogicError', () => {
  describe('constructor', () => {
    it('SHOULD create a business logic error WHEN instantiated', () => {
      // given
      const message = 'Business rule violation';

      // when
      const underTest = new BusinessLogicError(message);

      // then
      expect(underTest.name).toBe('BusinessLogicError');
      expect(underTest.type).toBe(ErrorType.BUSINESS_LOGIC);
      expect(underTest.severity).toBe(ErrorSeverity.WARNING);
      expect(underTest.ruleType).toBe(BusinessRuleType.GENERAL);
    });

    it('SHOULD create error with custom options WHEN options are provided', () => {
      // given
      const message = 'Duplicate user';
      const options = {
        ruleType: BusinessRuleType.DUPLICATE,
        entity: 'User',
        entityId: 123,
        rule: 'unique_email',
      };

      // when
      const underTest = new BusinessLogicError(message, options);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.DUPLICATE);
      expect(underTest.entity).toBe('User');
      expect(underTest.entityId).toBe(123);
      expect(underTest.rule).toBe('unique_email');
    });
  });

  describe('static factory methods', () => {
    it('SHOULD create a duplicate error WHEN duplicate is called', () => {
      // given
      const entity = 'User';
      const entityId = 'user@example.com';

      // when
      const underTest = BusinessLogicError.duplicate(entity, entityId);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.DUPLICATE);
      expect(underTest.entity).toBe(entity);
      expect(underTest.entityId).toBe(entityId);
      expect(underTest.statusCode).toBe(409);
    });

    it('SHOULD create a not found error WHEN notFound is called', () => {
      // given
      const entity = 'Campaign';
      const entityId = 123;

      // when
      const underTest = BusinessLogicError.notFound(entity, entityId);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.NOT_FOUND);
      expect(underTest.entity).toBe(entity);
      expect(underTest.entityId).toBe(entityId);
      expect(underTest.statusCode).toBe(404);
    });

    it('SHOULD create a conflict error WHEN conflict is called', () => {
      // given
      const message = 'Cannot delete active campaign';
      const entity = 'Campaign';

      // when
      const underTest = BusinessLogicError.conflict(message, entity);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.CONFLICT);
      expect(underTest.entity).toBe(entity);
      expect(underTest.statusCode).toBe(409);
    });

    it('SHOULD create an invalid state error WHEN invalidState is called', () => {
      // given
      const message = 'Cannot approve draft';
      const entity = 'Document';
      const currentState = 'draft';

      // when
      const underTest = BusinessLogicError.invalidState(message, entity, currentState);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.INVALID_STATE);
      expect(underTest.context?.metadata?.currentState).toBe(currentState);
    });

    it('SHOULD create a constraint violation error WHEN constraintViolation is called', () => {
      // given
      const rule = 'max_items';
      const message = 'Maximum items exceeded';
      const entity = 'Cart';

      // when
      const underTest = BusinessLogicError.constraintViolation(rule, message, entity);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.CONSTRAINT_VIOLATION);
      expect(underTest.rule).toBe(rule);
      expect(underTest.entity).toBe(entity);
    });

    it('SHOULD create an insufficient permission error WHEN insufficientPermission is called', () => {
      // given
      const action = 'delete';
      const resource = 'Campaign';

      // when
      const underTest = BusinessLogicError.insufficientPermission(action, resource);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.INSUFFICIENT_PERMISSION);
      expect(underTest.statusCode).toBe(403);
    });

    it('SHOULD create a limit exceeded error WHEN limitExceeded is called', () => {
      // given
      const resource = 'Campaigns';
      const limit = 10;
      const current = 15;

      // when
      const underTest = BusinessLogicError.limitExceeded(resource, limit, current);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.LIMIT_EXCEEDED);
      expect(underTest.context?.metadata?.limit).toBe(limit);
      expect(underTest.context?.metadata?.current).toBe(current);
    });

    it('SHOULD create a not allowed error WHEN notAllowed is called', () => {
      // given
      const action = 'Delete';
      const userMessage = 'Cannot delete system resource';
      const entity = 'Resource';

      // when
      const underTest = BusinessLogicError.notAllowed(action, userMessage, entity);

      // then
      expect(underTest.ruleType).toBe(BusinessRuleType.NOT_ALLOWED);
      expect(underTest.userMessage).toBe(userMessage);
    });
  });

  describe('toJSON', () => {
    it('SHOULD include business logic fields in JSON WHEN toJSON is called', () => {
      // given
      const underTest = new BusinessLogicError('Test', {
        ruleType: BusinessRuleType.DUPLICATE,
        rule: 'unique_constraint',
        entity: 'User',
        entityId: 'user123',
      });

      // when
      const json = underTest.toJSON();

      // then
      expect(json.ruleType).toBe(BusinessRuleType.DUPLICATE);
      expect(json.rule).toBe('unique_constraint');
      expect(json.entity).toBe('User');
      expect(json.entityId).toBe('user123');
    });
  });
});

  describe('CFDServiceError', () => {
    describe('constructor', () => {
      it('SHOULD create a CFD service error WHEN instantiated', () => {
        // given
        const message = 'Failed to fetch configurations';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;

        // when
        const underTest = new CFDServiceError(message, operation);

        // then
        expect(underTest.name).toBe('CFDServiceError');
        expect(underTest.type).toBe(ErrorType.SERVICE);
        expect(underTest.operation).toBe(operation);
        expect(underTest.context?.service).toBe('CFDService');
      });

      it('SHOULD create an error with configuration IDs WHEN provided in options', () => {
        // given
        const message = 'Bulk toggle failed';
        const operation = CFDOperationType.BULK_TOGGLE_STATUS;
        const options = { configurationIds: [1, 2, 3] };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.operation).toBe(operation);
        expect(underTest.configurationIds).toEqual(options.configurationIds);
      });

      it('SHOULD create an error with custom severity WHEN severity is provided', () => {
        // given
        const message = 'Test error';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const options = { severity: ErrorSeverity.WARNING };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.severity).toBe(ErrorSeverity.WARNING);
      });

      it('SHOULD create an error with custom user message WHEN userMessage is provided', () => {
        // given
        const message = 'Test error';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const customUserMessage = 'Custom user message';
        const options = { userMessage: customUserMessage };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.userMessage).toBe(customUserMessage);
      });

      it('SHOULD create an error with custom code WHEN code is provided', () => {
        // given
        const message = 'Test error';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const customCode = 'CUSTOM_CODE';
        const options = { code: customCode };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.code).toBe(customCode);
      });

      it('SHOULD create an error with status code WHEN statusCode is provided', () => {
        // given
        const message = 'Test error';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const statusCode = 500;
        const options = { statusCode };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.statusCode).toBe(statusCode);
      });

      it('SHOULD create an error with recoverable false WHEN recoverable is set to false', () => {
        // given
        const message = 'Test error';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const options = { recoverable: false };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.recoverable).toBe(false);
      });

      it('SHOULD create an error with custom context WHEN context is provided', () => {
        // given
        const message = 'Test error';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const customContext = { metadata: { test: 'value' } };
        const options = { context: customContext };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.context?.metadata?.test).toBe('value');
        expect(underTest.context?.service).toBe('CFDService');
        expect(underTest.context?.operation).toBe(operation);
      });

      it('SHOULD create an error with original error WHEN originalError is provided', () => {
        // given
        const message = 'Test error';
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const originalError = new Error('Original error');
        const options = { originalError };

        // when
        const underTest = new CFDServiceError(message, operation, options);

        // then
        expect(underTest.originalError).toBe(originalError);
      });
    });

    describe('getDefaultUserMessage', () => {
      it('SHOULD return correct message for each operation type', () => {
        // given
        const testCases = [
          { operation: CFDOperationType.FETCH_CONFIGURATIONS, expected: 'Failed to load Click Flood Detection configurations. Please try again.' },
          { operation: CFDOperationType.CREATE_CONFIGURATION, expected: 'Failed to create Click Flood Detection configuration. Please check your input and try again.' },
          { operation: CFDOperationType.TOGGLE_STATUS, expected: 'Failed to change configuration status. Please try again.' },
          { operation: CFDOperationType.BULK_TOGGLE_STATUS, expected: 'Failed to update multiple configuration statuses. Please try again.' },
          { operation: CFDOperationType.VALIDATE_CONFIGURATION, expected: 'Configuration validation failed. Please check your input.' },
          { operation: CFDOperationType.TRANSFORM_DATA, expected: 'Failed to process configuration data. Please try again.' },
        ];

        testCases.forEach(({ operation, expected }) => {
          // when
          const underTest = new CFDServiceError('Test', operation);

          // then
          expect(underTest.userMessage).toBe(expected);
        });
      });

      it('SHOULD return default message for unknown operation type', () => {
        // given
        const unknownOperation = 'UNKNOWN_OPERATION' as CFDOperationType;

        // when
        const underTest = new CFDServiceError('Test', unknownOperation);

        // then
        expect(underTest.userMessage).toBe('An error occurred with Click Flood Detection. Please try again.');
      });

      it('SHOULD return custom user message WHEN userMessage is provided in options', () => {
        // given
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const customUserMessage = 'Custom message';
        const options = { userMessage: customUserMessage };

        // when
        const underTest = new CFDServiceError('Test', operation, options);

        // then
        expect(underTest.userMessage).toBe(customUserMessage);
      });
    });

    describe('static factory methods', () => {
      it('SHOULD create a fetch configurations failed error WHEN fetchConfigurationsFailed is called', () => {
        // given
        const originalError = new Error('API error');

        // when
        const underTest = CFDServiceError.fetchConfigurationsFailed(originalError);

        // then
        expect(underTest.operation).toBe(CFDOperationType.FETCH_CONFIGURATIONS);
        expect(underTest.code).toBe('CFD_FETCH_FAILED');
        expect(underTest.originalError).toBe(originalError);
      });

      it('SHOULD create a create configuration failed error WHEN createConfigurationFailed is called', () => {
        // when
        const underTest = CFDServiceError.createConfigurationFailed();

        // then
        expect(underTest.operation).toBe(CFDOperationType.CREATE_CONFIGURATION);
        expect(underTest.code).toBe('CFD_CREATE_FAILED');
        expect(underTest.statusCode).toBe(400);
      });

      it('SHOULD create a create configuration failed error with original error WHEN createConfigurationFailed is called with error', () => {
        // given
        const originalError = new Error('Create failed');
        (originalError as any).userMessage = 'Custom create message';
        (originalError as any).statusCode = 422;

        // when
        const underTest = CFDServiceError.createConfigurationFailed(originalError);

        // then
        expect(underTest.operation).toBe(CFDOperationType.CREATE_CONFIGURATION);
        expect(underTest.message).toBe('Custom create message');
        expect(underTest.statusCode).toBe(422);
        expect(underTest.originalError).toBe(originalError);
      });

      it('SHOULD create a create configuration failed error with fallback message WHEN original error has no userMessage', () => {
        // given
        const originalError = new Error('Create failed');
        (originalError as any).statusCode = 422;

        // when
        const underTest = CFDServiceError.createConfigurationFailed(originalError);

        // then
        expect(underTest.message).toBe('Create failed');
        expect(underTest.statusCode).toBe(422);
      });

      it('SHOULD create a create configuration failed error with fallback message WHEN original error has no userMessage or message', () => {
        // given
        const originalError = new Error('');
        (originalError as any).statusCode = 422;

        // when
        const underTest = CFDServiceError.createConfigurationFailed(originalError);

        // then
        expect(underTest.message).toBe('Failed to create CFD configuration');
        expect(underTest.statusCode).toBe(422);
      });

      it('SHOULD create an update configuration failed error WHEN updateConfigurationFailed is called', () => {
        // when
        const underTest = CFDServiceError.updateConfigurationFailed();

        // then
        expect(underTest.operation).toBe(CFDOperationType.UPDATE_CONFIGURATION);
        expect(underTest.code).toBe('CFD_UPDATE_FAILED');
        expect(underTest.statusCode).toBe(400);
      });

      it('SHOULD create an update configuration failed error with original error WHEN updateConfigurationFailed is called with error', () => {
        // given
        const originalError = new Error('Update failed');
        (originalError as any).userMessage = 'Custom user message';
        (originalError as any).statusCode = 422;

        // when
        const underTest = CFDServiceError.updateConfigurationFailed(originalError);

        // then
        expect(underTest.operation).toBe(CFDOperationType.UPDATE_CONFIGURATION);
        expect(underTest.message).toBe('Custom user message');
        expect(underTest.statusCode).toBe(422);
        expect(underTest.originalError).toBe(originalError);
      });

      it('SHOULD create a toggle status failed error WHEN toggleStatusFailed is called', () => {
        // given
        const configurationId = 456;
        const targetStatus = true;

        // when
        const underTest = CFDServiceError.toggleStatusFailed(configurationId, targetStatus);

        // then
        expect(underTest.operation).toBe(CFDOperationType.TOGGLE_STATUS);
        expect(underTest.configurationId).toBe(configurationId);
        expect(underTest.context?.metadata?.targetStatus).toBe(targetStatus);
        expect(underTest.userMessage).toContain('enable');
      });

      it('SHOULD create a toggle status failed error with disable message WHEN targetStatus is false', () => {
        // given
        const configurationId = 456;
        const targetStatus = false;

        // when
        const underTest = CFDServiceError.toggleStatusFailed(configurationId, targetStatus);

        // then
        expect(underTest.userMessage).toContain('disable');
      });

      it('SHOULD create a toggle status failed error with original error WHEN toggleStatusFailed is called with error', () => {
        // given
        const configurationId = 456;
        const targetStatus = true;
        const originalError = new Error('Toggle failed');

        // when
        const underTest = CFDServiceError.toggleStatusFailed(configurationId, targetStatus, originalError);

        // then
        expect(underTest.originalError).toBe(originalError);
      });

      it('SHOULD create a bulk toggle status failed error WHEN bulkToggleStatusFailed is called', () => {
        // given
        const configurationIds = [1, 2, 3];
        const targetStatus = false;

        // when
        const underTest = CFDServiceError.bulkToggleStatusFailed(configurationIds, targetStatus);

        // then
        expect(underTest.operation).toBe(CFDOperationType.BULK_TOGGLE_STATUS);
        expect(underTest.configurationIds).toEqual(configurationIds);
        expect(underTest.context?.metadata?.targetStatus).toBe(targetStatus);
        expect(underTest.context?.metadata?.configurationCount).toBe(3);
        expect(underTest.userMessage).toContain('disable');
      });

      it('SHOULD create a bulk toggle status failed error with original error WHEN bulkToggleStatusFailed is called with error', () => {
        // given
        const configurationIds = [1, 2, 3];
        const targetStatus = false;
        const originalError = new Error('Bulk update failed');
        (originalError as any).userMessage = 'Custom bulk error message';
        (originalError as any).statusCode = 500;

        // when
        const underTest = CFDServiceError.bulkToggleStatusFailed(configurationIds, targetStatus, originalError);

        // then
        expect(underTest.operation).toBe(CFDOperationType.BULK_TOGGLE_STATUS);
        expect(underTest.message).toBe('Custom bulk error message');
        expect(underTest.statusCode).toBe(500);
        expect(underTest.originalError).toBe(originalError);
      });

      it('SHOULD create a bulk toggle status failed error with fallback message WHEN original error has no userMessage', () => {
        // given
        const configurationIds = [1, 2, 3];
        const targetStatus = false;
        const originalError = new Error('Bulk update failed');
        (originalError as any).statusCode = 500;

        // when
        const underTest = CFDServiceError.bulkToggleStatusFailed(configurationIds, targetStatus, originalError);

        // then
        expect(underTest.message).toBe('Bulk update failed');
        expect(underTest.statusCode).toBe(500);
      });

      it('SHOULD create a bulk toggle status failed error with fallback message WHEN original error has no userMessage or message', () => {
        // given
        const configurationIds = [1, 2, 3];
        const targetStatus = false;
        const originalError = new Error('');
        (originalError as any).statusCode = 500;

        // when
        const underTest = CFDServiceError.bulkToggleStatusFailed(configurationIds, targetStatus, originalError);

        // then
        expect(underTest.message).toBe('Failed to disable 3 CFD configurations');
        expect(underTest.statusCode).toBe(500);
      });

      it('SHOULD create a validation failed error WHEN validationFailed is called', () => {
        // given
        const message = 'Invalid threshold value';

        // when
        const underTest = CFDServiceError.validationFailed(message);

        // then
        expect(underTest.operation).toBe(CFDOperationType.VALIDATE_CONFIGURATION);
        expect(underTest.severity).toBe(ErrorSeverity.WARNING);
        expect(underTest.recoverable).toBe(false);
        expect(underTest.userMessage).toBe(message);
      });

      it('SHOULD create a transformation failed error WHEN transformationFailed is called', () => {
        // given
        const reason = 'Invalid format';

        // when
        const underTest = CFDServiceError.transformationFailed(reason);

        // then
        expect(underTest.operation).toBe(CFDOperationType.TRANSFORM_DATA);
        expect(underTest.code).toBe('CFD_TRANSFORM_FAILED');
      });

      it('SHOULD create a transformation failed error with original error WHEN transformationFailed is called with error', () => {
        // given
        const reason = 'Invalid format';
        const originalError = new Error('Transform failed');

        // when
        const underTest = CFDServiceError.transformationFailed(reason, originalError);

        // then
        expect(underTest.originalError).toBe(originalError);
      });

      it('SHOULD create an invalid response error WHEN invalidResponse is called', () => {
        // given
        const operation = CFDOperationType.FETCH_CONFIGURATIONS;
        const reason = 'Missing data field';

        // when
        const underTest = CFDServiceError.invalidResponse(operation, reason);

        // then
        expect(underTest.code).toBe('CFD_INVALID_RESPONSE');
        expect(underTest.message).toContain(reason);
      });

      it('SHOULD create an empty configuration IDs error WHEN emptyConfigurationIds is called', () => {
        // given
        const operation = CFDOperationType.BULK_TOGGLE_STATUS;

        // when
        const underTest = CFDServiceError.emptyConfigurationIds(operation);

        // then
        expect(underTest.code).toBe('CFD_EMPTY_CONFIGURATION_IDS');
        expect(underTest.severity).toBe(ErrorSeverity.WARNING);
        expect(underTest.recoverable).toBe(false);
        expect(underTest.userMessage).toContain('select at least one');
      });
    });

    describe('toJSON', () => {
      it('SHOULD include CFD-specific fields in JSON WHEN toJSON is called', () => {
        // given
        const underTest = new CFDServiceError(
          'Test',
          CFDOperationType.TOGGLE_STATUS,
          {
            configurationId: 789,
          }
        );

        // when
        const json = underTest.toJSON();

        // then
        expect(json.operation).toBe(CFDOperationType.TOGGLE_STATUS);
        expect(json.configurationId).toBe(789);
      });

      it('SHOULD include configuration IDs array in JSON WHEN configurationIds are provided', () => {
        // given
        const underTest = new CFDServiceError(
          'Test',
          CFDOperationType.BULK_TOGGLE_STATUS,
          {
            configurationIds: [10, 20, 30],
          }
        );

        // when
        const json = underTest.toJSON();

        // then
        expect(json.configurationIds).toEqual([10, 20, 30]);
      });
    });
  });
