import { LoggingConfig, LogEntry, ApiRequestConfig, ApiResponse, ApiError } from '@/types/api';

export class ApiLogger {
  private config: LoggingConfig;
  private logs: LogEntry[] = [];
  private maxLogEntries = 1000;

  constructor(config: LoggingConfig) {
    this.config = config;
  }

  /**
   * Logs a request
   */
  public logRequest(config: ApiRequestConfig, correlationId?: string): void {
    if (!this.config.enabled || !this.config.logRequests) {
      return;
    }

    const sanitizedConfig = this.sanitizeConfig(config);
    const entry: LogEntry = {
      timestamp: Date.now(),
      level: 'info',
      type: 'request',
      method: config.method || 'GET',
      url: this.buildFullUrl(config),
      message: `${config.method || 'GET'} ${this.buildFullUrl(config)}`,
      data: sanitizedConfig,
      correlationId,
    };

    this.addLogEntry(entry);
  }

  /**
   * Logs a response
   */
  public logResponse(response: ApiResponse, duration?: number, correlationId?: string): void {
    if (!this.config.enabled || !this.config.logResponses) {
      return;
    }

    const sanitizedResponse = this.sanitizeResponse(response);
    const entry: LogEntry = {
      timestamp: Date.now(),
      level: 'info',
      type: 'response',
      method: response.config?.method || 'GET',
      url: this.buildFullUrl(response.config),
      status: response.status,
      duration,
      message: `${response.config?.method || 'GET'} ${this.buildFullUrl(response.config)} - ${response.status} ${response.statusText}${duration ? ` (${duration}ms)` : ''}`,
      data: sanitizedResponse,
      correlationId,
    };

    this.addLogEntry(entry);
  }

  /**
   * Logs an error
   */
  public logError(error: ApiError, correlationId?: string): void {
    if (!this.config.enabled || !this.config.logErrors) {
      return;
    }

    const entry: LogEntry = {
      timestamp: Date.now(),
      level: 'error',
      type: 'error',
      method: error.config?.method || 'GET',
      url: this.buildFullUrl(error.config),
      status: error.status,
      message: `${error.config?.method || 'GET'} ${this.buildFullUrl(error.config)} - Error: ${error.message}`,
      data: {
        message: error.message,
        status: error.status,
        statusText: error.statusText,
        code: error.code,
        isRetryable: error.isRetryable,
        retryCount: error.retryCount,
        stack: error.stack,
      },
      correlationId: correlationId || error.correlationId,
    };

    this.addLogEntry(entry);
  }

  /**
   * Adds a log entry and manages log rotation
   */
  private addLogEntry(entry: LogEntry): void {
    if (this.config.customLogger) {
      this.config.customLogger(entry.level, entry.message, entry.data);
    }

    this.logs.push(entry);

    if (this.logs.length > this.maxLogEntries) {
      this.logs = this.logs.slice(-this.maxLogEntries);
    }
  }

  /**
   * Sanitizes request config by removing sensitive data
   */
  private sanitizeConfig(config: ApiRequestConfig): ApiRequestConfig {
    const sanitized = { ...config };

    if (sanitized.headers) {
      sanitized.headers = this.sanitizeHeaders(sanitized.headers);
    }

    if (sanitized.data && this.config.maxBodyLength) {
      const dataString = JSON.stringify(sanitized.data);
      if (dataString.length > this.config.maxBodyLength) {
        sanitized.data = `[Data too large: ${dataString.length} characters]`;
      }
    }

    return sanitized;
  }

  /**
   * Sanitizes response by removing sensitive data
   */
  private sanitizeResponse(response: ApiResponse): { status: number; statusText: string; headers: Record<string, string>; data: unknown } {
    const sanitized: { status: number; statusText: string; headers: Record<string, string>; data: unknown } = {
      status: response.status,
      statusText: response.statusText,
      headers: this.sanitizeHeaders(response.headers),
      data: response.data,
    };

    if (sanitized.data && this.config.maxBodyLength) {
      const dataString = JSON.stringify(sanitized.data);
      if (dataString.length > this.config.maxBodyLength) {
        sanitized.data = `[Response too large: ${dataString.length} characters]`;
      }
    }

    return sanitized;
  }

  /**
   * Sanitizes headers by removing sensitive information
   */
  private sanitizeHeaders(headers: Record<string, string>): Record<string, string> {
    const sanitized: Record<string, string> = {};
    const sensitive = this.config.sensitiveHeaders || ['authorization', 'cookie', 'set-cookie'];

    for (const key in headers) {
      if (sensitive.includes(key.toLowerCase())) {
        sanitized[key] = '[REDACTED]';
      } else {
        sanitized[key] = headers[key];
      }
    }

    return sanitized;
  }

  /**
   * Builds the full URL from the request config
   */
  private buildFullUrl(config?: ApiRequestConfig): string {
    if (!config) return '';
    const { baseURL = '', url = '', params = {} } = config;
    let fullUrl = baseURL.replace(/\/+$/, '') + (url ? '/' + url.replace(/^\/+/, '') : '');
    const queryString = Object.keys(params)
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(String((params as Record<string, unknown>)[key]))}`)
      .join('&');
    if (queryString) {
      fullUrl += '?' + queryString;
    }
    return fullUrl;
  }

  /**
   * Retrieves stored logs
   */
  public getLogs(limit: number = 100): LogEntry[] {
    return this.logs.slice(-limit);
  }

  /**
   * Clears all stored logs
   */
  public clearLogs(): void {
    this.logs = [];
  }

  /**
   * Updates the logger configuration
   */
  public updateConfig(config: Partial<LoggingConfig>): void {
    this.config = { ...this.config, ...config };
  }
}