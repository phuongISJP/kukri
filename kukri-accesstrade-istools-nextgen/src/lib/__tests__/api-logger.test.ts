/**
 * API Logger Tests
 * Tests logging functionality including request/response/error logging, sanitization, and log management
 */

import {ApiLogger} from '../api-logger';
import {ApiError} from '../api-error';
import type {ApiRequestConfig, ApiResponse, LoggingConfig} from '@/types/api';

describe('ApiLogger', () => {
  let logger: ApiLogger;
  let defaultConfig: LoggingConfig;

  beforeEach(() => {
    defaultConfig = {
      enabled: true,
      logRequests: true,
      logResponses: true,
      logErrors: true,
      logLevel: 'debug',
      sensitiveHeaders: ['authorization', 'cookie', 'x-api-key'],
      maxBodyLength: 1000,
    };
    logger = new ApiLogger(defaultConfig);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('SHOULD initialize with provided config WHEN ApiLogger is instantiated WHEN condition is met', () => {
      // when
      const newLogger = new ApiLogger(defaultConfig);

      // then
      expect(newLogger).toBeInstanceOf(ApiLogger);
      expect(newLogger.getLogs()).toEqual([]);
    });
  });

  describe('logRequest', () => {
    it('SHOULD log request WHEN logRequest is called WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET',
        url: '/api/test',
        baseURL: 'https://api.example.com',
        headers: { 'Content-Type': 'application/json' },
      };

      // when
      logger.logRequest(config, 'correlation-123');

      // then
      const logs = logger.getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0]).toMatchObject({
        level: 'info',
        type: 'request',
        method: 'GET',
        correlationId: 'correlation-123',
      });
      expect(logs[0].message).toContain('GET');
      expect(logs[0].message).toContain('https://api.example.com/api/test');
    });

    it('SHOULD not log WHEN logging is disabled WHEN condition is met', () => {
      // given
      const disabledLogger = new ApiLogger({ ...defaultConfig, enabled: false });
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test' };

      // when
      disabledLogger.logRequest(config);

      // then
      expect(disabledLogger.getLogs()).toHaveLength(0);
    });

    it('SHOULD not log WHEN logRequests is false WHEN condition is met', () => {
      // given
      const noRequestLogger = new ApiLogger({ ...defaultConfig, logRequests: false });
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test' };

      // when
      noRequestLogger.logRequest(config);

      // then
      expect(noRequestLogger.getLogs()).toHaveLength(0);
    });

    it('SHOULD sanitize sensitive headers WHEN logRequest is called WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'POST',
        url: '/api/auth',
        headers: {
          'Authorization': 'Bearer secret-token',
          'Content-Type': 'application/json',
          'cookie': 'session=abc123',
        },
      };

      // when
      logger.logRequest(config);

      // then
      const logs = logger.getLogs();
      const logData = logs[0].data as ApiRequestConfig;
      expect(logData.headers?.['Authorization']).toBe('[REDACTED]');
      expect(logData.headers?.['cookie']).toBe('[REDACTED]');
      expect(logData.headers?.['Content-Type']).toBe('application/json');
    });

    it('SHOULD truncate large request body WHEN body exceeds maxBodyLength WHEN condition is met', () => {
      // given
      const largeData = { message: 'x'.repeat(2000) };
      const config: ApiRequestConfig = {
        method: 'POST',
        url: '/api/data',
        data: largeData,
      };

      // when
      logger.logRequest(config);

      // then
      const logs = logger.getLogs();
      const logData = logs[0].data as ApiRequestConfig;
      expect(typeof logData.data).toBe('string');
      expect(logData.data).toContain('[Data too large:');
    });

    it('SHOULD build full URL with query params WHEN params are provided WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET',
        url: '/api/users',
        baseURL: 'https://api.example.com',
        params: { page: 1, limit: 10, filter: 'active' },
      };

      // when
      logger.logRequest(config);

      // then
      const logs = logger.getLogs();
      expect(logs[0].url).toContain('page=1');
      expect(logs[0].url).toContain('limit=10');
      expect(logs[0].url).toContain('filter=active');
    });

    it('SHOULD use default method GET WHEN method is not provided WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = { url: '/api/test' };

      // when
      logger.logRequest(config);

      // then
      const logs = logger.getLogs();
      expect(logs[0].method).toBe('GET');
    });
  });

  describe('logResponse', () => {
    it('SHOULD log response WHEN logResponse is called WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: { method: 'GET', url: '/api/test' },
      };

      // when
      logger.logResponse(response, 150, 'correlation-456');

      // then
      const logs = logger.getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0]).toMatchObject({
        level: 'info',
        type: 'response',
        status: 200,
        duration: 150,
        correlationId: 'correlation-456',
      });
      expect(logs[0].message).toContain('200');
      expect(logs[0].message).toContain('OK');
      expect(logs[0].message).toContain('150ms');
    });

    it('SHOULD not log WHEN logging is disabled WHEN condition is met', () => {
      // given
      const disabledLogger = new ApiLogger({ ...defaultConfig, enabled: false });
      const response: ApiResponse = {
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      };

      // when
      disabledLogger.logResponse(response);

      // then
      expect(disabledLogger.getLogs()).toHaveLength(0);
    });

    it('SHOULD not log WHEN logResponses is false WHEN condition is met', () => {
      // given
      const noResponseLogger = new ApiLogger({ ...defaultConfig, logResponses: false });
      const response: ApiResponse = {
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      };

      // when
      noResponseLogger.logResponse(response);

      // then
      expect(noResponseLogger.getLogs()).toHaveLength(0);
    });

    it('SHOULD sanitize sensitive response headers WHEN logResponse is called WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {
          'authorization': 'Bearer token',
          'cookie': 'session=xyz',
          'content-type': 'application/json',
        },
        config: {},
      };

      // when
      logger.logResponse(response);

      // then
      const logs = logger.getLogs();
      const logData = logs[0].data as { headers: Record<string, string> };
      expect(logData.headers['authorization']).toBe('[REDACTED]');
      expect(logData.headers['cookie']).toBe('[REDACTED]');
      expect(logData.headers['content-type']).toBe('application/json');
    });

    it('SHOULD truncate large response body WHEN body exceeds maxBodyLength WHEN condition is met', () => {
      // given
      const largeData = { items: Array.from({ length: 1000 }, (_, i) => ({ id: i })) };
      const response: ApiResponse = {
        data: largeData,
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      };

      // when
      logger.logResponse(response);

      // then
      const logs = logger.getLogs();
      const logData = logs[0].data as { data: unknown };
      expect(typeof logData.data).toBe('string');
      expect(logData.data).toContain('[Response too large:');
    });

    it('SHOULD include duration in message WHEN duration is provided WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: { method: 'GET', url: '/api/test' },
      };

      // when
      logger.logResponse(response, 250);

      // then
      const logs = logger.getLogs();
      expect(logs[0].message).toContain('(250ms)');
    });

    it('SHOULD not include duration in message WHEN duration is not provided WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: { method: 'GET', url: '/api/test' },
      };

      // when
      logger.logResponse(response);

      // then
      const logs = logger.getLogs();
      expect(logs[0].message).not.toContain('ms)');
    });
  });

  describe('logError', () => {
    it('SHOULD log error WHEN logError is called WHEN condition is met', () => {
      // given
      const error = new ApiError('Request failed', 500, 'Internal Server Error', {
        method: 'POST',
        url: '/api/submit',
      });

      // when
      logger.logError(error, 'correlation-789');

      // then
      const logs = logger.getLogs();
      expect(logs).toHaveLength(1);
      expect(logs[0]).toMatchObject({
        level: 'error',
        type: 'error',
        status: 500,
        correlationId: 'correlation-789',
      });
      expect(logs[0].message).toContain('Error: Request failed');
    });

    it('SHOULD not log WHEN logging is disabled WHEN condition is met', () => {
      // given
      const disabledLogger = new ApiLogger({ ...defaultConfig, enabled: false });
      const error = new ApiError('Test error', 500);

      // when
      disabledLogger.logError(error);

      // then
      expect(disabledLogger.getLogs()).toHaveLength(0);
    });

    it('SHOULD not log WHEN logErrors is false WHEN condition is met', () => {
      // given
      const noErrorLogger = new ApiLogger({ ...defaultConfig, logErrors: false });
      const error = new ApiError('Test error', 500);

      // when
      noErrorLogger.logError(error);

      // then
      expect(noErrorLogger.getLogs()).toHaveLength(0);
    });

    it('SHOULD include error details WHEN logError is called WHEN condition is met', () => {
      // given
      const error = new ApiError('Network error', 503, 'Service Unavailable', {
        method: 'GET',
        url: '/api/data',
      });
      error.code = 'NETWORK_ERROR';
      error.isRetryable = true;
      error.retryCount = 2;

      // when
      logger.logError(error);

      // then
      const logs = logger.getLogs();
      const logData = logs[0].data as {
        message: string;
        status: number;
        code: string;
        isRetryable: boolean;
        retryCount: number;
      };
      expect(logData.message).toBe('Network error');
      expect(logData.status).toBe(503);
      expect(logData.code).toBe('NETWORK_ERROR');
      expect(logData.isRetryable).toBe(true);
      expect(logData.retryCount).toBe(2);
    });

    it('SHOULD use error correlationId WHEN correlationId not provided WHEN condition is met', () => {
      // given
      const error = new ApiError('Test error', 500);
      error.correlationId = 'error-correlation-id';

      // when
      logger.logError(error);

      // then
      const logs = logger.getLogs();
      expect(logs[0].correlationId).toBe('error-correlation-id');
    });

    it('SHOULD prioritize provided correlationId WHEN both are available WHEN condition is met', () => {
      // given
      const error = new ApiError('Test error', 500);
      error.correlationId = 'error-correlation-id';

      // when
      logger.logError(error, 'provided-correlation-id');

      // then
      const logs = logger.getLogs();
      expect(logs[0].correlationId).toBe('provided-correlation-id');
    });
  });

  describe('customLogger', () => {
    it('SHOULD call custom logger WHEN customLogger is configured WHEN condition is met', () => {
      // given
      const customLogger = jest.fn();
      const loggerWithCustom = new ApiLogger({
        ...defaultConfig,
        customLogger,
      });
      const config: ApiRequestConfig = { method: 'GET', url: '/api/test' };

      // when
      loggerWithCustom.logRequest(config);

      // then
      expect(customLogger).toHaveBeenCalledWith(
        'info',
        expect.stringContaining('GET'),
        expect.any(Object)
      );
    });

    it('SHOULD call custom logger for all log types WHEN configured WHEN condition is met', () => {
      // given
      const customLogger = jest.fn();
      const loggerWithCustom = new ApiLogger({
        ...defaultConfig,
        customLogger,
      });

      // when
      loggerWithCustom.logRequest({ method: 'GET', url: '/api/test' });
      loggerWithCustom.logResponse({
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      });
      loggerWithCustom.logError(new ApiError('Error', 500));

      // then
      expect(customLogger).toHaveBeenCalledTimes(3);
      expect(customLogger).toHaveBeenCalledWith('info', expect.any(String), expect.any(Object));
      expect(customLogger).toHaveBeenCalledWith('error', expect.any(String), expect.any(Object));
    });
  });

  describe('getLogs', () => {
    it('SHOULD return all logs WHEN getLogs is called without limit WHEN condition is met', () => {
      // given
      logger.logRequest({ method: 'GET', url: '/api/1' });
      logger.logRequest({ method: 'GET', url: '/api/2' });
      logger.logRequest({ method: 'GET', url: '/api/3' });

      // when
      const logs = logger.getLogs();

      // then
      expect(logs).toHaveLength(3);
    });

    it('SHOULD return limited logs WHEN limit is provided WHEN condition is met', () => {
      // given
      for (let i = 0; i < 10; i++) {
        logger.logRequest({ method: 'GET', url: `/api/${i}` });
      }

      // when
      const logs = logger.getLogs(5);

      // then
      expect(logs).toHaveLength(5);
    });

    it('SHOULD return most recent logs WHEN limit is smaller than total WHEN condition is met', () => {
      // given
      logger.logRequest({ method: 'GET', url: '/api/1' });
      logger.logRequest({ method: 'GET', url: '/api/2' });
      logger.logRequest({ method: 'GET', url: '/api/3' });

      // when
      const logs = logger.getLogs(2);

      // then
      expect(logs).toHaveLength(2);
      expect(logs[0].url).toContain('/api/2');
      expect(logs[1].url).toContain('/api/3');
    });

    it('SHOULD return empty array WHEN no logs exist WHEN condition is met', () => {
      // when
      const logs = logger.getLogs();

      // then
      expect(logs).toEqual([]);
    });
  });

  describe('clearLogs', () => {
    it('SHOULD remove all logs WHEN clearLogs is called WHEN condition is met', () => {
      // given
      logger.logRequest({ method: 'GET', url: '/api/1' });
      logger.logRequest({ method: 'GET', url: '/api/2' });
      expect(logger.getLogs()).toHaveLength(2);

      // when
      logger.clearLogs();

      // then
      expect(logger.getLogs()).toEqual([]);
    });
  });

  describe('updateConfig', () => {
    it('SHOULD update logger configuration WHEN updateConfig is called WHEN condition is met', () => {
      // given
      const newConfig: Partial<LoggingConfig> = {
        logRequests: false,
        logResponses: false,
      };

      // when
      logger.updateConfig(newConfig);
      logger.logRequest({ method: 'GET', url: '/api/test' });
      logger.logResponse({
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      });

      // then
      expect(logger.getLogs()).toHaveLength(0);
    });

    it('SHOULD merge with existing config WHEN partial config is provided WHEN condition is met', () => {
      // given
      logger.logRequest({ method: 'GET', url: '/api/test' });
      expect(logger.getLogs()).toHaveLength(1);

      // when
      logger.updateConfig({ maxBodyLength: 5000 });
      logger.logRequest({ method: 'GET', url: '/api/test2' });

      // then - should still log (enabled=true preserved)
      expect(logger.getLogs()).toHaveLength(2);
    });
  });

  describe('log rotation', () => {
    it('SHOULD limit log entries to maxLogEntries WHEN logs exceed limit WHEN condition is met', () => {
      // given - create logger and fill beyond max (1000)
      for (let i = 0; i < 1050; i++) {
        logger.logRequest({ method: 'GET', url: `/api/${i}` });
      }

      // when
      const logs = logger.getLogs();

      // then - should be capped at 1000
      expect(logs.length).toBeLessThanOrEqual(1000);
    });

    it('SHOULD keep most recent logs WHEN rotation occurs WHEN condition is met', () => {
      // given
      for (let i = 0; i < 1050; i++) {
        logger.logRequest({ method: 'GET', url: `/api/${i}` });
      }

      // when
      const logs = logger.getLogs();

      // then - should have recent logs
      const lastLog = logs[logs.length - 1];
      expect(lastLog.url).toContain('/api/1049');
    });
  });

  describe('sanitization', () => {
    it('SHOULD sanitize case-insensitive sensitive headers WHEN logging WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET',
        url: '/api/test',
        headers: {
          'Authorization': 'Bearer token',
          'COOKIE': 'session=abc',
          'X-Api-Key': 'secret',
        },
      };

      // when
      logger.logRequest(config);

      // then
      const logs = logger.getLogs();
      const logData = logs[0].data as ApiRequestConfig;
      expect(logData.headers?.['Authorization']).toBe('[REDACTED]');
      expect(logData.headers?.['COOKIE']).toBe('[REDACTED]');
      expect(logData.headers?.['X-Api-Key']).toBe('[REDACTED]');
    });

    it('SHOULD use custom sensitive headers WHEN provided in config WHEN condition is met', () => {
      // given
      const customLogger = new ApiLogger({
        ...defaultConfig,
        sensitiveHeaders: ['x-custom-token', 'x-secret'],
      });
      const config: ApiRequestConfig = {
        method: 'GET',
        url: '/api/test',
        headers: {
          'x-custom-token': 'token123',
          'x-secret': 'secret456',
          'content-type': 'application/json',
        },
      };

      // when
      customLogger.logRequest(config);

      // then
      const logs = customLogger.getLogs();
      const logData = logs[0].data as ApiRequestConfig;
      expect(logData.headers?.['x-custom-token']).toBe('[REDACTED]');
      expect(logData.headers?.['x-secret']).toBe('[REDACTED]');
      expect(logData.headers?.['content-type']).toBe('application/json');
    });

    it('SHOULD not truncate small bodies WHEN body is under maxBodyLength WHEN condition is met', () => {
      // given
      const smallData = { message: 'short message' };
      const config: ApiRequestConfig = {
        method: 'POST',
        url: '/api/data',
        data: smallData,
      };

      // when
      logger.logRequest(config);

      // then
      const logs = logger.getLogs();
      const logData = logs[0].data as ApiRequestConfig;
      expect(logData.data).toEqual(smallData);
    });
  });

  describe('edge cases', () => {
    it('SHOULD handle missing config fields WHEN logging request WHEN condition is met', () => {
      // given
      const minimalConfig: ApiRequestConfig = {};

      // when/then
      expect(() => logger.logRequest(minimalConfig)).not.toThrow();
      const logs = logger.getLogs();
      expect(logs).toHaveLength(1);
    });

    it('SHOULD handle missing response config WHEN logging response WHEN condition is met', () => {
      // given
      const response: ApiResponse = {
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: undefined,
      };

      // when/then
      expect(() => logger.logResponse(response)).not.toThrow();
      const logs = logger.getLogs();
      expect(logs).toHaveLength(1);
    });

    it('SHOULD handle empty headers object WHEN sanitizing WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET',
        url: '/api/test',
        headers: {},
      };

      // when/then
      expect(() => logger.logRequest(config)).not.toThrow();
    });

    it('SHOULD handle null data WHEN logging WHEN condition is met', () => {
      // given
      const config: ApiRequestConfig = {
        method: 'POST',
        url: '/api/test',
        data: null,
      };

      // when/then
      expect(() => logger.logRequest(config)).not.toThrow();
    });

    it('SHOULD throw error for circular references in data WHEN logging WHEN condition is met', () => {
      // given
      const circular: { self?: unknown } = {};
      circular.self = circular;
      const config: ApiRequestConfig = {
        method: 'POST',
        url: '/api/test',
        data: circular,
      };

      // when/then - JSON.stringify will throw for circular refs
      expect(() => logger.logRequest(config)).toThrow();
    });
  });
});
