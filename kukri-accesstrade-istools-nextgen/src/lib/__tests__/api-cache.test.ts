/**
 * API Cache Tests
 * Tests caching functionality including key generation, TTL, eviction, and custom storage
 */

import {ApiCache} from '../api-cache';
import type {ApiRequestConfig, CacheConfig} from '@/types/api';

describe('ApiCache', () => {
  let cache: ApiCache;
  let defaultConfig: CacheConfig;

  beforeEach(() => {
    jest.useFakeTimers();
    defaultConfig = {
      enabled: true,
      ttl: 5000,
      maxSize: 10,
    };
    cache = new ApiCache(defaultConfig);
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  describe('constructor', () => {
    it('SHOULD initialize with provided config WHEN ApiCache is instantiated WHEN condition is met', () => {
      // when
      const newCache = new ApiCache(defaultConfig);

      // then
      expect(newCache).toBeInstanceOf(ApiCache);
      expect(newCache.size()).toBe(0);
    });
  });

  describe('generateKey', () => {
    it('SHOULD generate consistent cache key WHEN same config is provided WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET' as const,
        url: '/api/test',
        baseURL: 'https://api.example.com',
        params: { id: 1, name: 'test' },
      };

      // when
      await cache.set(config, { data: 'test1' });
      const result = await cache.get(config);

      // then
      expect(result).toEqual({ data: 'test1' });
    });

    it('SHOULD generate different keys for different methods WHEN method differs WHEN condition is met', async () => {
      // given
      const getConfig: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      const postConfig: ApiRequestConfig = { method: 'POST' as const, url: '/api/test' };

      // when
      await cache.set(getConfig, 'get-data');
      await cache.set(postConfig, 'post-data');

      // then
      expect(await cache.get(getConfig)).toBe('get-data');
      expect(await cache.get(postConfig)).toBe('post-data');
    });

    it('SHOULD generate different keys for different URLs WHEN url differs WHEN condition is met', async () => {
      // given
      const config1: ApiRequestConfig = { method: 'GET' as const, url: '/api/test1' };
      const config2: ApiRequestConfig = { method: 'GET' as const, url: '/api/test2' };

      // when
      await cache.set(config1, 'data1');
      await cache.set(config2, 'data2');

      // then
      expect(await cache.get(config1)).toBe('data1');
      expect(await cache.get(config2)).toBe('data2');
    });

    it('SHOULD generate different keys for different params WHEN params differ WHEN condition is met', async () => {
      // given
      const config1: ApiRequestConfig = { method: 'GET' as const, url: '/api/test', params: { id: 1 } };
      const config2: ApiRequestConfig = { method: 'GET' as const, url: '/api/test', params: { id: 2 } };

      // when
      await cache.set(config1, 'data1');
      await cache.set(config2, 'data2');

      // then
      expect(await cache.get(config1)).toBe('data1');
      expect(await cache.get(config2)).toBe('data2');
    });

    it('SHOULD sort params for consistent key generation WHEN params order differs WHEN condition is met', async () => {
      // given
      const config1: ApiRequestConfig = { method: 'GET' as const, url: '/api/test', params: { a: 1, b: 2 } };
      const config2: ApiRequestConfig = { method: 'GET' as const, url: '/api/test', params: { b: 2, a: 1 } };

      // when
      await cache.set(config1, 'data');
      const result = await cache.get(config2);

      // then
      expect(result).toBe('data');
    });

    it('SHOULD use custom keyGenerator WHEN provided in config WHEN condition is met', async () => {
      // given
      const customKeyGenerator = jest.fn((config: ApiRequestConfig) => `custom-${config.url}`);
      const customConfig: CacheConfig = {
        ...defaultConfig,
        keyGenerator: customKeyGenerator,
      };
      const customCache = new ApiCache(customConfig);
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      await customCache.set(config, 'data');
      await customCache.get(config);

      // then
      expect(customKeyGenerator).toHaveBeenCalledTimes(2);
      expect(customKeyGenerator).toHaveBeenCalledWith(config);
    });
  });

  describe('get', () => {
    it('SHOULD return cached data WHEN valid cache exists WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      await cache.set(config, { result: 'success' });

      // when
      const result = await cache.get(config);

      // then
      expect(result).toEqual({ result: 'success' });
    });

    it('SHOULD return null WHEN cache is disabled WHEN condition is met', async () => {
      // given
      const disabledCache = new ApiCache({ ...defaultConfig, enabled: false });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      await disabledCache.set(config, 'data');

      // when
      const result = await disabledCache.get(config);

      // then
      expect(result).toBeNull();
    });

    it('SHOULD return null WHEN cache entry does not exist WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/nonexistent' };

      // when
      const result = await cache.get(config);

      // then
      expect(result).toBeNull();
    });

    it('SHOULD return null and remove expired cache WHEN cache TTL expired WHEN condition is met', async () => {
      // given
      const shortTtlCache = new ApiCache({ ...defaultConfig, ttl: 10 });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      await shortTtlCache.set(config, 'data');

      // when
      jest.advanceTimersByTime(20);
      const result = await shortTtlCache.get(config);

      // then
      expect(result).toBeNull();
      expect(shortTtlCache.size()).toBe(0);
    });

    it('SHOULD use custom storage get WHEN custom storage is configured WHEN condition is met', async () => {
      // given
      const mockGet = jest.fn().mockResolvedValue({
        data: 'custom-data',
        timestamp: Date.now(),
        ttl: 5000,
        key: 'test-key',
      });
      const customStorage = {
        get: mockGet,
        set: jest.fn(),
        delete: jest.fn(),
        clear: jest.fn(),
      };
      const customCache = new ApiCache({
        ...defaultConfig,
        storage: 'custom',
        customStorage,
      });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      const result = await customCache.get(config);

      // then
      expect(mockGet).toHaveBeenCalled();
      expect(result).toBe('custom-data');
    });

    it('SHOULD return null from custom storage WHEN item is expired WHEN condition is met', async () => {
      // given
      const expiredItem = {
        data: 'old-data',
        timestamp: Date.now() - 10000,
        ttl: 5000,
        key: 'test-key',
      };
      const mockGet = jest.fn().mockResolvedValue(expiredItem);
      const customStorage = {
        get: mockGet,
        set: jest.fn(),
        delete: jest.fn(),
        clear: jest.fn(),
      };
      const customCache = new ApiCache({
        ...defaultConfig,
        storage: 'custom',
        customStorage,
      });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      const result = await customCache.get(config);

      // then
      expect(result).toBeNull();
    });

    it('SHOULD return null from custom storage WHEN item is invalid WHEN condition is met', async () => {
      // given
      const invalidItem = { invalid: 'structure' };
      const mockGet = jest.fn().mockResolvedValue(invalidItem);
      const customStorage = {
        get: mockGet,
        set: jest.fn(),
        delete: jest.fn(),
        clear: jest.fn(),
      };
      const customCache = new ApiCache({
        ...defaultConfig,
        storage: 'custom',
        customStorage,
      });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      const result = await customCache.get(config);

      // then
      expect(result).toBeNull();
    });
  });

  describe('set', () => {
    it('SHOULD store data in cache WHEN set is called WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      const data = { id: 1, name: 'Test' };

      // when
      await cache.set(config, data);
      const result = await cache.get(config);

      // then
      expect(result).toEqual(data);
      expect(cache.size()).toBe(1);
    });

    it('SHOULD not store data WHEN cache is disabled WHEN condition is met', async () => {
      // given
      const disabledCache = new ApiCache({ ...defaultConfig, enabled: false });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      await disabledCache.set(config, 'data');

      // then
      expect(disabledCache.size()).toBe(0);
    });

    it('SHOULD update existing cache entry WHEN set is called with same key WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      await cache.set(config, 'old-data');

      // when
      await cache.set(config, 'new-data');
      const result = await cache.get(config);

      // then
      expect(result).toBe('new-data');
      expect(cache.size()).toBe(1);
    });

    it('SHOULD evict old items WHEN cache size exceeds maxSize WHEN condition is met', async () => {
      // given
      const smallCache = new ApiCache({ ...defaultConfig, maxSize: 3 });

      // when - add 5 items to cache with maxSize 3
      for (let i = 0; i < 5; i++) {
        await smallCache.set({ method: 'GET' as const, url: `/api/test${i}` }, `data${i}`);
      }

      // then
      expect(smallCache.size()).toBeLessThanOrEqual(3);
    });

    it('SHOULD use custom storage set WHEN custom storage is configured WHEN condition is met', async () => {
      // given
      const mockSet = jest.fn().mockResolvedValue(undefined);
      const customStorage = {
        get: jest.fn(),
        set: mockSet,
        delete: jest.fn(),
        clear: jest.fn(),
      };
      const customCache = new ApiCache({
        ...defaultConfig,
        storage: 'custom',
        customStorage,
      });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      await customCache.set(config, 'data');

      // then
      expect(mockSet).toHaveBeenCalled();
      const callArgs = mockSet.mock.calls[0];
      expect(callArgs[1]).toMatchObject({
        data: 'data',
        ttl: defaultConfig.ttl,
      });
    });

    it('SHOULD store complex data structures WHEN set is called WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      const complexData = {
        users: [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }],
        meta: { total: 2, page: 1 },
        nested: { deep: { value: 'test' } },
      };

      // when
      await cache.set(config, complexData);
      const result = await cache.get(config);

      // then
      expect(result).toEqual(complexData);
    });
  });

  describe('delete', () => {
    it('SHOULD remove cache entry WHEN delete is called WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      await cache.set(config, 'data');
      expect(cache.size()).toBe(1);

      // when
      await cache.delete(config);

      // then
      expect(cache.size()).toBe(0);
      expect(await cache.get(config)).toBeNull();
    });

    it('SHOULD not throw error WHEN deleting nonexistent entry WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/nonexistent' };

      // when/then
      await expect(cache.delete(config)).resolves.not.toThrow();
      expect(cache.size()).toBe(0);
    });

    it('SHOULD use custom storage delete WHEN custom storage is configured WHEN condition is met', async () => {
      // given
      const mockDelete = jest.fn().mockResolvedValue(undefined);
      const customStorage = {
        get: jest.fn(),
        set: jest.fn(),
        delete: mockDelete,
        clear: jest.fn(),
      };
      const customCache = new ApiCache({
        ...defaultConfig,
        storage: 'custom',
        customStorage,
      });
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when
      await customCache.delete(config);

      // then
      expect(mockDelete).toHaveBeenCalled();
    });
  });

  describe('clear', () => {
    it('SHOULD remove all cache entries WHEN clear is called WHEN condition is met', async () => {
      // given
      await cache.set({ method: 'GET' as const, url: '/api/test1' }, 'data1');
      await cache.set({ method: 'GET' as const, url: '/api/test2' }, 'data2');
      await cache.set({ method: 'GET' as const, url: '/api/test3' }, 'data3');
      expect(cache.size()).toBe(3);

      // when
      await cache.clear();

      // then
      expect(cache.size()).toBe(0);
    });

    it('SHOULD use custom storage clear WHEN custom storage is configured WHEN condition is met', async () => {
      // given
      const mockClear = jest.fn().mockResolvedValue(undefined);
      const customStorage = {
        get: jest.fn(),
        set: jest.fn(),
        delete: jest.fn(),
        clear: mockClear,
      };
      const customCache = new ApiCache({
        ...defaultConfig,
        storage: 'custom',
        customStorage,
      });

      // when
      await customCache.clear();

      // then
      expect(mockClear).toHaveBeenCalled();
    });
  });

  describe('size', () => {
    it('SHOULD return correct cache size WHEN size is called WHEN condition is met', async () => {
      // given
      expect(cache.size()).toBe(0);

      // when
      await cache.set({ method: 'GET' as const, url: '/api/test1' }, 'data1');
      await cache.set({ method: 'GET' as const, url: '/api/test2' }, 'data2');

      // then
      expect(cache.size()).toBe(2);
    });

    it('SHOULD update size correctly after deletions WHEN delete is called WHEN condition is met', async () => {
      // given
      const config = { method: 'GET' as const as const, url: '/api/test' };
      await cache.set(config, 'data');
      expect(cache.size()).toBe(1);

      // when
      await cache.delete(config);

      // then
      expect(cache.size()).toBe(0);
    });
  });

  describe('updateConfig', () => {
    it('SHOULD update cache configuration WHEN updateConfig is called WHEN condition is met', () => {
      // given
      const initialTtl = cache.getStats().ttl;
      const newConfig: Partial<CacheConfig> = { ttl: 10000, maxSize: 50 };

      // when
      cache.updateConfig(newConfig);

      // then
      const stats = cache.getStats();
      expect(stats.ttl).toBe(10000);
      expect(stats.maxSize).toBe(50);
      expect(stats.ttl).not.toBe(initialTtl);
    });

    it('SHOULD merge config with existing config WHEN partial config is provided WHEN condition is met', () => {
      // given
      const newConfig: Partial<CacheConfig> = { ttl: 8000 };

      // when
      cache.updateConfig(newConfig);

      // then
      const stats = cache.getStats();
      expect(stats.ttl).toBe(8000);
      expect(stats.maxSize).toBe(10);
      expect(stats.enabled).toBe(true);
    });
  });

  describe('getStats', () => {
    it('SHOULD return cache statistics WHEN getStats is called WHEN condition is met', () => {
      // when
      const stats = cache.getStats();

      // then
      expect(stats).toHaveProperty('totalItems');
      expect(stats).toHaveProperty('validItems');
      expect(stats).toHaveProperty('expiredItems');
      expect(stats).toHaveProperty('maxSize');
      expect(stats).toHaveProperty('ttl');
      expect(stats).toHaveProperty('enabled');
      expect(stats.totalItems).toBe(0);
      expect(stats.validItems).toBe(0);
      expect(stats.expiredItems).toBe(0);
      expect(stats.maxSize).toBe(10);
      expect(stats.ttl).toBe(5000);
      expect(stats.enabled).toBe(true);
    });

    it('SHOULD correctly count valid and expired items WHEN getStats is called WHEN condition is met', async () => {
      // given
      const shortTtlCache = new ApiCache({ ...defaultConfig, ttl: 10 });
      await shortTtlCache.set({ method: 'GET' as const, url: '/api/test1' }, 'data1');
      await shortTtlCache.set({ method: 'GET' as const, url: '/api/test2' }, 'data2');

      // when - wait for one to expire
      jest.advanceTimersByTime(15);
      await shortTtlCache.set({ method: 'GET' as const, url: '/api/test3' }, 'data3');
      const stats = shortTtlCache.getStats();

      // then
      expect(stats.totalItems).toBe(3);
      expect(stats.expiredItems).toBeGreaterThan(0);
      expect(stats.validItems).toBeGreaterThan(0);
    });
  });

  describe('evictOldestItems', () => {
    it('SHOULD evict 10% of oldest items WHEN cache reaches maxSize WHEN condition is met', async () => {
      // given
      const cacheWithSize = new ApiCache({ ...defaultConfig, maxSize: 10 });

      // when - fill cache to max
      for (let i = 0; i < 10; i++) {
        await cacheWithSize.set({ method: 'GET' as const, url: `/api/test${i}` }, `data${i}`);

        jest.advanceTimersByTime(5);
      }


      await cacheWithSize.set({ method: 'GET' as const, url: '/api/test-new' }, 'new-data');

      // then
      expect(cacheWithSize.size()).toBeLessThanOrEqual(10);

      const newest = await cacheWithSize.get({ method: 'GET' as const, url: '/api/test-new' });
      expect(newest).toBe('new-data');
    });

    it('SHOULD remove oldest items first WHEN eviction is triggered WHEN condition is met', async () => {
      // given
      const smallCache = new ApiCache({ ...defaultConfig, maxSize: 5 });
      const firstConfig = { method: 'GET' as const, url: '/api/first' };
      const lastConfig = { method: 'GET' as const, url: '/api/last' };

      // when - add first item
      await smallCache.set(firstConfig, 'first-data');
      jest.advanceTimersByTime(10);


      for (let i = 0; i < 5; i++) {
        await smallCache.set({ method: 'GET' as const, url: `/api/test${i}` }, `data${i}`);
        jest.advanceTimersByTime(5);
      }


      await smallCache.set(lastConfig, 'last-data');

      // then
      const first = await smallCache.get(firstConfig);
      const last = await smallCache.get(lastConfig);

      expect(first).toBeNull();
      expect(last).toBe('last-data');
    });
  });

  describe('edge cases', () => {
    it('SHOULD handle empty config objects WHEN minimal config is provided WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = {};

      // when
      await cache.set(config, 'data');
      const result = await cache.get(config);

      // then
      expect(result).toBe('data');
    });

    it('SHOULD handle null and undefined data WHEN set is called WHEN condition is met', async () => {
      // given
      const config1: ApiRequestConfig = { method: 'GET' as const, url: '/api/null' };
      const config2: ApiRequestConfig = { method: 'GET' as const, url: '/api/undefined' };

      // when
      await cache.set(config1, null);
      await cache.set(config2, undefined);

      // then
      expect(await cache.get(config1)).toBeNull();
      expect(await cache.get(config2)).toBeUndefined();
    });

    it('SHOULD handle special characters in URLs WHEN generating keys WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = {
        method: 'GET' as const,
        url: '/api/test?query=hello&filter[]=1&filter[]=2',
      };

      // when
      await cache.set(config, 'data');
      const result = await cache.get(config);

      // then
      expect(result).toBe('data');
    });

    it('SHOULD handle concurrent get/set operations WHEN called simultaneously WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };

      // when - concurrent operations
      await Promise.all([
        cache.set(config, 'data1'),
        cache.set(config, 'data2'),
        cache.set(config, 'data3'),
      ]);

      // then - last write wins
      const result = await cache.get(config);
      expect(result).toBeTruthy();
      expect(cache.size()).toBe(1);
    });

    it('SHOULD handle very large data objects WHEN set is called WHEN condition is met', async () => {
      // given
      const config: ApiRequestConfig = { method: 'GET' as const, url: '/api/test' };
      const largeData = Array.from({ length: 1000 }, (_, i) => ({
        id: i,
        name: `Item ${i}`,
        data: Array.from({ length: 100 }, (_, j) => j),
      }));

      // when
      await cache.set(config, largeData);
      const result = await cache.get(config);

      // then
      expect(result).toEqual(largeData);
      expect(Array.isArray(result)).toBe(true);
      expect((result as typeof largeData).length).toBe(1000);
    });
  });
});
