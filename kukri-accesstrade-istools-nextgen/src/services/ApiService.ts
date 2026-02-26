import {
    ApiError as ApiErrorInterface,
    ApiRequestConfig,
    ApiResponse,
    ApiServiceConfig,
    ApiServiceInstance,
    RequestInterceptor,
    ResponseInterceptor,
} from '@/types/api';
import {ApiError} from '@/lib/api-error';
import {ApiCache} from '@/lib/api-cache';
import {ApiLogger} from '@/lib/api-logger';
import {InterceptorManager} from '@/lib/api-interceptors';
import {
    applyMockDelay,
    shouldSimulateError,
    getSimulatedErrorStatus,
    generateMockErrorResponse,
    shouldUseMock,
    isMockEnabled
} from '@/utils/mock.utils';

export class ApiService implements ApiServiceInstance {
  private config: ApiServiceConfig;
  private cache: ApiCache;
  private logger: ApiLogger;
  private interceptors: InterceptorManager;
  private requestQueue: Map<string, AbortController> = new Map();

  constructor(config: ApiServiceConfig) {
    this.config = this.mergeWithDefaults(config);
    this.cache = new ApiCache(this.config.cache!);
    this.logger = new ApiLogger(this.config.logging!);
    this.interceptors = new InterceptorManager();

    this.setupDefaultInterceptors();
  }

  /**
   * Merges user config with default configuration
   */
  private mergeWithDefaults(config: ApiServiceConfig): ApiServiceConfig {
    const defaults: Partial<ApiServiceConfig> = {
      timeout: {
        request: 30000,
        response: 30000,
      },
      headers: {
        'Content-Type': 'application/json',
      },
      retry: {
        retries: 3,
        retryDelay: 1000,
        retryCondition: (error: ApiErrorInterface) => error.isRetryable || false,
        exponentialBackoff: true,
        maxRetryDelay: 10000,
      },
      logging: {
        enabled: config.environment !== 'production',
        logRequests: true,
        logResponses: true,
        logErrors: true,
        logLevel: config.environment === 'development' ? 'debug' : 'info',
        sensitiveHeaders: ['authorization', 'cookie', 'set-cookie', 'x-api-key'],
        maxBodyLength: 10000,
      },
      cache: {
        enabled: false,
        ttl: 300000, 
        maxSize: 100,
      },
      validateStatus: (status: number) => status >= 200 && status < 300,
      withCredentials: false,
      maxContentLength: 10 * 1024 * 1024,
      maxBodyLength: 10 * 1024 * 1024,
    };

    // Deep merge for nested objects like retry, timeout, logging, cache
    const merged = { ...defaults, ...config };
    if (config.retry && defaults.retry) {
      merged.retry = { ...defaults.retry, ...config.retry };
    }
    if (config.timeout && defaults.timeout) {
      merged.timeout = { ...defaults.timeout, ...config.timeout };
    }
    if (config.logging && defaults.logging) {
      merged.logging = { ...defaults.logging, ...config.logging };
    }
    if (config.cache && defaults.cache) {
      merged.cache = { ...defaults.cache, ...config.cache };
    }

    return merged as ApiServiceConfig;
  }

  /**
   * Sets up default interceptors for common functionality
   */
  private setupDefaultInterceptors(): void {
    this.addRequestInterceptor({
      onFulfilled: async (config) => {
        if (this.config.auth) {
          const authHeaders = await this.generateAuthHeaders(config);
          config.headers = { ...config.headers, ...authHeaders };
        }
        return config;
      },
      priority: 100,
    });

    this.addRequestInterceptor({
      onFulfilled: (config) => {
        if (!config.baseURL && this.config.baseURL) {
          config.baseURL = this.config.baseURL;
        }
        config.headers = { ...this.config.headers, ...config.headers };
        return config;
      },
      priority: 90,
    });

    this.addResponseInterceptor({
      onRejected: async (error) => {
        if (error instanceof ApiError && this.shouldRetry(error)) {
          return this.retryRequest(error);
        }
        throw error;
      },
      priority: 100,
    });
  }

  /**
   * Generic request method that all HTTP methods use
   */
  public async request<T = unknown>(config: ApiRequestConfig): Promise<ApiResponse<T>> {
    const correlationId = this.generateCorrelationId();
    const startTime = Date.now();

    try {
      const processedConfig = await this.interceptors.processRequest(config);

      if (processedConfig.method === 'GET' && this.config.cache?.enabled) {
        const cachedResponse = await this.cache.get<T>(processedConfig);
        if (cachedResponse) {
          this.logger.logResponse(
            { data: cachedResponse, status: 200, statusText: 'OK', headers: {}, config: processedConfig },
            Date.now() - startTime,
            correlationId
          );
          return { data: cachedResponse, status: 200, statusText: 'OK', headers: {}, config: processedConfig };
        }
      }

      this.logger.logRequest(processedConfig, correlationId);

      const response = await this.makeHttpRequest<T>(processedConfig, correlationId);

      if (processedConfig.method === 'GET' && this.config.cache?.enabled && response.status >= 200 && response.status < 300) {
        await this.cache.set(processedConfig, response.data);
      }

      const processedResponse = await this.interceptors.processResponse(response) as ApiResponse<T>;

      this.logger.logResponse(processedResponse, Date.now() - startTime, correlationId);

      return processedResponse;
    } catch (error) {
      const apiError = ApiError.create(error, config);
      apiError.correlationId = correlationId;

      this.logger.logError(apiError, correlationId);

      return await this.interceptors.processError(apiError) as ApiResponse<T>;
    }
  }

  /**
   * Makes the actual HTTP request using fetch API
   */
  private async makeHttpRequest<T>(config: ApiRequestConfig, correlationId: string): Promise<ApiResponse<T>> {
    const { method = 'GET', headers = {}, data, timeout, responseType = 'json', signal } = config;
    const url = this.buildUrl(config);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout || this.config.timeout?.request || 30000);

    this.requestQueue.set(correlationId, controller);

    try {
      const fetchOptions: RequestInit = {
        method,
        headers: {
          ...headers,
          'X-Correlation-ID': correlationId,
        },
        signal: signal || controller.signal,
        credentials: this.config.withCredentials ? 'include' : 'same-origin',
      };

      if (data && ['POST', 'PUT', 'PATCH'].includes(method)) {
        if (this.config.transformRequest) {
          const transformed = this.config.transformRequest(data, fetchOptions.headers as Record<string, string>);
          fetchOptions.body = transformed as BodyInit;
        } else {
          fetchOptions.body = typeof data === 'string' ? data : JSON.stringify(data);
        }
      }

      const response = await fetch(url, fetchOptions);
      clearTimeout(timeoutId);

      let responseData: T;
      
      // Handle 204 No Content and empty responses
      const contentLength = response.headers.get?.('content-length');
      if (response.status === 204 || contentLength === '0') {
        responseData = null as unknown as T;
      } else {
        switch (responseType) {
          case 'json':
            const text = await response.text();
            responseData = text ? JSON.parse(text) : null as unknown as T;
            break;
          case 'text':
            responseData = await response.text() as unknown as T;
            break;
          case 'blob':
            responseData = await response.blob() as unknown as T;
            break;
          case 'arrayBuffer':
            responseData = await response.arrayBuffer() as unknown as T;
            break;
          case 'formData':
            responseData = await response.formData() as unknown as T;
            break;
          default:
            const defaultText = await response.text();
            responseData = defaultText ? JSON.parse(defaultText) : null as unknown as T;
        }
      }

      if (this.config.transformResponse) {
        responseData = this.config.transformResponse(responseData) as T;
      }

      const apiResponse: ApiResponse<T> = {
        data: responseData,
        status: response.status,
        statusText: response.statusText,
        headers: this.parseHeaders(response.headers),
        config,
      };

      const isValidStatus = this.config.validateStatus ? this.config.validateStatus(response.status) : (response.status >= 200 && response.status < 300);

      if (!isValidStatus) {
        // Extract errorMessage from API response body
        const errorMessage = this.extractErrorMessage(responseData);

        throw new ApiError(
          errorMessage || `Request failed with status ${response.status}`,
          response.status,
          response.statusText,
          config,
          null,
          apiResponse
        );
      }

      return apiResponse;
    } catch (error) {
      clearTimeout(timeoutId);

      if ((error as { name?: string }).name === 'AbortError') {
        throw new ApiError('Request timeout', undefined, 'Timeout', config);
      }

      throw ApiError.create(error, config);
    } finally {
      this.requestQueue.delete(correlationId);
    }
  }

  /**
   * HTTP GET method
   */
  public get<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'GET', url });
  }

  /**
   * HTTP POST method
   */
  public post<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'POST', url, data });
  }

  /**
   * HTTP PUT method
   */
  public put<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'PUT', url, data });
  }

  /**
   * HTTP PATCH method
   */
  public patch<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'PATCH', url, data });
  }

  /**
   * HTTP DELETE method
   */
  public delete<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'DELETE', url });
  }

  /**
   * HTTP HEAD method
   */
  public head<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'HEAD', url });
  }

  /**
   * HTTP OPTIONS method
   */
  public options<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    return this.request<T>({ ...config, method: 'OPTIONS', url });
  }

  /**
   * Mock API GET method
   */
  public getMock<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }
    return this.request<T>({ ...config, method: 'GET', url, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Mock API POST method
   */
  public postMock<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }
    return this.request<T>({ ...config, method: 'POST', url, data, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Mock API PUT method
   */
  public putMock<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }
    return this.request<T>({ ...config, method: 'PUT', url, data, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Mock API PATCH method
   */
  public patchMock<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }
    return this.request<T>({ ...config, method: 'PATCH', url, data, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Mock API DELETE method
   */
  public deleteMock<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }
    return this.request<T>({ ...config, method: 'DELETE', url, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Mock API HEAD method
   */
  public headMock<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }
    return this.request<T>({ ...config, method: 'HEAD', url, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Mock API OPTIONS method
   */
  public optionsMock<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }
    return this.request<T>({ ...config, method: 'OPTIONS', url, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Enhanced Mock API GET method with delay and error simulation
   */
  public async getMockWithDelay<T = unknown>(url: string, config?: ApiRequestConfig & { mockDelay?: number }): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }

    // Apply mock delay before making the request
    await applyMockDelay(config?.mockDelay);

    // Simulate error if configured
    if (shouldSimulateError()) {
      const errorStatus = getSimulatedErrorStatus(url);
      const errorResponse = generateMockErrorResponse(errorStatus, url);
      throw new ApiError(
        errorResponse.errorMessage,
        errorStatus,
        'Mock Error Simulation',
        { ...config, method: 'GET', url },
        null,
        { data: errorResponse, status: errorStatus, statusText: 'Mock Error', headers: {}, config }
      );
    }

    return this.request<T>({ ...config, method: 'GET', url, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Enhanced Mock API POST method with delay and error simulation
   */
  public async postMockWithDelay<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig & { mockDelay?: number }): Promise<ApiResponse<T>> {
    if (!this.config.mockBaseUrl) {
      throw new ApiError('Mock API URL not configured. Set NEXT_PUBLIC_MOCK_API_URL in environment variables.');
    }

    // Apply mock delay before making the request
    await applyMockDelay(config?.mockDelay);

    // Simulate error if configured
    if (shouldSimulateError()) {
      const errorStatus = getSimulatedErrorStatus(url);
      const errorResponse = generateMockErrorResponse(errorStatus, url);
      throw new ApiError(
        errorResponse.errorMessage,
        errorStatus,
        'Mock Error Simulation',
        { ...config, method: 'POST', url, data },
        null,
        { data: errorResponse, status: errorStatus, statusText: 'Mock Error', headers: {}, config }
      );
    }

    return this.request<T>({ ...config, method: 'POST', url, data, baseURL: this.config.mockBaseUrl });
  }

  /**
   * Smart method that automatically chooses between real API and mock API based on configuration
   */
  public async getWithOverride<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (isMockEnabled() && shouldUseMock(url)) {
      return this.getMock<T>(url, config);
    }
    return this.get<T>(url, config);
  }

  /**
   * Smart method that automatically chooses between real API and mock API based on configuration
   */
  public async postWithOverride<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (isMockEnabled() && shouldUseMock(url)) {
      return this.postMock<T>(url, data, config);
    }
    return this.post<T>(url, data, config);
  }

  /**
   * Smart method that automatically chooses between real API and mock API based on configuration
   */
  public async putWithOverride<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (isMockEnabled() && shouldUseMock(url)) {
      return this.putMock<T>(url, data, config);
    }
    return this.put<T>(url, data, config);
  }

  /**
   * Smart method that automatically chooses between real API and mock API based on configuration
   */
  public async patchWithOverride<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (isMockEnabled() && shouldUseMock(url)) {
      return this.patchMock<T>(url, data, config);
    }
    return this.patch<T>(url, data, config);
  }

  /**
   * Smart method that automatically chooses between real API and mock API based on configuration
   */
  public async deleteWithOverride<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>> {
    if (isMockEnabled() && shouldUseMock(url)) {
      return this.deleteMock<T>(url, config);
    }
    return this.delete<T>(url, config);
  }

  /**
   * Universal smart request method that automatically routes to mock or real API based on configuration
   */
  public async requestWithOverride<T = unknown>(config: ApiRequestConfig): Promise<ApiResponse<T>> {
    const url = config.url || '';

    if (isMockEnabled() && shouldUseMock(url)) {
      const mockConfig = { ...config, baseURL: this.config.mockBaseUrl };
      return this.request<T>(mockConfig);
    }

    return this.request<T>(config);
  }

  public addRequestInterceptor(interceptor: Omit<RequestInterceptor, 'id'>): string {
    return this.interceptors.addRequestInterceptor(interceptor);
  }

  public removeRequestInterceptor(id: string): boolean {
    return this.interceptors.removeRequestInterceptor(id);
  }

  public addResponseInterceptor(interceptor: Omit<ResponseInterceptor, 'id'>): string {
    return this.interceptors.addResponseInterceptor(interceptor);
  }

  public removeResponseInterceptor(id: string): boolean {
    return this.interceptors.removeResponseInterceptor(id);
  }

  public clearInterceptors(): void {
    this.interceptors.clearInterceptors();
  }

  public setConfig(config: Partial<ApiServiceConfig>): void {
    this.config = { ...this.config, ...config };

    if (config.cache) {
      this.cache.updateConfig(config.cache);
    }
    if (config.logging) {
      this.logger.updateConfig(config.logging);
    }
  }

  public getConfig(): ApiServiceConfig {
    return { ...this.config };
  }

  public setAuthToken(token: string): void {
    if (!this.config.auth) {
      this.config.auth = { type: 'bearer' };
    }
    this.config.auth.token = token;
  }

  public clearAuthToken(): void {
    if (this.config.auth) {
      this.config.auth.token = undefined;
    }
  }

  public async refreshAuthToken(): Promise<void> {
    if (!this.config.auth?.tokenRefreshUrl || !this.config.auth?.refreshToken) {
      throw new ApiError('Token refresh not configured');
    }

    try {
      const response = await this.post(this.config.auth.tokenRefreshUrl, {
        refreshToken: this.config.auth.refreshToken,
      });
      const data = response.data as Record<string, unknown>;
      const newToken =
        typeof data.token === 'string'
          ? data.token
          : typeof data.accessToken === 'string'
            ? data.accessToken
            : undefined;
      if (newToken) {
        this.setAuthToken(newToken);
        if (this.config.auth.onTokenRefresh) {
          this.config.auth.onTokenRefresh(newToken);
        }
      }
    } catch (error) {
      if (this.config.auth.onAuthError) {
        this.config.auth.onAuthError(ApiError.create(error));
      }
      throw error;
    }
  }

  public clearCache(): void {
    this.cache.clear();
  }

  public getCacheSize(): number {
    return this.cache.size();
  }

  public isRetryableError(error: ApiError): boolean {
    return error.isRetryable || false;
  }

  public createCancelToken(): AbortController {
    return new AbortController();
  }

  public getUri(config: ApiRequestConfig): string {
    return this.buildUrl(config);
  }

  /**
   * Builds the complete URL from config
   */
  private buildUrl(config: ApiRequestConfig): string {
    const { baseURL = this.config.baseURL, url = '', params = {} } = config;
    let fullUrl = baseURL + url;

    const queryParams = new URLSearchParams();
    Object.keys(params).forEach(key => {
      const value = params[key];
      if (value !== undefined && value !== null) {
        queryParams.append(key, String(value));
      }
    });

    const queryString = queryParams.toString();
    if (queryString) {
      fullUrl += (fullUrl.includes('?') ? '&' : '?') + queryString;
    }

    return fullUrl;
  }

  /**
   * Generates authentication headers based on config
   */
  private async generateAuthHeaders(config: ApiRequestConfig): Promise<Record<string, string>> {
    if (!this.config.auth) {
      return {};
    }

    const { type, token, username, password, customAuthHeader } = this.config.auth;

    if (customAuthHeader) {
      return customAuthHeader(config);
    }

    switch (type) {
      case 'bearer':
        return token ? { Authorization: `Bearer ${token}` } : {};
      case 'basic':
        if (username && password) {
          const credentials = btoa(`${username}:${password}`);
          return { Authorization: `Basic ${credentials}` };
        }
        return {};
      default:
        return {};
    }
  }

  /**
   * Parses response headers from Headers object to plain object
   */
  private parseHeaders(headers: Headers): Record<string, string> {
    const parsed: Record<string, string> = {};
    headers.forEach((value, key) => {
      parsed[key] = value;
    });
    return parsed;
  }

  /**
   * Extracts error message from API response body
   * Supports common error response formats with errorMessage or message fields
   */
  private extractErrorMessage(data: unknown): string | null {
    if (data && typeof data === 'object') {
      const errorData = data as {
        errorMessage?: string;
        message?: string;
        error?: string;
      };
      return errorData.errorMessage || errorData.message || errorData.error || null;
    }
    return null;
  }

  /**
   * Generates a unique correlation ID for request tracking
   */
  private generateCorrelationId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }

  /**
   * Determines if a request should be retried
   */
  private shouldRetry(error: ApiError): boolean {
    if (!this.config.retry) {
      return false;
    }

    // Check for request-level retries config first (takes precedence over global config)
    const requestRetries = error.config?.retries;
    const maxRetries = requestRetries !== undefined ? requestRetries : this.config.retry.retries;
    const currentRetryCount = error.retryCount || 0;

    // If request-level retries is 0, don't retry
    if (requestRetries === 0) {
      return false;
    }

    const { retryCondition } = this.config.retry;
    return currentRetryCount < maxRetries && retryCondition(error);
  }

  /**
   * Retries a failed request
   */
  private async retryRequest<T>(error: ApiError): Promise<ApiResponse<T>> {
    if (!error.config || !this.config.retry) {
      throw error;
    }

    const { retryDelay, exponentialBackoff, maxRetryDelay } = this.config.retry;
    const retryCount = (error.retryCount || 0) + 1;

    // Check if we should retry before proceeding
    const retryConfig = { ...error.config } as ApiRequestConfig & { retryCount?: number };
    retryConfig.retryCount = retryCount;
    
    // Create a temporary error with the new retry count to check if we should retry
    const tempError = new ApiError(error.message, error.status, error.statusText, retryConfig, error.request, error.response);
    tempError.retryCount = retryCount;
    tempError.isRetryable = error.isRetryable;
    
    if (!this.shouldRetry(tempError)) {
      throw error; // Don't retry if we've exceeded the limit
    }

    let delay = retryDelay;
    if (exponentialBackoff) {
      delay = Math.min(retryDelay * Math.pow(2, retryCount - 1), maxRetryDelay || 10000);
    }

    await new Promise(resolve => setTimeout(resolve, delay));

    try {
      return await this.request<T>(retryConfig);
    } catch (retryError) {
      const apiRetryError = ApiError.create(retryError, retryConfig);
      apiRetryError.retryCount = retryCount;
      throw apiRetryError;
    }
  }

  /**
   * Cancels all pending requests
   */
  public cancelAllRequests(): void {
    this.requestQueue.forEach(controller => controller.abort());
    this.requestQueue.clear();
  }

  /**
   * Gets service statistics
   */
  public getStats() {
    return {
      pendingRequests: this.requestQueue.size,
      cacheStats: this.cache.getStats(),
      interceptorStats: this.interceptors.getStats(),
      config: {
        baseURL: this.config.baseURL,
        environment: this.config.environment,
        retryEnabled: !!this.config.retry,
        cacheEnabled: this.config.cache?.enabled,
        loggingEnabled: this.config.logging?.enabled,
      },
    };
  }
}