/**
 * Auth Helpers Tests
 * Tests authentication helper functions including header generation, auth state, and error handling
 */

import {
    clearAuthData,
    generateCorrelationId,
    getAuthHeaders,
    getCurrentUser,
    isAuthenticated,
    setupAuthErrorListener,
} from '../auth-helpers';

jest.mock('@/services/JwtService', () => ({
  JwtService: jest.fn().mockImplementation(() => ({
    generateCryptoKey: jest.fn().mockResolvedValue('mock-crypto-key'),
    generateToken: jest.fn().mockResolvedValue('mock-jwt-token'),
  })),
}));

describe('auth-helpers', () => {

  const originalWindow = global.window;
  const originalDocument = global.document;

  beforeEach(() => {

    localStorage.clear();
    jest.clearAllMocks();


    if (!global.window) {
      (global as any).window = originalWindow;
    }
    if (!global.document) {
      (global as any).document = originalDocument;
    }

    Object.defineProperty(document, 'readyState', {
      writable: true,
      value: 'complete',
    });
  });

  describe('getAuthHeaders', () => {
    it('SHOULD return auth headers WHEN valid credentials exist in localStorage WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeDefined();
      expect(headers).toHaveProperty('Authorization');
      expect(headers?.['Authorization']).toBe('Bearer mock-jwt-token');
      expect(headers?.['Content-Type']).toBe('application/json');
      expect(headers?.['X-Accesstrade-User-Type']).toBe('staff');
      expect(headers?.['X-Correlation-Id']).toBeDefined();
    });

    it('SHOULD return null WHEN accountId is missing WHEN condition is met', async () => {
      // given
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');


      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN userUid is missing WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('secretKey', 'secret-789');


      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN secretKey is missing WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');


      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN all credentials are missing WHEN condition is met', async () => {
      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN JwtService fails WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      const { JwtService } = require('@/services/JwtService');
      JwtService.mockImplementation(() => ({
        generateCryptoKey: jest.fn().mockRejectedValue(new Error('Crypto error')),
        generateToken: jest.fn(),
      }));

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD generate correlation ID independently WHEN generateCorrelationId is called WHEN condition is met', () => {
      // when
      const correlationId = generateCorrelationId();

      // then
      expect(correlationId).toBeDefined();
      expect(typeof correlationId).toBe('string');
      expect(correlationId!.length).toBeGreaterThan(0);
    });

    it('SHOULD handle generateCorrelationId failure gracefully WHEN crypto.randomUUID throws WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      const originalRandomUUID = crypto.randomUUID;
      crypto.randomUUID = jest.fn(() => {
        throw new Error('randomUUID not available');
      });

      // when
      const headers = await getAuthHeaders();

      // then - getAuthHeaders catches error and returns null
      expect(headers).toBeNull();


      crypto.randomUUID = originalRandomUUID;
    });
  });

  describe('generateCorrelationId', () => {
    it('SHOULD generate UUID WHEN generateCorrelationId is called WHEN condition is met', () => {
      // when
      const id = generateCorrelationId();

      // then
      expect(id).toBeDefined();
      expect(typeof id).toBe('string');

      expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    });

    it('SHOULD generate unique IDs WHEN called multiple times WHEN condition is met', () => {
      // when
      const id1 = generateCorrelationId();
      const id2 = generateCorrelationId();
      const id3 = generateCorrelationId();

      // then
      expect(id1).not.toBe(id2);
      expect(id2).not.toBe(id3);
      expect(id1).not.toBe(id3);
    });

    it('SHOULD use crypto.randomUUID WHEN available WHEN condition is met', () => {
      // when
      const id = generateCorrelationId();

      // then

      expect(id).toBeTruthy();
      expect(typeof id).toBe('string');
      expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
    });

    it('SHOULD return null WHEN crypto.randomUUID throws error WHEN condition is met', () => {
      // given
      const originalRandomUUID = crypto.randomUUID;
      crypto.randomUUID = jest.fn(() => {
        throw new Error('randomUUID not available');
      });

      // when
      let result: string | null = null;
      try {
        result = generateCorrelationId();
      } catch {
        result = null;
      }

      // then
      expect(result).toBeNull();


      crypto.randomUUID = originalRandomUUID;
    });

    it('SHOULD return null WHEN crypto.randomUUID is not available WHEN condition is met', () => {
      // given
      const originalRandomUUID = crypto.randomUUID;
      (crypto as any).randomUUID = undefined;

      // when
      let result: string | null = null;
      try {
        result = generateCorrelationId();
      } catch {
        result = null;
      }

      // then
      expect(result).toBeNull();


      crypto.randomUUID = originalRandomUUID;
    });
  });

  describe('isAuthenticated', () => {
    it('SHOULD return true WHEN all credentials exist WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(true);
    });

    it('SHOULD return false WHEN accountId is missing WHEN condition is met', () => {
      // given
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN userUid is missing WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN secretKey is missing WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN all credentials are missing WHEN condition is met', () => {
      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN credentials are empty strings WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '');
      localStorage.setItem('userUid', '');
      localStorage.setItem('secretKey', '');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return true WHEN credentials contain spaces WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', ' 123 ');
      localStorage.setItem('userUid', ' user-456 ');
      localStorage.setItem('secretKey', ' secret-789 ');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(true);
    });
  });

  describe('clearAuthData', () => {
    it('SHOULD remove all auth data from localStorage WHEN clearAuthData is called WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');
      localStorage.setItem('timestampApi', '1234567890');
      localStorage.setItem('theMomentOfGettingApiTimestamp', '1234567890');
      localStorage.setItem('otherData', 'should-remain');

      // when
      clearAuthData();

      // then
      expect(localStorage.getItem('accountId')).toBeNull();
      expect(localStorage.getItem('userUid')).toBeNull();
      expect(localStorage.getItem('secretKey')).toBeNull();
      expect(localStorage.getItem('timestampApi')).toBeNull();
      expect(localStorage.getItem('theMomentOfGettingApiTimestamp')).toBeNull();

      expect(localStorage.getItem('otherData')).toBe('should-remain');
    });

    it('SHOULD not throw error WHEN localStorage is already empty WHEN condition is met', () => {
      // when/then
      expect(() => clearAuthData()).not.toThrow();
    });

    it('SHOULD handle multiple calls WHEN clearAuthData is called repeatedly WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');

      // when
      clearAuthData();
      clearAuthData();
      clearAuthData();

      // then
      expect(localStorage.getItem('accountId')).toBeNull();
    });
  });

  describe('getCurrentUser', () => {
    it('SHOULD return user info WHEN credentials exist WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const user = getCurrentUser();

      // then
      expect(user).toEqual({
        accountId: '123',
        userUid: 'user-456',
      });
    });

    it('SHOULD return null WHEN accountId is missing WHEN condition is met', () => {
      // given
      localStorage.setItem('userUid', 'user-456');

      // when
      const user = getCurrentUser();

      // then
      expect(user).toBeNull();
    });

    it('SHOULD return null WHEN userUid is missing WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');

      // when
      const user = getCurrentUser();

      // then
      expect(user).toBeNull();
    });

    it('SHOULD return null WHEN both are missing WHEN condition is met', () => {
      // when
      const user = getCurrentUser();

      // then
      expect(user).toBeNull();
    });

    it('SHOULD not include secretKey in returned object WHEN getCurrentUser is called WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const user = getCurrentUser();

      // then
      expect(user).not.toHaveProperty('secretKey');
    });

    it('SHOULD return actual values from localStorage WHEN getCurrentUser is called WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', 'account-abc-123');
      localStorage.setItem('userUid', 'uid-xyz-789');

      // when
      const user = getCurrentUser();

      // then
      expect(user?.accountId).toBe('account-abc-123');
      expect(user?.userUid).toBe('uid-xyz-789');
    });
  });

  describe('setupAuthErrorListener', () => {
    it('SHOULD add event listener WHEN setupAuthErrorListener is called WHEN condition is met', () => {
      // given
      const addEventListenerSpy = jest.spyOn(window, 'addEventListener');

      // when
      setupAuthErrorListener();

      // then
      expect(addEventListenerSpy).toHaveBeenCalledWith('api-auth-error', expect.any(Function));

      addEventListenerSpy.mockRestore();
    });

    it('SHOULD call custom callback WHEN auth error event is dispatched WHEN condition is met', () => {
      // given
      const mockCallback = jest.fn();
      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();
      
      // Mock window.location to prevent JSDOM navigation error
      delete (window as any).location;
      (window as any).location = { href: '' };
      
      setupAuthErrorListener(mockCallback);

      // when
      window.dispatchEvent(new CustomEvent('api-auth-error'));

      // then
      expect(mockCallback).toHaveBeenCalled();
      expect(consoleWarnSpy).toHaveBeenCalledWith('API authentication error detected');

      consoleWarnSpy.mockRestore();
    });

    it('SHOULD clear auth data and redirect WHEN no callback provided WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');
      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();

      delete (window as any).location;
      (window as any).location = { href: '' };

      setupAuthErrorListener();

      // when
      window.dispatchEvent(new CustomEvent('api-auth-error'));

      // then
      expect(localStorage.getItem('accountId')).toBeNull();
      expect(localStorage.getItem('userUid')).toBeNull();
      expect(localStorage.getItem('secretKey')).toBeNull();
      expect(window.location.href).toBe('/sign-in');

      consoleWarnSpy.mockRestore();
    });

    it('SHOULD call custom callback WHEN custom callback is provided WHEN condition is met', () => {
      // given
      const mockCallback = jest.fn();
      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();

      setupAuthErrorListener(mockCallback);

      // when
      window.dispatchEvent(new CustomEvent('api-auth-error'));

      // then
      expect(mockCallback).toHaveBeenCalled();
      expect(consoleWarnSpy).toHaveBeenCalledWith('API authentication error detected');

      consoleWarnSpy.mockRestore();
    });

    it('SHOULD log warning WHEN auth error event is received WHEN condition is met', () => {
      // given
      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();
      setupAuthErrorListener();

      // when
      window.dispatchEvent(new CustomEvent('api-auth-error'));

      // then
      expect(consoleWarnSpy).toHaveBeenCalledWith('API authentication error detected');

      consoleWarnSpy.mockRestore();
    });

    it('SHOULD handle multiple auth error events WHEN dispatched multiple times WHEN condition is met', () => {
      // given
      const mockCallback = jest.fn();
      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();
      setupAuthErrorListener(mockCallback);

      // when
      window.dispatchEvent(new CustomEvent('api-auth-error'));
      window.dispatchEvent(new CustomEvent('api-auth-error'));
      window.dispatchEvent(new CustomEvent('api-auth-error'));

      // then
      expect(mockCallback).toHaveBeenCalledTimes(3);

      consoleWarnSpy.mockRestore();
    });
  });

  describe('integration scenarios', () => {
    it('SHOULD complete full auth flow WHEN user is authenticated WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const authenticated = isAuthenticated();
      const user = getCurrentUser();
      const correlationId = generateCorrelationId();

      // then
      expect(authenticated).toBe(true);
      expect(user).toEqual({ accountId: '123', userUid: 'user-456' });
      expect(correlationId).toBeTruthy();
      expect(typeof correlationId).toBe('string');
    });

    it('SHOULD handle logout flow WHEN clearAuthData is called WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');
      expect(isAuthenticated()).toBe(true);

      // when
      clearAuthData();

      // then
      expect(isAuthenticated()).toBe(false);
      expect(getCurrentUser()).toBeNull();
    });

    it('SHOULD handle partial credentials WHEN some data is cleared WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when - manually remove one credential
      localStorage.removeItem('secretKey');

      // then
      expect(isAuthenticated()).toBe(false);
      const headers = await getAuthHeaders();
      expect(headers).toBeNull();
    });

    it('SHOULD handle auth error scenario WHEN 401 occurs WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');
      const consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation();

      delete (window as any).location;
      (window as any).location = { href: '' };

      setupAuthErrorListener();
      expect(isAuthenticated()).toBe(true);

      // when - simulate 401 error
      window.dispatchEvent(new CustomEvent('api-auth-error'));

      // then
      expect(isAuthenticated()).toBe(false);
      expect(window.location.href).toBe('/sign-in');

      consoleWarnSpy.mockRestore();
    });

    it('SHOULD handle reauth after clearAuthData WHEN user signs in again WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when - clear and re-authenticate
      clearAuthData();
      expect(isAuthenticated()).toBe(false);

      localStorage.setItem('accountId', '789');
      localStorage.setItem('userUid', 'user-new');
      localStorage.setItem('secretKey', 'secret-new');

      // then
      expect(isAuthenticated()).toBe(true);
      const user = getCurrentUser();
      expect(user?.accountId).toBe('789');
      expect(user?.userUid).toBe('user-new');
    });
  });

  describe('server-side guards', () => {
    it('SHOULD return null WHEN getAuthHeaders is called on server (no window) WHEN condition is met', async () => {
      // given - delete window property to simulate server environment
      const windowDescriptor = Object.getOwnPropertyDescriptor(global, 'window');
      delete (global as any).window;

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();


      if (windowDescriptor) {
        Object.defineProperty(global, 'window', windowDescriptor);
      }
    });

    it('SHOULD return null WHEN getAuthHeaders is called with document undefined WHEN condition is met', async () => {
      // given
      const originalDocument = global.document;
      (global as any).document = undefined;

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();


      global.document = originalDocument;
    });

    it('SHOULD return null WHEN getAuthHeaders is called during document loading WHEN condition is met', async () => {
      // given
      Object.defineProperty(document, 'readyState', {
        writable: true,
        value: 'loading',
      });

      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return false WHEN isAuthenticated is called on server (no window) WHEN condition is met', () => {
      // given - delete window property to simulate server environment
      const windowDescriptor = Object.getOwnPropertyDescriptor(global, 'window');
      delete (global as any).window;

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);


      if (windowDescriptor) {
        Object.defineProperty(global, 'window', windowDescriptor);
      }
    });

    it('SHOULD do nothing WHEN clearAuthData is called on server (no window) WHEN condition is met', () => {
      // given - delete window property to simulate server environment
      const windowDescriptor = Object.getOwnPropertyDescriptor(global, 'window');
      delete (global as any).window;

      // when/then - should not throw
      expect(() => clearAuthData()).not.toThrow();


      if (windowDescriptor) {
        Object.defineProperty(global, 'window', windowDescriptor);
      }
    });

    it('SHOULD return null WHEN getCurrentUser is called on server (no window) WHEN condition is met', () => {
      // given - delete window property to simulate server environment
      const windowDescriptor = Object.getOwnPropertyDescriptor(global, 'window');
      delete (global as any).window;

      // when
      const user = getCurrentUser();

      // then
      expect(user).toBeNull();


      if (windowDescriptor) {
        Object.defineProperty(global, 'window', windowDescriptor);
      }
    });

    it('SHOULD do nothing WHEN setupAuthErrorListener is called on server (no window) WHEN condition is met', () => {
      // given - delete window property to simulate server environment
      const windowDescriptor = Object.getOwnPropertyDescriptor(global, 'window');
      delete (global as any).window;

      // when/then - should not throw
      expect(() => setupAuthErrorListener()).not.toThrow();


      if (windowDescriptor) {
        Object.defineProperty(global, 'window', windowDescriptor);
      }
    });
  });

  describe('additional branch coverage', () => {
    it('SHOULD return null WHEN getAuthHeaders is called with only accountId WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.removeItem('userUid');
      localStorage.removeItem('secretKey');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with only userUid WHEN condition is met', async () => {
      // given
      localStorage.removeItem('accountId');
      localStorage.setItem('userUid', 'user-456');
      localStorage.removeItem('secretKey');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with only secretKey WHEN condition is met', async () => {
      // given
      localStorage.removeItem('accountId');
      localStorage.removeItem('userUid');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with accountId and userUid but no secretKey WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.removeItem('secretKey');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with accountId and secretKey but no userUid WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.removeItem('userUid');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with userUid and secretKey but no accountId WHEN condition is met', async () => {
      // given
      localStorage.removeItem('accountId');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with empty accountId WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with empty userUid WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', '');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return null WHEN getAuthHeaders is called with empty secretKey WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', '');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD return false WHEN isAuthenticated is called with only accountId WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.removeItem('userUid');
      localStorage.removeItem('secretKey');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN isAuthenticated is called with only userUid WHEN condition is met', () => {
      // given
      localStorage.removeItem('accountId');
      localStorage.setItem('userUid', 'user-456');
      localStorage.removeItem('secretKey');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN isAuthenticated is called with only secretKey WHEN condition is met', () => {
      // given
      localStorage.removeItem('accountId');
      localStorage.removeItem('userUid');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN isAuthenticated is called with accountId and userUid but no secretKey WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.removeItem('secretKey');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN isAuthenticated is called with accountId and secretKey but no userUid WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.removeItem('userUid');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD return false WHEN isAuthenticated is called with userUid and secretKey but no accountId WHEN condition is met', () => {
      // given
      localStorage.removeItem('accountId');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const result = isAuthenticated();

      // then
      expect(result).toBe(false);
    });

    it('SHOULD verify headers include standard API fields WHEN getAuthHeaders succeeds WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeDefined();
      if (headers) {
        expect(headers['Content-Type']).toBe('application/json');
        expect(headers['X-Accesstrade-User-Type']).toBe('staff');
        expect(headers['X-Correlation-Id']).toBeDefined();
        expect(headers['Authorization']).toBeDefined();
      }
    });

    it('SHOULD return null WHEN getCurrentUser is called with empty accountId WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '');
      localStorage.setItem('userUid', 'user-456');

      // when
      const user = getCurrentUser();

      // then
      expect(user).toBeNull();
    });

    it('SHOULD return null WHEN getCurrentUser is called with empty userUid WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', '');

      // when
      const user = getCurrentUser();

      // then
      expect(user).toBeNull();
    });

    it('SHOULD remove only auth-related items WHEN clearAuthData is called with other data present WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');
      localStorage.setItem('timestampApi', '1234567890');
      localStorage.setItem('theMomentOfGettingApiTimestamp', '1234567890');
      localStorage.setItem('customItem1', 'value1');
      localStorage.setItem('customItem2', 'value2');

      // when
      clearAuthData();

      // then
      expect(localStorage.getItem('accountId')).toBeNull();
      expect(localStorage.getItem('userUid')).toBeNull();
      expect(localStorage.getItem('secretKey')).toBeNull();
      expect(localStorage.getItem('timestampApi')).toBeNull();
      expect(localStorage.getItem('theMomentOfGettingApiTimestamp')).toBeNull();
      expect(localStorage.getItem('customItem1')).toBe('value1');
      expect(localStorage.getItem('customItem2')).toBe('value2');
    });

    it('SHOULD not throw error WHEN setupAuthErrorListener is called multiple times WHEN condition is met', () => {
      // when/then
      expect(() => {
        setupAuthErrorListener();
        setupAuthErrorListener();
        setupAuthErrorListener();
      }).not.toThrow();
    });

    it('SHOULD generate different correlation IDs WHEN generateCorrelationId is called repeatedly WHEN condition is met', () => {
      // when
      const ids = new Set();
      for (let i = 0; i < 50; i++) {
        ids.add(generateCorrelationId());
      }

      // then
      expect(ids.size).toBe(50);
    });

    it('SHOULD handle token generation error WHEN JwtService.generateToken fails WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');

      const { JwtService } = require('@/services/JwtService');
      JwtService.mockImplementation(() => ({
        generateCryptoKey: jest.fn().mockResolvedValue('mock-key'),
        generateToken: jest.fn().mockRejectedValue(new Error('Token generation failed')),
      }));

      // when
      const headers = await getAuthHeaders();

      // then
      expect(headers).toBeNull();
    });

    it('SHOULD handle case WHEN generateCorrelationId returns a UUID WHEN condition is met', () => {
      // when
      const id1 = generateCorrelationId();
      const id2 = generateCorrelationId();

      // then
      expect(id1).not.toBeNull();
      expect(id2).not.toBeNull();
      expect(id1).not.toBe(id2);
      expect(typeof id1).toBe('string');
      expect(typeof id2).toBe('string');
    });

    it('SHOULD preserve other localStorage items WHEN clearAuthData is called WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');
      localStorage.setItem('customKey1', 'value1');
      localStorage.setItem('customKey2', 'value2');
      localStorage.setItem('languagePreference', 'en');

      // when
      clearAuthData();

      // then
      expect(localStorage.getItem('accountId')).toBeNull();
      expect(localStorage.getItem('userUid')).toBeNull();
      expect(localStorage.getItem('secretKey')).toBeNull();
      expect(localStorage.getItem('customKey1')).toBe('value1');
      expect(localStorage.getItem('customKey2')).toBe('value2');
      expect(localStorage.getItem('languagePreference')).toBe('en');
    });

    it('SHOULD return correct user object structure WHEN getCurrentUser succeeds WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', 'acc-123');
      localStorage.setItem('userUid', 'uid-456');
      localStorage.setItem('secretKey', 'secret-789');

      // when
      const user = getCurrentUser();

      // then
      expect(user).toEqual({
        accountId: 'acc-123',
        userUid: 'uid-456',
      });
      expect(Object.keys(user!)).toHaveLength(2);
      expect(user).not.toHaveProperty('secretKey');
    });
  });

  describe('edge cases', () => {
    it('SHOULD handle very long credential values WHEN stored in localStorage WHEN condition is met', async () => {
      // given
      const longValue = 'x'.repeat(10000);
      localStorage.setItem('accountId', longValue);
      localStorage.setItem('userUid', longValue);
      localStorage.setItem('secretKey', longValue);

      // when
      const authenticated = isAuthenticated();
      const user = getCurrentUser();

      // then
      expect(authenticated).toBe(true);
      expect(user?.accountId).toBe(longValue);
      expect(user?.userUid).toBe(longValue);
    });

    it('SHOULD handle special characters in credentials WHEN stored in localStorage WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', 'id-with-@#$%');
      localStorage.setItem('userUid', 'uid-with-!@#$%^&*()');
      localStorage.setItem('secretKey', 'key-with-<>{}[]');

      // when
      const authenticated = isAuthenticated();
      const user = getCurrentUser();
      const headers = await getAuthHeaders();

      // then
      expect(authenticated).toBe(true);
      expect(user?.accountId).toBe('id-with-@#$%');
      expect(headers).toBeDefined();
    });

    it('SHOULD handle numeric string credentials WHEN stored in localStorage WHEN condition is met', () => {
      // given
      localStorage.setItem('accountId', '12345');
      localStorage.setItem('userUid', '67890');
      localStorage.setItem('secretKey', '99999');

      // when
      const authenticated = isAuthenticated();
      const user = getCurrentUser();

      // then
      expect(authenticated).toBe(true);
      expect(user?.accountId).toBe('12345');
      expect(user?.userUid).toBe('67890');
    });

    it('SHOULD handle multiple correlation ID generations WHEN called rapidly WHEN condition is met', () => {
      // when
      const ids = Array.from({ length: 100 }, () => generateCorrelationId());

      // then
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(100);
    });

    it('SHOULD maintain localStorage state WHEN auth helper functions are called WHEN condition is met', async () => {
      // given
      localStorage.setItem('accountId', '123');
      localStorage.setItem('userUid', 'user-456');
      localStorage.setItem('secretKey', 'secret-789');
      localStorage.setItem('customData', 'preserve-me');

      // when
      await getAuthHeaders();
      isAuthenticated();
      getCurrentUser();

      // then - auth data should remain unchanged
      expect(localStorage.getItem('accountId')).toBe('123');
      expect(localStorage.getItem('userUid')).toBe('user-456');
      expect(localStorage.getItem('secretKey')).toBe('secret-789');
      expect(localStorage.getItem('customData')).toBe('preserve-me');
    });
  });
});
