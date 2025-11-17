
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'OPTIONS';

export type ResponseType = 'json' | 'text' | 'blob' | 'arrayBuffer' | 'formData';

export interface ApiRequestConfig {
  url?: string;
  method?: HttpMethod;
  headers?: Record<string, string>;
  params?: Record<string, unknown>;
  data?: unknown;
  timeout?: number;
  responseType?: ResponseType;
  withCredentials?: boolean;
  baseURL?: string;
  retries?: number;
  retryDelay?: number;
  retryCondition?: (error: ApiError) => boolean;
  validateStatus?: (status: number) => boolean;
  transformRequest?: (data: unknown, headers: Record<string, string>) => unknown;
  transformResponse?: (data: unknown) => unknown;
  onUploadProgress?: (progressEvent: ProgressEvent) => void;
  onDownloadProgress?: (progressEvent: ProgressEvent) => void;
  signal?: AbortSignal;
}

export interface ApiResponse<T = unknown> {
  data: T;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  config?: ApiRequestConfig;
  request?: unknown;
}

export interface ApiError extends Error {
  name: 'ApiError';
  message: string;
  status?: number;
  statusText?: string;
  code?: string;
  config?: ApiRequestConfig;
  request?: unknown;
  response?: ApiResponse;
  correlationId?: string;
  isRetryable?: boolean;
  retryCount?: number;
  timestamp?: number;
}

export interface RequestInterceptor {
  id: string;
  onFulfilled?: (config: ApiRequestConfig) => ApiRequestConfig | Promise<ApiRequestConfig>;
  onRejected?: (error: unknown) => unknown;
  priority?: number;
}

export interface ResponseInterceptor {
  id: string;
  onFulfilled?: (response: ApiResponse) => ApiResponse | Promise<ApiResponse>;
  onRejected?: (error: ApiError) => unknown;
  priority?: number;
}

export interface RetryConfig {
  retries: number;
  retryDelay: number;
  retryCondition: (error: ApiError) => boolean;
  exponentialBackoff?: boolean;
  maxRetryDelay?: number;
}

export interface TimeoutConfig {
  request: number;
  response: number;
}

export interface AuthConfig {
  type: 'bearer' | 'basic' | 'custom';
  token?: string;
  username?: string;
  password?: string;
  refreshToken?: string;
  tokenRefreshUrl?: string;
  onTokenRefresh?: (newToken: string) => void;
  onAuthError?: (error: ApiError) => void;
  customAuthHeader?: (config: ApiRequestConfig) => Record<string, string> | Promise<Record<string, string>>;
}

export interface LoggingConfig {
  enabled: boolean;
  logRequests: boolean;
  logResponses: boolean;
  logErrors: boolean;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  customLogger?: (level: string, message: string, data?: unknown) => void;
  sensitiveHeaders?: string[];
  maxBodyLength?: number;
}

export interface CacheConfig {
  enabled: boolean;
  ttl: number;
  maxSize: number;
  keyGenerator?: (config: ApiRequestConfig) => string;
  storage?: 'memory' | 'localStorage' | 'sessionStorage' | 'custom';
  customStorage?: {
    get: (key: string) => Promise<unknown> | unknown;
    set: (key: string, value: unknown, ttl?: number) => Promise<void> | void;
    delete: (key: string) => Promise<void> | void;
    clear: () => Promise<void> | void;
  };
}

export interface ApiServiceConfig {
  baseURL: string;
  mockBaseUrl?: string;
  timeout?: TimeoutConfig;
  headers?: Record<string, string>;
  auth?: AuthConfig;
  retry?: RetryConfig;
  logging?: LoggingConfig;
  cache?: CacheConfig;
  validateStatus?: (status: number) => boolean;
  transformRequest?: (data: unknown, headers: Record<string, string>) => unknown;
  transformResponse?: (data: unknown) => unknown;
  withCredentials?: boolean;
  maxContentLength?: number;
  maxBodyLength?: number;
  environment?: 'development' | 'staging' | 'production';
}

export interface ApiServiceInstance {

  get<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  post<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  put<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  patch<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  delete<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  head<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  options<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;

  getMock<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  postMock<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  putMock<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  patchMock<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  deleteMock<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;

  getMockWithDelay<T = unknown>(url: string, config?: ApiRequestConfig & { mockDelay?: number }): Promise<ApiResponse<T>>;
  postMockWithDelay<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig & { mockDelay?: number }): Promise<ApiResponse<T>>;

  getWithOverride<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  postWithOverride<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  putWithOverride<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  patchWithOverride<T = unknown>(url: string, data?: unknown, config?: ApiRequestConfig): Promise<ApiResponse<T>>;
  deleteWithOverride<T = unknown>(url: string, config?: ApiRequestConfig): Promise<ApiResponse<T>>;

  request<T = unknown>(config: ApiRequestConfig): Promise<ApiResponse<T>>;
  requestWithOverride<T = unknown>(config: ApiRequestConfig): Promise<ApiResponse<T>>;


  addRequestInterceptor(interceptor: RequestInterceptor): string;
  removeRequestInterceptor(id: string): boolean;
  addResponseInterceptor(interceptor: ResponseInterceptor): string;
  removeResponseInterceptor(id: string): boolean;
  clearInterceptors(): void;


  setConfig(config: Partial<ApiServiceConfig>): void;
  getConfig(): ApiServiceConfig;


  setAuthToken(token: string): void;
  clearAuthToken(): void;
  refreshAuthToken(): Promise<void>;


  clearCache(): void;
  getCacheSize(): number;


  isRetryableError(error: ApiError): boolean;
  createCancelToken(): AbortController;
  getUri(config: ApiRequestConfig): string;
}

export interface RequestQueueItem {
  id: string;
  config: ApiRequestConfig;
  resolve: (value: ApiResponse) => void;
  reject: (reason: ApiError) => void;
  timestamp: number;
  retryCount: number;
}

export interface CacheItem<T = unknown> {
  data: T;
  timestamp: number;
  ttl: number;
  key: string;
}

export interface LogEntry {
  timestamp: number;
  level: 'debug' | 'info' | 'warn' | 'error';
  type: 'request' | 'response' | 'error';
  method?: string;
  url?: string;
  status?: number;
  duration?: number;
  message: string;
  data?: unknown;
  correlationId?: string;
}


export interface EnvironmentApiConfig {
  development: ApiServiceConfig;
  staging: ApiServiceConfig;
  production: ApiServiceConfig;
}


export interface UseApiServiceOptions {
  immediate?: boolean;
  onSuccess?: (data: unknown) => void;
  onError?: (error: ApiError) => void;
  dependencies?: unknown[];
}

export interface UseApiServiceReturn<T = unknown> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
  execute: (config?: ApiRequestConfig) => Promise<T>;
  reset: () => void;
  cancel: () => void;
}


export type ApiMethod<T = unknown> = (url: string, config?: ApiRequestConfig) => Promise<ApiResponse<T>>;
export type ApiMethodWithData<T = unknown> = (url: string, data?: unknown, config?: ApiRequestConfig) => Promise<ApiResponse<T>>;

export type InterceptorType = 'request' | 'response';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';
export type CacheStrategy = 'cache-first' | 'network-first' | 'cache-only' | 'network-only';