import {ApiServiceConfig} from '@/types/api';
import {currentEnv, EnvironmentConfig} from '@/lib/environment';

/**
 * Creates API service configuration based on environment
 */
export function createApiConfig(envConfig: EnvironmentConfig): ApiServiceConfig {
  const isDevelopment = !envConfig.isProduction;
  const environment = envConfig.isProduction ? 'production' : 'development';

  return {
    baseURL: envConfig.apiUrl,
    mockBaseUrl: envConfig.mockApiUrl,
    environment,
    timeout: {
      request: 30000,
      response: 30000,
    },
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    auth: {
      type: 'custom',
      customAuthHeader: async () => {
        return {};
      },
    },
    retry: {
      retries: isDevelopment ? 1 : 3,
      retryDelay: 1000,
      retryCondition: (error) => {
        if (!error.status) return true;
        return error.status >= 500 && error.status <= 599;
      },
      exponentialBackoff: true,
      maxRetryDelay: 10000,
    },
    logging: {
      enabled: isDevelopment,
      logRequests: isDevelopment,
      logResponses: isDevelopment,
      logErrors: true,
      logLevel: isDevelopment ? 'debug' : 'error',
      sensitiveHeaders: [
        'authorization',
        'cookie',
        'set-cookie',
        'x-api-key',
        'x-accesstrade-user-type',
        'x-correlation-id',
      ],
      maxBodyLength: isDevelopment ? 50000 : 1000,
    },
    cache: {
      enabled: false,
      ttl: 300000, 
      maxSize: 100,
      storage: 'memory',
    },
    validateStatus: (status) => status >= 200 && status < 300,
    withCredentials: false,
    maxContentLength: 10 * 1024 * 1024, 
    maxBodyLength: 10 * 1024 * 1024, 
  };
}


/**
 * Gets the API configuration for the current environment
 */
export function getCurrentApiConfig(): ApiServiceConfig {
  return createApiConfig(currentEnv);
}

/**
 * Creates a custom API configuration with overrides
 */
export function createCustomApiConfig(overrides: Partial<ApiServiceConfig>): ApiServiceConfig {
  const baseConfig = getCurrentApiConfig();

  const mergeConfig = <T>(base?: T, override?: Partial<T>): T => {
    return { ...base, ...override } as T;
  };

  return {
    ...baseConfig,
    ...overrides,
    timeout: mergeConfig(baseConfig.timeout, overrides.timeout),
    headers: mergeConfig(baseConfig.headers, overrides.headers),
    auth: mergeConfig(baseConfig.auth, overrides.auth),
    retry: mergeConfig(baseConfig.retry, overrides.retry),
    logging: mergeConfig(baseConfig.logging, overrides.logging),
    cache: mergeConfig(baseConfig.cache, overrides.cache),
  };
}