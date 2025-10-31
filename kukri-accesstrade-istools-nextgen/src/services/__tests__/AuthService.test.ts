/**
 * AuthService Tests
 * Tests authentication flows: sign in, authenticate, super sign in, sign out
 */

import {AuthService} from '../AuthService';
import {StringService} from '../StringService';
import {CryptoService} from '../CryptoService';
import {AUTH_ERRORS, LOCAL_STORAGE_KEYS} from '@/constants/auth';
import {mockAuthCredentials, mockAuthResponse} from '@/__tests__/mocks/mock-data';

jest.mock('../StringService');
jest.mock('../CryptoService');

describe('AuthService', () => {
  let authService: AuthService;
  let mockStringService: jest.Mocked<StringService>;
  let mockCryptoService: jest.Mocked<CryptoService>;

  beforeEach(() => {

    jest.clearAllMocks();
    localStorage.clear();


    authService = new AuthService();


    mockStringService = (authService as any).stringService;
    mockCryptoService = (authService as any).cryptoService;


    mockStringService.hashMd5.mockResolvedValue('hashed-password');
    mockStringService.hashSha256.mockResolvedValue('hashed-auth-string');
  });

  describe('signIn', () => {
    it('SHOULD sign in successfully WHEN valid credentials are provided WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockAuthResponse),
        } as Response)
      );

      // when
      const result = await authService.signIn(mockAuthCredentials);

      // then
      expect(mockStringService.hashMd5).toHaveBeenCalledWith('testPassword123');
      expect(mockStringService.hashSha256).toHaveBeenCalledWith(
        'test@accesstrade.com:hashed-password'
      );
      expect(result).toEqual(mockAuthResponse);
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.accountId)).toBe(mockAuthResponse.accountId);
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.userUid)).toBe(mockAuthResponse.userUid);
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.secretKey)).toBe(mockAuthResponse.secretKey);
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.email)).toBe(mockAuthResponse.email);
    });

    it('SHOULD handle authentication failure WHEN invalid credentials are provided WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: false,
          status: 401,
        } as Response)
      );

      // when/then
      try {
        await authService.signIn(mockAuthCredentials);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toContain('Authentication failed');
      }

      // then
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.accountId)).toBeNull();
    });

    it('SHOULD handle network errors WHEN network request fails WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));

      // when/then
      try {
        await authService.signIn(mockAuthCredentials);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toBeDefined();
      }
    });
  });

  describe('authenticate', () => {
    it('SHOULD authenticate successfully WHEN valid id and authorization are provided WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            accountId: 'test-account',
            userUid: 'test-uid',
            secretKey: 'test-secret',
          }),
        } as Response)
      );

      // when
      const result = await authService.authenticate('test@example.com', 'auth-hash');

      // then
      expect(result.accountId).toBe('test-account');
      expect(result.email).toBe('test@example.com');
    });

    it('SHOULD not save auth info WHEN saveInfo is false WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockAuthResponse),
        } as Response)
      );

      // when
      await authService.authenticate('test@example.com', 'auth-hash', false);

      // then
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.accountId)).toBeNull();
    });

    it('SHOULD throw error WHEN authentication fails WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: false,
          status: 401,
        } as Response)
      );

      // when/then
      try {
        await authService.authenticate('test@example.com', 'invalid-auth');
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toContain('Authentication failed');
      }
    });

    it('SHOULD set email from id WHEN response does not include email WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            accountId: 'test-account',
            userUid: 'test-uid',
            secretKey: 'test-secret',
            }),
        } as Response)
      );

      // when
      const result = await authService.authenticate('user@domain.com', 'auth-hash');

      // then
      expect(result.email).toBe('user@domain.com');
    });
  });

  describe('superSignIn', () => {
    it('SHOULD successfully decrypt and authenticate WHEN valid token is provided WHEN condition is met', async () => {
      // given
      const encryptedToken = 'encrypted-token-123';
      const decryptedToken = 'test@example.com:auth-hash-value';

      mockCryptoService.decryptAES256.mockResolvedValue(decryptedToken);

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            accountId: 'test-account',
            userUid: 'test-uid',
            secretKey: 'test-secret',
          }),
        } as Response)
      );

      // when
      const result = await authService.superSignIn(encryptedToken);

      // then
      expect(mockCryptoService.decryptAES256).toHaveBeenCalledWith(encryptedToken);
      expect(result.email).toBe('test@example.com');
      expect(result.accountId).toBe('test-account');
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.email)).toBe('test@example.com');
    });

    it('SHOULD handle URL-encoded tokens WHEN token contains encoded characters WHEN condition is met', async () => {
      // given
      const urlEncodedToken = 'encrypted%20token%20with%20spaces';
      const decryptedToken = 'user@test.com:auth-value-here';

      mockCryptoService.decryptAES256.mockResolvedValue(decryptedToken);

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockAuthResponse),
        } as Response)
      );

      // when
      await authService.superSignIn(urlEncodedToken);

      // then
      expect(mockCryptoService.decryptAES256).toHaveBeenCalledWith(
        decodeURIComponent(urlEncodedToken)
      );
    });

    it('SHOULD fail WHEN decrypted token format is invalid (missing email) WHEN condition is met', async () => {
      // given
      const encryptedToken = 'encrypted-token';
      const invalidToken = ':auth-hash-only';

      mockCryptoService.decryptAES256.mockResolvedValue(invalidToken);

      // Suppress console.error for expected error
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

      // when/then
      try {
        await authService.superSignIn(encryptedToken);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toContain('Super sign-in');
      }

      consoleErrorSpy.mockRestore();
    });

    it('SHOULD fail WHEN decrypted token format is invalid (missing auth) WHEN condition is met', async () => {
      // given
      const encryptedToken = 'encrypted-token';
      const invalidToken = 'email@test.com:';

      mockCryptoService.decryptAES256.mockResolvedValue(invalidToken);

      // Suppress console.error for expected error
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

      // when/then
      try {
        await authService.superSignIn(encryptedToken);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toContain('Super sign-in');
      }

      consoleErrorSpy.mockRestore();
    });

    it('SHOULD clear existing auth data WHEN super sign-in is initiated WHEN condition is met', async () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, 'old-account');
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'old-uid');

      const encryptedToken = 'encrypted-token';
      mockCryptoService.decryptAES256.mockResolvedValue('new@email.com:auth-hash');

      global.fetch = jest.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({
            accountId: 'new-account',
            userUid: 'new-uid',
            secretKey: 'new-secret',
          }),
        } as Response)
      );

      // when
      await authService.superSignIn(encryptedToken);

      // then
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.accountId)).toBe('new-account');
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.userUid)).toBe('new-uid');
    });

    it('SHOULD handle decryption errors WHEN decryption fails WHEN condition is met', async () => {
      // given
      mockCryptoService.decryptAES256.mockRejectedValue(new Error('Decryption failed'));

      // Suppress console.error for expected error
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

      // when/then
      try {
        await authService.superSignIn('invalid-token');
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toBeDefined();
      }

      consoleErrorSpy.mockRestore();
    });
  });

  describe('signOut', () => {
    it('SHOULD clear all authentication data WHEN signOut is called WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, 'test-account');
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret');
      localStorage.setItem(LOCAL_STORAGE_KEYS.email, 'test@example.com');
      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, '123456789');
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, '987654321');

      // when
      authService.signOut();

      // then
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.accountId)).toBeNull();
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.userUid)).toBeNull();
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.secretKey)).toBeNull();
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.email)).toBeNull();
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.timestampApi)).toBeNull();
      expect(localStorage.getItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp)).toBeNull();
    });

    it('SHOULD not throw error WHEN localStorage is not available WHEN condition is met', () => {
      // given
      const originalRemoveItem = localStorage.removeItem;
      localStorage.removeItem = jest.fn(() => {
        throw new Error('localStorage not available');
      });

      // when/then
      expect(() => authService.signOut()).not.toThrow();


      localStorage.removeItem = originalRemoveItem;
    });
  });

  describe('isSignedIn', () => {
    it('SHOULD return true WHEN all required auth data exists WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, 'test-account');
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret');

      // when/then
      expect(authService.isSignedIn()).toBe(true);
    });

    it('SHOULD return false WHEN accountId is missing WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret');

      // when/then
      expect(authService.isSignedIn()).toBe(false);
    });

    it('SHOULD return false WHEN userUid is missing WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, 'test-account');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret');

      // when/then
      expect(authService.isSignedIn()).toBe(false);
    });

    it('SHOULD return false WHEN secretKey is missing WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, 'test-account');
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-uid');

      // when/then
      expect(authService.isSignedIn()).toBe(false);
    });

    it('SHOULD return false WHEN localStorage is not available WHEN condition is met', () => {
      // given
      const originalGetItem = localStorage.getItem;
      localStorage.getItem = jest.fn(() => {
        throw new Error('localStorage not available');
      });

      // when/then
      expect(authService.isSignedIn()).toBe(false);

      localStorage.getItem = originalGetItem;
    });
  });

  describe('getAuthData', () => {
    it('SHOULD return auth data WHEN user is signed in WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, 'test-account');
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret');
      localStorage.setItem(LOCAL_STORAGE_KEYS.email, 'test@example.com');

      // when
      const authData = authService.getAuthData();

      // then
      expect(authData).toEqual({
        accountId: 'test-account',
        userUid: 'test-uid',
        secretKey: 'test-secret',
        email: 'test@example.com',
      });
    });

    it('SHOULD return auth data without email WHEN email is not set WHEN condition is met', () => {
      // given
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, 'test-account');
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, 'test-uid');
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, 'test-secret');

      // when
      const authData = authService.getAuthData();

      // then
      expect(authData).toEqual({
        accountId: 'test-account',
        userUid: 'test-uid',
        secretKey: 'test-secret',
        email: undefined,
      });
    });

    it('SHOULD return null WHEN user is not signed in WHEN condition is met', () => {
      // given/when/then
      expect(authService.getAuthData()).toBeNull();
    });

    it('SHOULD return null WHEN localStorage is not available WHEN condition is met', () => {
      // given
      const originalGetItem = localStorage.getItem;
      localStorage.getItem = jest.fn(() => {
        throw new Error('localStorage not available');
      });

      // when/then
      expect(authService.getAuthData()).toBeNull();

      localStorage.getItem = originalGetItem;
    });
  });

  describe('error handling', () => {
    it('SHOULD wrap error messages in AuthError format WHEN error occurs WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() => Promise.reject(new Error('Network timeout')));

      // when/then
      try {
        await authService.signIn(mockAuthCredentials);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toBeDefined();
        expect(error.code).toBe('AUTH_ERROR');
      }
    });

    it('SHOULD handle string errors WHEN string error is thrown WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() => Promise.reject('String error message'));

      // when/then
      try {
        await authService.signIn(mockAuthCredentials);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toBeDefined();
        expect(error.code).toBe('AUTH_ERROR');
      }
    });

    it('SHOULD handle unknown error types WHEN unknown error occurs WHEN condition is met', async () => {
      // given
      global.fetch = jest.fn(() => Promise.reject({ custom: 'error object' }));

      // when/then
      try {
        await authService.signIn(mockAuthCredentials);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toBe(AUTH_ERRORS.AUTHENTICATION_FAILED);
        expect(error.code).toBe('AUTH_ERROR');
      }
    });
  });
});
