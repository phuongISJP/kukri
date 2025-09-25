import { RequestInterceptor, ResponseInterceptor, ApiRequestConfig, ApiResponse, ApiError } from '@/types/api';

export class InterceptorManager {
  private requestInterceptors: Map<string, RequestInterceptor> = new Map();
  private responseInterceptors: Map<string, ResponseInterceptor> = new Map();
  private interceptorCounter = 0;

  /**
   * Adds a request interceptor
   */
  public addRequestInterceptor(interceptor: Omit<RequestInterceptor, 'id'>): string {
    const id = `req_${++this.interceptorCounter}`;
    const fullInterceptor: RequestInterceptor = { ...interceptor, id };
    this.requestInterceptors.set(id, fullInterceptor);
    return id;
  }

  /**
   * Adds a response interceptor
   */
  public addResponseInterceptor(interceptor: Omit<ResponseInterceptor, 'id'>): string {
    const id = `res_${++this.interceptorCounter}`;
    const fullInterceptor: ResponseInterceptor = { ...interceptor, id };
    this.responseInterceptors.set(id, fullInterceptor);
    return id;
  }

  /**
   * Removes a request interceptor by ID
   */
  public removeRequestInterceptor(id: string): boolean {
    return this.requestInterceptors.delete(id);
  }

  /**
   * Removes a response interceptor by ID
   */
  public removeResponseInterceptor(id: string): boolean {
    return this.responseInterceptors.delete(id);
  }

  /**
   * Clears all interceptors
   */
  public clearInterceptors(): void {
    this.requestInterceptors.clear();
    this.responseInterceptors.clear();
  }

  /**
   * Processes request through all request interceptors
   */
  public async processRequest(config: ApiRequestConfig): Promise<ApiRequestConfig> {
    let processedConfig = { ...config };

    const sortedInterceptors = Array.from(this.requestInterceptors.values())
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));

    for (const interceptor of sortedInterceptors) {
      try {
        if (interceptor.onFulfilled) {
          processedConfig = await interceptor.onFulfilled(processedConfig);
        }
      } catch (error) {
        if (interceptor.onRejected) {
          const result = await interceptor.onRejected(error);
          if (result) {
            processedConfig = result;
          } else {
            throw error;
          }
        } else {
          throw error;
        }
      }
    }

    return processedConfig;
  }

  /**
   * Processes response through all response interceptors
   */
  public async processResponse(response: ApiResponse): Promise<ApiResponse> {
    let processedResponse: ApiResponse = { ...response } as ApiResponse;

    const sortedInterceptors = Array.from(this.responseInterceptors.values())
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));

    for (const interceptor of sortedInterceptors) {
      try {
        if (interceptor.onFulfilled) {
          processedResponse = await interceptor.onFulfilled(processedResponse);
        }
      } catch (error) {
        if (interceptor.onRejected) {
          const result = await interceptor.onRejected(error as ApiError);
          if (result) {
            processedResponse = result as ApiResponse;
          } else {
            throw error;
          }
        } else {
          throw error;
        }
      }
    }

    return processedResponse;
  }

  /**
   * Processes error through response interceptors
   */
  public async processError(error: ApiError): Promise<ApiResponse | never> {
    const sortedInterceptors = Array.from(this.responseInterceptors.values())
      .sort((a, b) => (b.priority || 0) - (a.priority || 0));

    let processedError = error;

    for (const interceptor of sortedInterceptors) {
      try {
        if (interceptor.onRejected) {
          const result = await interceptor.onRejected(processedError);
          if (result) {
            return result as ApiResponse;
          }
        }
      } catch (newError) {
        processedError = newError as ApiError;
      }
    }

    throw processedError;
  }

  /**
   * Gets all request interceptors
   */
  public getRequestInterceptors(): RequestInterceptor[] {
    return Array.from(this.requestInterceptors.values());
  }

  /**
   * Gets all response interceptors
   */
  public getResponseInterceptors(): ResponseInterceptor[] {
    return Array.from(this.responseInterceptors.values());
  }

  /**
   * Gets interceptor statistics
   */
  public getStats() {
    return {
      requestInterceptors: this.requestInterceptors.size,
      responseInterceptors: this.responseInterceptors.size,
      totalInterceptors: this.requestInterceptors.size + this.responseInterceptors.size,
    };
  }
}