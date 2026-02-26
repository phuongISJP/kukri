import {ApiService} from '@/services/ApiService';
import {createCustomApiConfig, getCurrentApiConfig} from '@/lib/api-config';
import {ApiRequestConfig, ApiServiceConfig} from '@/types/api';

let apiServiceInstance: ApiService | null = null;

/**
 * Gets or creates the singleton API service instance
 */
export function getApiService(): ApiService {
  if (!apiServiceInstance) {
    const config = getCurrentApiConfig();
    apiServiceInstance = new ApiService(config);

    setupAuthenticationIntegration(apiServiceInstance);
  }

  return apiServiceInstance;
}

/**
 * Creates a new API service instance with custom configuration
 */
export function createApiService(config: Partial<ApiServiceConfig>): ApiService {
  const fullConfig = createCustomApiConfig(config);
  const service = new ApiService(fullConfig);

  setupAuthenticationIntegration(service);

  return service;
}

/**
 * Resets the singleton instance (useful for testing or environment changes)
 */
export function resetApiService(): void {
  if (apiServiceInstance) {
    apiServiceInstance.cancelAllRequests();
  }
  apiServiceInstance = null;
}

/**
 * Sets up authentication integration with the existing auth system
 */
function setupAuthenticationIntegration(service: ApiService): void {
  service.addRequestInterceptor({
    onFulfilled: async (config: ApiRequestConfig) => {
      try {
        if (typeof window !== 'undefined') {
          const authHeaders = await getAuthHeadersFromContext();
          if (authHeaders) {
            config.headers = { ...config.headers, ...authHeaders };
          } else {
          }
        }
      } catch (error) {
        console.warn('Failed to get auth headers:', error);
      }

      return config;
    },
    priority: 100, 
  });

  service.addResponseInterceptor({
    onRejected: async (error) => {
      if (error.status === 401) {
        if (typeof window !== 'undefined') {
          handleAuthError();
        }
      }
      throw error;
    },
    priority: 90,
  });
}

/**
 * Gets authentication headers from the auth context
 */
async function getAuthHeadersFromContext(): Promise<Record<string, string> | null> {
  try {
    if (typeof window !== 'undefined' && typeof document !== 'undefined' && document.readyState !== 'loading') {
      const { getAuthHeaders } = await import('@/lib/auth-helpers');
      const headers = await getAuthHeaders();
      return headers ? { ...headers } : null;
    }
  } catch {
  }
  return null;
}

/**
 * Handles authentication errors
 */
function handleAuthError(): void {
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('api-auth-error', {
        detail: { message: 'Authentication failed' }
      }));
    }
  } catch (error) {
    console.error('Failed to handle auth error:', error);
  }
}

/**
 * Updates the API service configuration
 */
export function updateApiServiceConfig(config: Partial<ApiServiceConfig>): void {
  const service = getApiService();
  service.setConfig(config);
}

/**
 * Gets the current API service configuration
 */
export function getApiServiceConfig(): ApiServiceConfig {
  const service = getApiService();
  return service.getConfig();
}

/**
 * Convenience methods for common API operations
 */
export const api = {
  get: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().get<T>(url, config),
  post: <T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig) => getApiService().post<T>(url, data, config),
  put: <T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig) => getApiService().put<T>(url, data, config),
  patch: <T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig) => getApiService().patch<T>(url, data, config),
  delete: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().delete<T>(url, config),
  head: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().head<T>(url, config),
  options: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().options<T>(url, config),
  request: <T = unknown>(config: ApiRequestConfig) => getApiService().request<T>(config),

  /** Mock API methods for testing and development */
  getMock: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().getMock<T>(url, config),
  postMock: <T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig) => getApiService().postMock<T>(url, data, config),
  putMock: <T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig) => getApiService().putMock<T>(url, data, config),
  patchMock: <T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig) => getApiService().patchMock<T>(url, data, config),
  deleteMock: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().deleteMock<T>(url, config),
  headMock: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().headMock<T>(url, config),
  optionsMock: <T = unknown>(url: string, config?: ApiRequestConfig) => getApiService().optionsMock<T>(url, config),
  getWithDelay: <T = unknown>(url: string, config?: ApiRequestConfig & { mockDelay?: number }) => getApiService().getMockWithDelay<T>(url, config),
  postWithDelay: <T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig & { mockDelay?: number }) => getApiService().postMockWithDelay<T>(url, data, config),
};

export default getApiService;