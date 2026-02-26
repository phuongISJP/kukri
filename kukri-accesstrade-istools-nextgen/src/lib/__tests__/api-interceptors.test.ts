/**
 * API Interceptors Tests
 * Tests interceptor management, request/response processing, and priority ordering
 */

import {InterceptorManager} from '../api-interceptors';
import {ApiError} from '../api-error';
import type {ApiRequestConfig, ApiResponse} from '@/types/api';

describe('InterceptorManager', () => {
  let manager: InterceptorManager;

  beforeEach(() => {
    manager = new InterceptorManager();
  });

  describe('constructor', () => {
    it('SHOULD initialize with empty interceptor maps WHEN InterceptorManager is instantiated WHEN condition is met', () => {
      // when
      const newManager = new InterceptorManager();
      const stats = newManager.getStats();

      // then
      expect(newManager).toBeInstanceOf(InterceptorManager);
      expect(stats.requestInterceptors).toBe(0);
      expect(stats.responseInterceptors).toBe(0);
    });
  });

  describe('addRequestInterceptor', () => {
    it('SHOULD add request interceptor WHEN addRequestInterceptor is called WHEN condition is met', () => {
      // given
      const interceptor = {
        onFulfilled: jest.fn((config) => config),
      };

      // when
      const id = manager.addRequestInterceptor(interceptor);

      // then
      expect(id).toMatch(/^req_\d+$/);
      expect(manager.getStats().requestInterceptors).toBe(1);
    });

    it('SHOULD return unique IDs WHEN multiple request interceptors are added WHEN condition is met', () => {
      // when
      const id1 = manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      const id2 = manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      const id3 = manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });

      // then
      expect(id1).not.toBe(id2);
      expect(id2).not.toBe(id3);
      expect(manager.getStats().requestInterceptors).toBe(3);
    });

    it('SHOULD add interceptor with priority WHEN priority is specified WHEN condition is met', () => {
      // given
      const interceptor = {
        onFulfilled: jest.fn((config) => config),
        priority: 100,
      };

      // when
      const id = manager.addRequestInterceptor(interceptor);

      // then
      expect(id).toBeTruthy();
      const interceptors = manager.getRequestInterceptors();
      expect(interceptors.find(i => i.id === id)?.priority).toBe(100);
    });

    it('SHOULD add interceptor with onRejected handler WHEN onRejected is provided WHEN condition is met', () => {
      // given
      const interceptor = {
        onFulfilled: jest.fn((config) => config),
        onRejected: jest.fn((error) => { throw error; }),
      };

      // when
      const id = manager.addRequestInterceptor(interceptor);

      // then
      expect(id).toBeTruthy();
      const interceptors = manager.getRequestInterceptors();
      expect(interceptors.find(i => i.id === id)?.onRejected).toBeDefined();
    });
  });

  describe('addResponseInterceptor', () => {
    it('SHOULD add response interceptor WHEN addResponseInterceptor is called WHEN condition is met', () => {
      // given
      const interceptor = {
        onFulfilled: jest.fn((response) => response),
      };

      // when
      const id = manager.addResponseInterceptor(interceptor);

      // then
      expect(id).toMatch(/^res_\d+$/);
      expect(manager.getStats().responseInterceptors).toBe(1);
    });

    it('SHOULD return unique IDs WHEN multiple response interceptors are added WHEN condition is met', () => {
      // when
      const id1 = manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      const id2 = manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      const id3 = manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });

      // then
      expect(id1).not.toBe(id2);
      expect(id2).not.toBe(id3);
      expect(manager.getStats().responseInterceptors).toBe(3);
    });

    it('SHOULD add interceptor with priority WHEN priority is specified WHEN condition is met', () => {
      // given
      const interceptor = {
        onFulfilled: jest.fn((response) => response),
        priority: 50,
      };

      // when
      const id = manager.addResponseInterceptor(interceptor);

      // then
      const interceptors = manager.getResponseInterceptors();
      expect(interceptors.find(i => i.id === id)?.priority).toBe(50);
    });
  });

  describe('removeRequestInterceptor', () => {
    it('SHOULD remove request interceptor WHEN removeRequestInterceptor is called with valid ID WHEN condition is met', () => {
      // given
      const id = manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      expect(manager.getStats().requestInterceptors).toBe(1);

      // when
      const result = manager.removeRequestInterceptor(id);

      // then
      expect(result).toBe(true);
      expect(manager.getStats().requestInterceptors).toBe(0);
    });

    it('SHOULD return false WHEN removing nonexistent request interceptor WHEN condition is met', () => {
      // when
      const result = manager.removeRequestInterceptor('nonexistent-id');

      // then
      expect(result).toBe(false);
      expect(manager.getStats().requestInterceptors).toBe(0);
    });

    it('SHOULD not affect other interceptors WHEN removing one interceptor WHEN condition is met', () => {
      // given
      const id1 = manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      const id2 = manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      const id3 = manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });

      // when
      manager.removeRequestInterceptor(id2);

      // then
      expect(manager.getStats().requestInterceptors).toBe(2);
      expect(manager.getRequestInterceptors().find(i => i.id === id1)).toBeDefined();
      expect(manager.getRequestInterceptors().find(i => i.id === id3)).toBeDefined();
    });
  });

  describe('removeResponseInterceptor', () => {
    it('SHOULD remove response interceptor WHEN removeResponseInterceptor is called with valid ID WHEN condition is met', () => {
      // given
      const id = manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      expect(manager.getStats().responseInterceptors).toBe(1);

      // when
      const result = manager.removeResponseInterceptor(id);

      // then
      expect(result).toBe(true);
      expect(manager.getStats().responseInterceptors).toBe(0);
    });

    it('SHOULD return false WHEN removing nonexistent response interceptor WHEN condition is met', () => {
      // when
      const result = manager.removeResponseInterceptor('nonexistent-id');

      // then
      expect(result).toBe(false);
    });
  });

  describe('clearInterceptors', () => {
    it('SHOULD remove all interceptors WHEN clearInterceptors is called WHEN condition is met', () => {
      // given
      manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      expect(manager.getStats().totalInterceptors).toBe(4);

      // when
      manager.clearInterceptors();

      // then
      const stats = manager.getStats();
      expect(stats.requestInterceptors).toBe(0);
      expect(stats.responseInterceptors).toBe(0);
      expect(stats.totalInterceptors).toBe(0);
    });
  });

  describe('processRequest', () => {
    it('SHOULD process request through single interceptor WHEN processRequest is called WHEN condition is met', async () => {
      // given
      const onFulfilled = jest.fn((config: ApiRequestConfig) => ({
        ...config,
        headers: { ...config.headers, 'X-Custom': 'test' },
      }));
      manager.addRequestInterceptor({ onFulfilled });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      const result = await manager.processRequest(config);

      // then
      expect(onFulfilled).toHaveBeenCalledWith(config);
      expect(result.headers).toEqual({ 'X-Custom': 'test' });
    });

    it('SHOULD process request through multiple interceptors WHEN multiple are registered WHEN condition is met', async () => {
      // given
      const interceptor1 = jest.fn((config: ApiRequestConfig) => ({
        ...config,
        headers: { ...config.headers, 'X-First': '1' },
      }));
      const interceptor2 = jest.fn((config: ApiRequestConfig) => ({
        ...config,
        headers: { ...config.headers, 'X-Second': '2' },
      }));
      manager.addRequestInterceptor({ onFulfilled: interceptor1 });
      manager.addRequestInterceptor({ onFulfilled: interceptor2 });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      const result = await manager.processRequest(config);

      // then
      expect(interceptor1).toHaveBeenCalled();
      expect(interceptor2).toHaveBeenCalled();
      expect(result.headers).toMatchObject({ 'X-First': '1', 'X-Second': '2' });
    });

    it('SHOULD respect priority order WHEN interceptors have different priorities WHEN condition is met', async () => {
      // given
      const callOrder: number[] = [];
      const interceptor1 = jest.fn((config: ApiRequestConfig) => {
        callOrder.push(1);
        return config;
      });
      const interceptor2 = jest.fn((config: ApiRequestConfig) => {
        callOrder.push(2);
        return config;
      });
      const interceptor3 = jest.fn((config: ApiRequestConfig) => {
        callOrder.push(3);
        return config;
      });


      manager.addRequestInterceptor({ onFulfilled: interceptor1, priority: 10 });
      manager.addRequestInterceptor({ onFulfilled: interceptor2, priority: 100 });
      manager.addRequestInterceptor({ onFulfilled: interceptor3, priority: 50 });

      // when
      await manager.processRequest({ method: 'GET' as const, url: '/api/test' });

      // then - should be called in priority order: 100, 50, 10
      expect(callOrder).toEqual([2, 3, 1]);
    });

    it('SHOULD handle interceptor that throws error WHEN onRejected is provided WHEN condition is met', async () => {
      // given
      const errorInterceptor = jest.fn(() => {
        throw new Error('Interceptor error');
      });
      const onRejected = jest.fn((error) => {
        expect(error.message).toBe('Interceptor error');
        return { method: 'GET' as const, url: '/api/recovered' };
      });
      manager.addRequestInterceptor({
        onFulfilled: errorInterceptor,
        onRejected,
      });

      // when
      const result = await manager.processRequest({ method: 'GET' as const, url: '/api/test' });

      // then
      expect(errorInterceptor).toHaveBeenCalled();
      expect(onRejected).toHaveBeenCalled();
      expect(result.url).toBe('/api/recovered');
    });

    it('SHOULD throw error WHEN interceptor throws and no onRejected handler WHEN condition is met', async () => {
      // given
      const errorInterceptor = jest.fn(() => {
        throw new Error('Unhandled error');
      });
      manager.addRequestInterceptor({ onFulfilled: errorInterceptor });

      // when/then
      await expect(
        manager.processRequest({ method: 'GET' as const, url: '/api/test' })
      ).rejects.toThrow('Unhandled error');
    });

    it('SHOULD rethrow error WHEN onRejected returns falsy value WHEN condition is met', async () => {
      // given
      const errorInterceptor = jest.fn(() => {
        throw new Error('Test error');
      });
      const onRejected = jest.fn(() => null);
      manager.addRequestInterceptor({
        onFulfilled: errorInterceptor,
        onRejected,
      });

      // when/then
      await expect(
        manager.processRequest({ method: 'GET' as const, url: '/api/test' })
      ).rejects.toThrow('Test error');
    });

    it('SHOULD pass processed config to next interceptor WHEN chaining interceptors WHEN condition is met', async () => {
      // given
      const interceptor1 = jest.fn((config: ApiRequestConfig) => ({
        ...config,
        modified: true,
      })) as jest.Mock<ApiRequestConfig, [ApiRequestConfig]>;
      const interceptor2 = jest.fn((config: ApiRequestConfig) => config);
      manager.addRequestInterceptor({ onFulfilled: interceptor1, priority: 100 });
      manager.addRequestInterceptor({ onFulfilled: interceptor2, priority: 50 });

      // when
      await manager.processRequest({ method: 'GET' as const, url: '/api/test' });

      // then
      const secondCallArg = interceptor2.mock.calls[0][0];
      expect(secondCallArg).toHaveProperty('modified', true);
    });
  });

  describe('processResponse', () => {
    it('SHOULD process response through single interceptor WHEN processResponse is called WHEN condition is met', async () => {
      // given
      const onFulfilled = jest.fn((response: ApiResponse) => ({
        ...(response as any),
        data: { ...(response.data as Record<string, unknown>), modified: true },
      }));
      manager.addResponseInterceptor({ onFulfilled });
      const response: ApiResponse = {
        data: { test: 'value' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: { method: 'GET' as const, url: '/api/test' },
      };

      // when
      const result = await manager.processResponse(response);

      // then
      expect(onFulfilled).toHaveBeenCalledWith(response);
      expect(result.data).toEqual({ test: 'value', modified: true });
    });

    it('SHOULD process response through multiple interceptors WHEN multiple are registered WHEN condition is met', async () => {
      // given
      const interceptor1 = jest.fn((response: ApiResponse) => ({
        ...(response as any),
        data: { ...(response.data as Record<string, unknown>), first: true },
      }));
      const interceptor2 = jest.fn((response: ApiResponse) => ({
        ...(response as any),
        data: { ...(response.data as Record<string, unknown>), second: true },
      }));
      manager.addResponseInterceptor({ onFulfilled: interceptor1 });
      manager.addResponseInterceptor({ onFulfilled: interceptor2 });
      const response: ApiResponse = {
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: { method: 'GET' as const, url: '/api/test' },
      };

      // when
      const result = await manager.processResponse(response);

      // then
      expect(result.data).toMatchObject({ first: true, second: true });
    });

    it('SHOULD respect priority order WHEN processing responses WHEN condition is met', async () => {
      // given
      const callOrder: number[] = [];
      manager.addResponseInterceptor({
        onFulfilled: (r) => { callOrder.push(1); return r; },
        priority: 10,
      });
      manager.addResponseInterceptor({
        onFulfilled: (r) => { callOrder.push(2); return r; },
        priority: 100,
      });
      manager.addResponseInterceptor({
        onFulfilled: (r) => { callOrder.push(3); return r; },
        priority: 50,
      });

      // when
      await manager.processResponse({
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: { method: 'GET' as const, url: '/api/test' },
      });

      // then - should be called in priority order: 100, 50, 10
      expect(callOrder).toEqual([2, 3, 1]);
    });

    it('SHOULD handle interceptor error with onRejected WHEN error is thrown WHEN condition is met', async () => {
      // given
      const errorInterceptor = jest.fn(() => {
        throw new Error('Response error');
      });
      const onRejected = jest.fn((error) => ({
        data: { recovered: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      }));
      manager.addResponseInterceptor({
        onFulfilled: errorInterceptor,
        onRejected,
      });

      // when
      const result = await manager.processResponse({
        data: {},
        status: 200,
        statusText: 'OK',
        headers: {},
        config: { method: 'GET' as const, url: '/api/test' },
      });

      // then
      expect(onRejected).toHaveBeenCalled();
      expect(result.data).toEqual({ recovered: true });
    });
  });

  describe('processError', () => {
    it('SHOULD process error through response interceptors WHEN processError is called WHEN condition is met', async () => {
      // given
      const error = new ApiError('Test error', 500);
      const onRejected = jest.fn((err: any) => ({
        data: { error: 'handled' },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: err.config || {},
      }));
      manager.addResponseInterceptor({ onRejected });

      // when
      const result = await manager.processError(error);

      // then
      expect(onRejected).toHaveBeenCalledWith(error);
      expect(result.data).toEqual({ error: 'handled' });
    });

    it('SHOULD throw error WHEN no interceptor handles it WHEN condition is met', async () => {
      // given
      const error = new ApiError('Unhandled error', 500);

      // when/then
      await expect(manager.processError(error)).rejects.toThrow('Unhandled error');
    });

    it('SHOULD process error through multiple interceptors WHEN multiple are registered WHEN condition is met', async () => {
      // given
      const error = new ApiError('Test error', 500);
      const interceptor1 = jest.fn((err: any) => {
        throw err;
      });
      const interceptor2 = jest.fn((err: any) => ({
        data: { recovered: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: err.config || {},
      }));
      manager.addResponseInterceptor({ onRejected: interceptor1, priority: 100 });
      manager.addResponseInterceptor({ onRejected: interceptor2, priority: 50 });

      // when
      const result = await manager.processError(error);

      // then
      expect(interceptor1).toHaveBeenCalled();
      expect(interceptor2).toHaveBeenCalled();
      expect(result.data).toEqual({ recovered: true });
    });

    it('SHOULD respect priority order WHEN processing errors WHEN condition is met', async () => {
      // given
      const error = new ApiError('Test error', 500);
      const callOrder: number[] = [];
      manager.addResponseInterceptor({
        onRejected: (err) => { callOrder.push(1); throw err; },
        priority: 10,
      });
      manager.addResponseInterceptor({
        onRejected: (err) => { callOrder.push(2); throw err; },
        priority: 100,
      });
      manager.addResponseInterceptor({
        onRejected: (err) => { callOrder.push(3); throw err; },
        priority: 50,
      });

      // when/then
      await expect(manager.processError(error)).rejects.toThrow();
      expect(callOrder).toEqual([2, 3, 1]);
    });

    it('SHOULD return response WHEN interceptor returns truthy value WHEN condition is met', async () => {
      // given
      const error = new ApiError('Test error', 500);
      const onRejected = jest.fn(() => ({
        data: { success: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: {},
      }));
      manager.addResponseInterceptor({ onRejected });

      // when
      const result = await manager.processError(error);

      // then
      expect(result).toMatchObject({ data: { success: true } });
    });
  });

  describe('getRequestInterceptors', () => {
    it('SHOULD return all request interceptors WHEN getRequestInterceptors is called WHEN condition is met', () => {
      // given
      manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });

      // when
      const interceptors = manager.getRequestInterceptors();

      // then
      expect(interceptors).toHaveLength(3);
      expect(interceptors[0]).toHaveProperty('id');
      expect(interceptors[0]).toHaveProperty('onFulfilled');
    });

    it('SHOULD return empty array WHEN no request interceptors are registered WHEN condition is met', () => {
      // when
      const interceptors = manager.getRequestInterceptors();

      // then
      expect(interceptors).toEqual([]);
    });
  });

  describe('getResponseInterceptors', () => {
    it('SHOULD return all response interceptors WHEN getResponseInterceptors is called WHEN condition is met', () => {
      // given
      manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });

      // when
      const interceptors = manager.getResponseInterceptors();

      // then
      expect(interceptors).toHaveLength(2);
      expect(interceptors[0]).toHaveProperty('id');
      expect(interceptors[0]).toHaveProperty('onFulfilled');
    });

    it('SHOULD return empty array WHEN no response interceptors are registered WHEN condition is met', () => {
      // when
      const interceptors = manager.getResponseInterceptors();

      // then
      expect(interceptors).toEqual([]);
    });
  });

  describe('getStats', () => {
    it('SHOULD return correct statistics WHEN getStats is called WHEN condition is met', () => {
      // given
      manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      manager.addRequestInterceptor({ onFulfilled: jest.fn((c) => c) });
      manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });
      manager.addResponseInterceptor({ onFulfilled: jest.fn((r) => r) });

      // when
      const stats = manager.getStats();

      // then
      expect(stats.requestInterceptors).toBe(2);
      expect(stats.responseInterceptors).toBe(3);
      expect(stats.totalInterceptors).toBe(5);
    });

    it('SHOULD return zero counts WHEN no interceptors are registered WHEN condition is met', () => {
      // when
      const stats = manager.getStats();

      // then
      expect(stats.requestInterceptors).toBe(0);
      expect(stats.responseInterceptors).toBe(0);
      expect(stats.totalInterceptors).toBe(0);
    });
  });

  describe('edge cases', () => {
    it('SHOULD handle async interceptors WHEN interceptors return promises WHEN condition is met', async () => {
      // given
      const asyncInterceptor = jest.fn(async (config: ApiRequestConfig) => {
        await new Promise(resolve => setTimeout(resolve, 10));
        return { ...config, async: true };
      });
      manager.addRequestInterceptor({ onFulfilled: asyncInterceptor });

      // when
      const result = await manager.processRequest({ method: 'GET' as const, url: '/api/test' });

      // then
      expect(asyncInterceptor).toHaveBeenCalled();
      expect(result).toHaveProperty('async', true);
    });

    it('SHOULD handle interceptors with no priority WHEN priority is undefined WHEN condition is met', async () => {
      // given
      const interceptor1 = jest.fn((config: ApiRequestConfig) => config);
      const interceptor2 = jest.fn((config: ApiRequestConfig) => config);
      manager.addRequestInterceptor({ onFulfilled: interceptor1 });
      manager.addRequestInterceptor({ onFulfilled: interceptor2, priority: 100 });

      // when
      await manager.processRequest({ method: 'GET' as const, url: '/api/test' });

      // then - both should be called
      expect(interceptor1).toHaveBeenCalled();
      expect(interceptor2).toHaveBeenCalled();
    });

    it('SHOULD handle empty config WHEN minimal config is provided WHEN condition is met', async () => {
      // given
      const interceptor = jest.fn((config: ApiRequestConfig) => config);
      manager.addRequestInterceptor({ onFulfilled: interceptor });

      // when
      const result = await manager.processRequest({});

      // then
      expect(interceptor).toHaveBeenCalled();
      expect(result).toBeDefined();
    });
  });
});
