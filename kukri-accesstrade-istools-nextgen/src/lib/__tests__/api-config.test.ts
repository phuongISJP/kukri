/**
 * API Config Tests
 * Tests API configuration creation, environment-specific settings, and config merging
 */

import {createApiConfig, createCustomApiConfig, getCurrentApiConfig} from '../api-config';
import {EnvironmentConfig} from '../environment';
import type {ApiServiceConfig} from '@/types/api';
import {ApiError} from '../api-error';

describe('api-config', () => {
  describe('createApiConfig', () => {
    it('SHOULD create development config WHEN isProduction is false WHEN condition is met', () => {
      // given
      const devEnv: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://dev-api.example.com',
        istoolsUrl: 'https://dev-istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(devEnv);

      // then
      expect(config.environment).toBe('development');
      expect(config.baseURL).toBe('https://dev-api.example.com');
      expect(config.retry?.retries).toBe(1);
      expect(config.logging?.enabled).toBe(true);
      expect(config.logging?.logRequests).toBe(true);
      expect(config.logging?.logResponses).toBe(true);
      expect(config.logging?.logLevel).toBe('debug');
      expect(config.logging?.maxBodyLength).toBe(50000);
    });

    it('SHOULD create production config WHEN isProduction is true WHEN condition is met', () => {
      // given
      const prodEnv: EnvironmentConfig = {
        isProduction: true,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'VN',
        isCountrySelectionEnabled: true,
        defaultSelectedCountryCode: 'VN',
      };

      // when
      const config = createApiConfig(prodEnv);

      // then
      expect(config.environment).toBe('production');
      expect(config.baseURL).toBe('https://api.example.com');
      expect(config.retry?.retries).toBe(3);
      expect(config.logging?.enabled).toBe(false);
      expect(config.logging?.logRequests).toBe(false);
      expect(config.logging?.logResponses).toBe(false);
      expect(config.logging?.logLevel).toBe('error');
      expect(config.logging?.maxBodyLength).toBe(1000);
    });

    it('SHOULD set correct timeout values WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.timeout).toEqual({
        request: 30000,
        response: 30000,
      });
    });

    it('SHOULD set correct headers WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.headers).toEqual({
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      });
    });

    it('SHOULD configure custom auth WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.auth).toBeDefined();
      expect(config.auth?.type).toBe('custom');
      expect(config.auth?.customAuthHeader).toBeDefined();
      expect(typeof config.auth?.customAuthHeader).toBe('function');
    });

    it('SHOULD return empty headers from customAuthHeader WHEN called WHEN condition is met', async () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };
      const config = createApiConfig(env);

      // when
      const headers = await config.auth?.customAuthHeader?.({});

      // then
      expect(headers).toEqual({});
    });

    it('SHOULD configure retry settings WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: true,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.retry).toEqual({
        retries: 3,
        retryDelay: 1000,
        retryCondition: expect.any(Function),
        exponentialBackoff: true,
        maxRetryDelay: 10000,
      });
    });

    it('SHOULD return true from retryCondition for 5xx errors WHEN called WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };
      const config = createApiConfig(env);
      const error500 = new ApiError('Server Error', 500);
      const error503 = new ApiError('Service Unavailable', 503);

      // when
      const should500 = config.retry?.retryCondition?.(error500);
      const should503 = config.retry?.retryCondition?.(error503);

      // then
      expect(should500).toBe(true);
      expect(should503).toBe(true);
    });

    it('SHOULD return false from retryCondition for 4xx errors WHEN called WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };
      const config = createApiConfig(env);
      const error400 = new ApiError('Bad Request', 400);
      const error404 = new ApiError('Not Found', 404);

      // when
      const should400 = config.retry?.retryCondition?.(error400);
      const should404 = config.retry?.retryCondition?.(error404);

      // then
      expect(should400).toBe(false);
      expect(should404).toBe(false);
    });

    it('SHOULD return true from retryCondition for network errors WHEN status is undefined WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };
      const config = createApiConfig(env);
      const networkError = new ApiError('Network Error');

      // when
      const shouldRetry = config.retry?.retryCondition?.(networkError);

      // then
      expect(shouldRetry).toBe(true);
    });

    it('SHOULD configure logging with sensitive headers WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.logging?.sensitiveHeaders).toEqual([
        'authorization',
        'cookie',
        'set-cookie',
        'x-api-key',
        'x-accesstrade-user-type',
        'x-correlation-id',
      ]);
    });

    it('SHOULD always log errors WHEN config is created WHEN condition is met', () => {
      // given
      const devEnv: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };
      const prodEnv: EnvironmentConfig = { ...devEnv, isProduction: true };

      // when
      const devConfig = createApiConfig(devEnv);
      const prodConfig = createApiConfig(prodEnv);

      // then
      expect(devConfig.logging?.logErrors).toBe(true);
      expect(prodConfig.logging?.logErrors).toBe(true);
    });

    it('SHOULD configure cache as disabled WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.cache).toEqual({
        enabled: false,
        ttl: 300000,
        maxSize: 100,
        storage: 'memory',
      });
    });

    it('SHOULD configure validateStatus function WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.validateStatus).toBeDefined();
      expect(typeof config.validateStatus).toBe('function');
      expect(config.validateStatus?.(200)).toBe(true);
      expect(config.validateStatus?.(299)).toBe(true);
      expect(config.validateStatus?.(300)).toBe(false);
      expect(config.validateStatus?.(404)).toBe(false);
      expect(config.validateStatus?.(500)).toBe(false);
    });

    it('SHOULD set withCredentials to false WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.withCredentials).toBe(false);
    });

    it('SHOULD set correct content length limits WHEN config is created WHEN condition is met', () => {
      // given
      const env: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api.example.com',
        istoolsUrl: 'https://istools.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };

      // when
      const config = createApiConfig(env);

      // then
      expect(config.maxContentLength).toBe(10 * 1024 * 1024);
      expect(config.maxBodyLength).toBe(10 * 1024 * 1024);
    });

    it('SHOULD handle different country codes WHEN config is created WHEN condition is met', () => {
      // given
      const envID: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api-id.example.com',
        istoolsUrl: 'https://istools-id.example.com',
        countryCode: 'ID',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'ID',
      };
      const envVN: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api-vn.example.com',
        istoolsUrl: 'https://istools-vn.example.com',
        countryCode: 'VN',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'VN',
      };
      const envTH: EnvironmentConfig = {
        isProduction: false,
        apiUrl: 'https://api-th.example.com',
        istoolsUrl: 'https://istools-th.example.com',
        countryCode: 'TH',
        isCountrySelectionEnabled: false,
        defaultSelectedCountryCode: 'TH',
      };

      // when
      const configID = createApiConfig(envID);
      const configVN = createApiConfig(envVN);
      const configTH = createApiConfig(envTH);

      // then
      expect(configID.baseURL).toBe('https://api-id.example.com');
      expect(configVN.baseURL).toBe('https://api-vn.example.com');
      expect(configTH.baseURL).toBe('https://api-th.example.com');
    });
  });

  describe('getCurrentApiConfig', () => {
    it('SHOULD return config for current environment WHEN getCurrentApiConfig is called WHEN condition is met', () => {
      // when
      const config = getCurrentApiConfig();

      // then
      expect(config).toBeDefined();
      expect(config.baseURL).toBeDefined();
      expect(config.environment).toBeDefined();
      expect(config.retry).toBeDefined();
      expect(config.logging).toBeDefined();
    });

    it('SHOULD return consistent config WHEN called multiple times WHEN condition is met', () => {
      // when
      const config1 = getCurrentApiConfig();
      const config2 = getCurrentApiConfig();

      // then
      expect(config1.baseURL).toBe(config2.baseURL);
      expect(config1.environment).toBe(config2.environment);
      expect(config1.retry?.retries).toBe(config2.retry?.retries);
    });
  });

  describe('createCustomApiConfig', () => {
    it('SHOULD merge custom config with base config WHEN createCustomApiConfig is called WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {
        baseURL: 'https://custom-api.example.com',
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.baseURL).toBe('https://custom-api.example.com');

      expect(config.retry).toBeDefined();
      expect(config.logging).toBeDefined();
    });

    it('SHOULD merge timeout overrides WHEN partial timeout is provided WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {
        timeout: {
          request: 60000,
          response: 30000,
        },
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.timeout?.request).toBe(60000);

      expect(config.timeout?.response).toBe(30000);
    });

    it('SHOULD merge headers overrides WHEN additional headers are provided WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {
        headers: {
          'X-Custom-Header': 'custom-value',
        },
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.headers?.['X-Custom-Header']).toBe('custom-value');
      expect(config.headers?.['Content-Type']).toBe('application/json');
      expect(config.headers?.['Accept']).toBe('application/json');
    });

    it('SHOULD merge auth overrides WHEN custom auth is provided WHEN condition is met', () => {
      // given
      const customAuthHeader = async () => ({ 'Authorization': 'Bearer token' });
      const overrides: Partial<ApiServiceConfig> = {
        auth: {
          type: 'bearer',
          token: 'test-token',
          customAuthHeader,
        },
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.auth?.type).toBe('bearer');
      expect(config.auth?.token).toBe('test-token');
      expect(config.auth?.customAuthHeader).toBe(customAuthHeader);
    });

    it('SHOULD merge retry overrides WHEN partial retry config is provided WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {
        retry: {
          retries: 5,
          retryDelay: 2000,
          retryCondition: () => true,
        },
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.retry?.retries).toBe(5);
      expect(config.retry?.retryDelay).toBe(2000);

      expect(config.retry?.exponentialBackoff).toBe(true);
      expect(config.retry?.maxRetryDelay).toBe(10000);
    });

    it('SHOULD merge logging overrides WHEN partial logging config is provided WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {
        logging: {
          enabled: true,
          logRequests: true,
          logResponses: true,
          logErrors: true,
          logLevel: 'info',
        },
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.logging?.enabled).toBe(true);
      expect(config.logging?.logLevel).toBe('info');

      expect(config.logging?.logErrors).toBe(true);
      expect(config.logging?.sensitiveHeaders).toBeDefined();
    });

    it('SHOULD merge cache overrides WHEN custom cache config is provided WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {
        cache: {
          enabled: true,
          ttl: 600000,
          maxSize: 100,
        },
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.cache?.enabled).toBe(true);
      expect(config.cache?.ttl).toBe(600000);

      expect(config.cache?.maxSize).toBe(100);
      expect(config.cache?.storage).toBe('memory');
    });

    it('SHOULD override multiple config sections WHEN multiple overrides are provided WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {
        baseURL: 'https://custom-api.example.com',
        withCredentials: true,
        maxContentLength: 20 * 1024 * 1024,
        timeout: {
          request: 45000,
          response: 30000,
        },
        headers: {
          'X-Custom': 'value',
        },
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.baseURL).toBe('https://custom-api.example.com');
      expect(config.withCredentials).toBe(true);
      expect(config.maxContentLength).toBe(20 * 1024 * 1024);
      expect(config.timeout?.request).toBe(45000);
      expect(config.headers?.['X-Custom']).toBe('value');
    });

    it('SHOULD not affect base config WHEN custom config is created WHEN condition is met', () => {
      // given
      const baseBefore = getCurrentApiConfig();
      const overrides: Partial<ApiServiceConfig> = {
        baseURL: 'https://different-api.example.com',
      };

      // when
      const customConfig = createCustomApiConfig(overrides);
      const baseAfter = getCurrentApiConfig();

      // then
      expect(customConfig.baseURL).toBe('https://different-api.example.com');
      expect(baseBefore.baseURL).toBe(baseAfter.baseURL);
    });

    it('SHOULD handle empty overrides WHEN createCustomApiConfig is called with no overrides WHEN condition is met', () => {
      // given
      const overrides: Partial<ApiServiceConfig> = {};

      // when
      const config = createCustomApiConfig(overrides);
      const baseConfig = getCurrentApiConfig();

      // then
      expect(config.baseURL).toBe(baseConfig.baseURL);
      expect(config.environment).toBe(baseConfig.environment);
      expect(config.retry?.retries).toBe(baseConfig.retry?.retries);
    });

    it('SHOULD handle validateStatus override WHEN custom validation is provided WHEN condition is met', () => {
      // given
      const customValidate = (status: number) => status >= 200 && status < 400;
      const overrides: Partial<ApiServiceConfig> = {
        validateStatus: customValidate,
      };

      // when
      const config = createCustomApiConfig(overrides);

      // then
      expect(config.validateStatus).toBe(customValidate);
      expect(config.validateStatus?.(200)).toBe(true);
      expect(config.validateStatus?.(300)).toBe(true);
      expect(config.validateStatus?.(400)).toBe(false);
    });
  });
});
