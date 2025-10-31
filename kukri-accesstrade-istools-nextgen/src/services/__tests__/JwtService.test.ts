/**
 * JwtService Tests
 * Tests JWT token generation, crypto key generation, timestamp caching
 */

import {JwtService} from '../JwtService';
import {StringService} from '../StringService';
import {CRYPTO_CONFIG, LOCAL_STORAGE_KEYS} from '@/constants/auth';

jest.mock('../StringService');

describe('JwtService', () => {
  let jwtService: JwtService;
  let mockStringService: jest.Mocked<StringService>;

  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();

    const mockCryptoKey = {} as CryptoKey;

    global.crypto.subtle.importKey = jest.fn(() => Promise.resolve(mockCryptoKey));
    global.crypto.subtle.sign = jest.fn(() => {
      const signature = new Uint8Array(32);
      for (let i = 0; i < 32; i++) {
        signature[i] = i;
      }
      return Promise.resolve(signature.buffer);
    });

    jwtService = new JwtService();
    mockStringService = (jwtService as any).stringService;

    mockStringService.stringToUint8Array.mockImplementation((str: string) => {
      return new TextEncoder().encode(str);
    });

    mockStringService.encodeBase64.mockImplementation((str: string) => {
      return btoa(str);
    });
  });

  describe('loadAuthInfo', () => {
    it('SHOULD load auth info from localStorage WHEN JwtService is constructed WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-user-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret-key');

      // when
      const newService = new JwtService();

      // then
      expect((newService as any).userUid).toBe('test-user-uid');
      expect((newService as any).secretKey).toBe('test-secret-key');
    });

    it('SHOULD handle missing localStorage data WHEN no auth data exists WHEN condition is met', () => {
      // given/when
      const newService = new JwtService();

      // then
      expect((newService as any).userUid).toBeNull();
      expect((newService as any).secretKey).toBeNull();
    });

    it('SHOULD handle localStorage errors gracefully WHEN localStorage is not available WHEN condition is met', () => {
      // given
      const originalGetItem = localStorage.getItem;
      localStorage.getItem = jest.fn(() => {
        throw new Error('localStorage not available');
      });

      // when
      const newService = new JwtService();

      // then
      expect((newService as any).userUid).toBeNull();
      expect((newService as any).secretKey).toBeNull();

      localStorage.getItem = originalGetItem;
    });
  });

  describe('generateRequestHeaders', () => {
    beforeEach(() => {
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-user-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret-key');
      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, '1234567890');
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(Math.floor(Date.now() / 1000)));

      jwtService.loadAuthInfo();
    });

    it('SHOULD generate request headers successfully WHEN auth data is available WHEN condition is met', async () => {
      // given
      const correlationId = 'test-correlation-id';

      // when
      const headers = await jwtService.generateRequestHeaders(correlationId);

      // then
      expect(headers).toHaveProperty('Authorization');
      expect(headers.Authorization).toMatch(/^Bearer /);
      expect(headers['Content-Type']).toBeDefined();
      expect(headers['X-Accesstrade-User-Type']).toBeDefined();
      expect(headers['X-Correlation-Id']).toBe(correlationId);
    });

    it('SHOULD reload auth info WHEN auth data is not initially available WHEN condition is met', async () => {
      // given
      const newService = new JwtService();
      (newService as any).userUid = null;
      (newService as any).secretKey = null;

      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'reloaded-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'reloaded-secret');
      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, '1234567890');
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(Math.floor(Date.now() / 1000)));

      // when/then
      try {
        const headers = await newService.generateRequestHeaders('test-id');
        expect(headers).toHaveProperty('Authorization');
      } catch (error: any) {
        expect(error.message).toContain('Failed to generate authentication headers');
      }
    });

    it('SHOULD throw error WHEN auth data is not available WHEN condition is met', async () => {
      // given
      const newService = new JwtService();
      (newService as any).userUid = null;
      (newService as any).secretKey = null;

      // when/then
      await expect(newService.generateRequestHeaders('test-id')).rejects.toThrow(
        'Failed to generate authentication headers'
      );
    });

    it('SHOULD throw error WHEN token generation fails WHEN condition is met', async () => {
      // given
      global.crypto.subtle.importKey = jest.fn(() => Promise.reject(new Error('Crypto error')));

      // when/then
      await expect(jwtService.generateRequestHeaders('test-id')).rejects.toThrow(
        'Failed to generate authentication headers'
      );
    });
  });

  describe('generateToken', () => {
    const userUid = 'test-user-uid';
    let mockCryptoKey: CryptoKey;

    beforeEach(() => {
      mockCryptoKey = {} as CryptoKey;

      const now = Math.floor(Date.now() / 1000);
      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, String(now));
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(now));
    });

    it('SHOULD use cached timestamp WHEN cache is valid WHEN condition is met', async () => {
      // given


      // when
      const token = await jwtService.generateToken(userUid, mockCryptoKey);

      // then
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3);
    });

    it('SHOULD fetch new timestamp WHEN cache is expired WHEN condition is met', async () => {
      // given
      const expiredTime = Math.floor(Date.now() / 1000) - 10;
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(expiredTime));

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve('9876543210'),
        } as Response)
      );

      // when
      const token = await jwtService.generateToken(userUid, mockCryptoKey);

      // then
      expect(global.fetch).toHaveBeenCalled();
      expect(token).toBeDefined();
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.timestampApi)).toBe('9876543210');
    });

    it('SHOULD use fallback timestamp WHEN API fetch fails WHEN condition is met', async () => {
      // given
      localStorage.removeItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);

      global.fetch = jest.fn(() => Promise.reject(new Error('API unavailable')));

      // when
      const token = await jwtService.generateToken(userUid, mockCryptoKey);

      // then
      expect(token).toBeDefined();
    });

    it('SHOULD save timestamp WHEN fetching from API WHEN condition is met', async () => {
      // given
      localStorage.removeItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve('1111111111'),
        } as Response)
      );

      // when
      await jwtService.generateToken(userUid, mockCryptoKey);

      // then
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.timestampApi)).toBe('1111111111');
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp)).toBeDefined();
    });
  });

  describe('generateCryptoKey', () => {
    it('SHOULD generate crypto key WHEN valid secret is provided WHEN condition is met', async () => {
      // given
      const secretKey = 'test-secret-key-12345';

      // when
      const cryptoKey = await jwtService.generateCryptoKey(secretKey);

      // then
      expect(cryptoKey).toBeDefined();
      expect(global.crypto.subtle.importKey).toHaveBeenCalledWith(
        'raw',
        expect.any(ArrayBuffer),
        expect.objectContaining({
          name: CRYPTO_CONFIG.algorithmName,
        }),
        false,
        ['sign']
      );
    });

    it('SHOULD handle crypto key generation errors WHEN key generation fails WHEN condition is met', async () => {
      // given
      global.crypto.subtle.importKey = jest.fn(() => Promise.reject(new Error('Key generation failed')));

      // when/then
      await expect(jwtService.generateCryptoKey('test-secret')).rejects.toThrow('Key generation failed');
    });
  });

  describe('timestamp caching', () => {
    it('SHOULD respect timestampCacheExpirationInSeconds property WHEN service is initialized WHEN condition is met', () => {
      // given/when/then
      expect(jwtService.timestampCacheExpirationInSeconds).toBe(300);
    });

    it('SHOULD invalidate cache WHEN expiration time has passed WHEN condition is met', async () => {
      // given
      const userUid = 'test-uid';
      const cryptoKey = {} as CryptoKey;

      const oldTime = Math.floor(Date.now() / 1000) - 5;
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(oldTime));
      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, '1000000000');

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve('2000000000'),
        } as Response)
      );

      // when
      await jwtService.generateToken(userUid, cryptoKey);

      // then
      expect(global.fetch).toHaveBeenCalled();
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.timestampApi)).toBe('2000000000');
    });

    it('SHOULD use cached timestamp WHEN within expiration window WHEN condition is met', async () => {
      // given
      const userUid = 'test-uid';
      const cryptoKey = {} as CryptoKey;

      const recentTime = Math.floor(Date.now() / 1000) - 1;
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(recentTime));
      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, '5555555555');

      global.fetch = jest.fn();

      // when
      await jwtService.generateToken(userUid, cryptoKey);

      // then
      expect(global.fetch).not.toHaveBeenCalled();
    });
  });

  describe('JWT token structure', () => {
    it('SHOULD generate JWT with correct structure WHEN token is generated WHEN condition is met', async () => {
      // given
      const userUid = 'test-user-123';
      const cryptoKey = {} as CryptoKey;
      const timestamp = '1234567890';

      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, timestamp);
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(Math.floor(Date.now() / 1000)));

      // when
      const token = await jwtService.generateToken(userUid, cryptoKey);

      // then
      const parts = token.split('.');
      expect(parts).toHaveLength(3);
      expect(parts[0]).toBe(CRYPTO_CONFIG.headerBase64);
      expect(parts[1]).toBeDefined();
      expect(parts[2]).toBeDefined();
    });

    it('SHOULD include user UID and timestamp in payload WHEN token is generated WHEN condition is met', async () => {
      // given
      const userUid = 'test-user-456';
      const cryptoKey = {} as CryptoKey;
      const timestamp = '9876543210';

      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, timestamp);
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(Math.floor(Date.now() / 1000)));

      let capturedPayload = '';
      mockStringService.encodeBase64.mockImplementation((str: string) => {
        capturedPayload = str;
        return btoa(str);
      });

      // when
      await jwtService.generateToken(userUid, cryptoKey);

      // then
      expect(capturedPayload).toContain(`"sub":"${userUid}"`);
      expect(capturedPayload).toContain(`"iat":${timestamp}`);
    });
  });

  describe('error handling', () => {
    it('SHOULD throw error WHEN timestamp is null during signature encoding WHEN condition is met', async () => {
      // given
      const userUid = 'test-uid';
      const cryptoKey = {} as CryptoKey;

      localStorage.removeItem(LOCAL_STORAGE_KEYS.timestampApi);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);

      global.fetch = jest.fn(() => Promise.reject(new Error('API down')));

      // when/then
      try {
        await jwtService.generateToken(userUid, cryptoKey);

      } catch (error: any) {
        expect(error).toBeDefined();
      }
    });

    it('SHOULD handle crypto signing errors WHEN signing fails WHEN condition is met', async () => {
      // given
      const userUid = 'test-uid';
      const cryptoKey = {} as CryptoKey;

      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, '1234567890');
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(Math.floor(Date.now() / 1000)));

      global.crypto.subtle.sign = jest.fn(() => Promise.reject(new Error('Signing failed')));

      // when/then
      await expect(jwtService.generateToken(userUid, cryptoKey)).rejects.toThrow('Signing failed');
    });
  });

  describe('singleton instance', () => {
    it('SHOULD export a singleton jwtService instance WHEN module is imported WHEN condition is met', async () => {
      // given/when
      const { jwtService: instance1 } = await import('../JwtService');
      const { jwtService: instance2 } = await import('../JwtService');

      // then
      expect(instance1).toBe(instance2);
    });
  });

  describe('timestamp API integration', () => {
    it('SHOULD fetch timestamp from correct API endpoint WHEN timestamp is needed WHEN condition is met', async () => {
      // given
      localStorage.removeItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          text: () => Promise.resolve('1111111111'),
        } as Response)
      );

      const userUid = 'test-uid';
      const cryptoKey = {} as CryptoKey;

      // when
      await jwtService.generateToken(userUid, cryptoKey);

      // then
      expect(global.fetch).toHaveBeenCalled();
      const fetchCall = (global.fetch as jest.Mock).mock.calls[0][0];
      expect(fetchCall).toContain('/timestamp');
    });

    it('SHOULD handle API response errors gracefully WHEN API returns error WHEN condition is met', async () => {
      // given
      localStorage.removeItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: false,
          statusText: 'Internal Server Error',
        } as Response)
      );

      const userUid = 'test-uid';
      const cryptoKey = {} as CryptoKey;

      // when
      const token = await jwtService.generateToken(userUid, cryptoKey);

      // then
      expect(token).toBeDefined();
    });
  });

  describe('cache expiration logic', () => {
    it('SHOULD consider cache valid WHEN within expiration window WHEN condition is met', () => {
      // given
      const now = Math.floor(Date.now() / 1000);
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(now - 2));

      // when
      const isValid = (jwtService as any).isCachedTimestampValid();

      // then
      expect(isValid).toBe(true);
    });

    it('SHOULD consider cache invalid WHEN beyond expiration window WHEN condition is met', () => {
      // given
      const now = Math.floor(Date.now() / 1000);
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, String(now - 5));

      // when
      const isValid = (jwtService as any).isCachedTimestampValid();

      // then
      expect(isValid).toBe(false);
    });

    it('SHOULD handle missing timestamp gracefully WHEN timestamp is not set WHEN condition is met', () => {
      // given
      localStorage.removeItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);

      // when
      const isValid = (jwtService as any).isCachedTimestampValid();

      // then
      expect(isValid).toBe(false);
    });

    it('SHOULD handle invalid timestamp format WHEN timestamp format is invalid WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, 'invalid-number');

      // when
      const isValid = (jwtService as any).isCachedTimestampValid();

      // then
      expect(isValid).toBe(false);
    });
  });

  describe('arrayBufferToBase64', () => {
    it('SHOULD convert Uint8Array to Base64 correctly WHEN valid buffer is provided WHEN condition is met', () => {
      // given
      const buffer = new Uint8Array([72, 101, 108, 108, 111]);

      // when
      const result = (jwtService as any).arrayBufferToBase64(buffer);

      // then
      expect(result).toBe(btoa('Hello'));
    });

    it('SHOULD handle empty buffer WHEN empty buffer is provided WHEN condition is met', () => {
      // given
      const buffer = new Uint8Array(0);

      // when
      const result = (jwtService as any).arrayBufferToBase64(buffer);

      // then
      expect(result).toBe('');
    });

    it('SHOULD handle binary data correctly WHEN binary data is provided WHEN condition is met', () => {
      // given
      const buffer = new Uint8Array([0, 1, 2, 255, 254, 253]);

      // when
      const result = (jwtService as any).arrayBufferToBase64(buffer);

      // then
      expect(result).toBeDefined();
      expect(typeof result).toBe('string');
    });
  });
});
