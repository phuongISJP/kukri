import { CacheConfig, CacheItem, ApiRequestConfig } from '@/types/api';

export class ApiCache {
  private cache: Map<string, CacheItem> = new Map();
  private config: CacheConfig;

  constructor(config: CacheConfig) {
    this.config = config;
  }

  /**
   * Generates a cache key from the request configuration
   */
  private generateKey(config: ApiRequestConfig): string {
    if (this.config.keyGenerator) {
      return this.config.keyGenerator(config);
    }

    const { method = 'GET', baseURL = '', params = {} } = config;
    const url = config.url || '';
    const fullUrl = baseURL + url;

    const paramsString = Object.keys(params)
      .sort()
      .map(key => `${key}=${JSON.stringify(params[key])}`)
      .join('&');

    return `${method}:${fullUrl}${paramsString ? '?' + paramsString : ''}`;
  }

  /**
   * Gets a cached response if it exists and is not expired
   */
  public async get<T = unknown>(config: ApiRequestConfig): Promise<T | null> {
    if (!this.config.enabled) {
      return null;
    }

    const key = this.generateKey(config);

    if (this.config.storage === 'custom' && this.config.customStorage) {
      const item = await this.config.customStorage.get(key);
      if (this.isCacheItem(item) && this.isValidCacheItem(item)) {
        return item.data as T;
      }
      return null;
    }

    const item = this.cache.get(key);
    if (item && this.isValidCacheItem(item)) {
      return item.data as T;
    }

    if (item) {
      this.cache.delete(key);
    }

    return null;
  }

  /**
   * Stores a response in the cache
   */
  public async set<T = unknown>(config: ApiRequestConfig, data: T): Promise<void> {
    if (!this.config.enabled) {
      return;
    }

    const key = this.generateKey(config);
    const item: CacheItem<T> = {
      data,
      timestamp: Date.now(),
      ttl: this.config.ttl,
      key,
    };

    if (this.config.storage === 'custom' && this.config.customStorage) {
      await this.config.customStorage.set(key, item, this.config.ttl);
      return;
    }

    if (this.cache.size >= this.config.maxSize) {
      this.evictOldestItems();
    }

    this.cache.set(key, item);
  }

  /**
   * Removes a specific item from the cache
   */
  public async delete(config: ApiRequestConfig): Promise<void> {
    const key = this.generateKey(config);

    if (this.config.storage === 'custom' && this.config.customStorage) {
      await this.config.customStorage.delete(key);
      return;
    }

    this.cache.delete(key);
  }

  /**
   * Clears all cached items
   */
  public async clear(): Promise<void> {
    if (this.config.storage === 'custom' && this.config.customStorage) {
      await this.config.customStorage.clear();
      return;
    }

    this.cache.clear();
  }

  /**
   * Gets the current cache size
   */
  public size(): number {
    return this.cache.size;
  }

  /**
   * Checks if a cache item is still valid (not expired)
   */
  private isValidCacheItem(item: CacheItem): boolean {
    const now = Date.now();
    return (now - item.timestamp) < item.ttl;
  }

  private isCacheItem(value: unknown): value is CacheItem<unknown> {
    if (!value || typeof value !== 'object') return false;
    const v = value as Record<string, unknown>;
    return 'data' in v && 'timestamp' in v && 'ttl' in v && 'key' in v;
  }

  /**
   * Removes the oldest items from the cache to make room for new ones
   */
  private evictOldestItems(): void {
    const itemsToRemove = Math.ceil(this.config.maxSize * 0.1);
    const sortedEntries = Array.from(this.cache.entries())
      .sort(([, a], [, b]) => a.timestamp - b.timestamp);

    for (let i = 0; i < itemsToRemove && i < sortedEntries.length; i++) {
      this.cache.delete(sortedEntries[i][0]);
    }
  }

  /**
   * Updates the cache configuration
   */
  public updateConfig(config: Partial<CacheConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Gets cache statistics
   */
  public getStats() {
    let validItems = 0;
    let expiredItems = 0;

    for (const item of this.cache.values()) {
      if (this.isValidCacheItem(item)) {
        validItems++;
      } else {
        expiredItems++;
      }
    }

    return {
      totalItems: this.cache.size,
      validItems,
      expiredItems,
      maxSize: this.config.maxSize,
      ttl: this.config.ttl,
      enabled: this.config.enabled,
    };
  }
}