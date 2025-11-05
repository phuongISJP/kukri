/**
 * CryptoService Tests
 * Tests AES256 decryption for super sign-in functionality
 */

import {CryptoService} from '../CryptoService';
import CryptoJS from 'crypto-js';

jest.mock('@/constants/auth', () => ({
  SUPER_SIGN_IN_CONFIG: {
    aes256Key: '12345678901234567890123456789012',
    aes256IV: '1234567890123456',
  },
}));

describe('CryptoService', () => {
  let cryptoService: CryptoService;

  beforeEach(() => {
    cryptoService = new CryptoService();
  });

  describe('decryptAES256', () => {
    it('SHOULD decrypt valid AES256 encrypted token WHEN correct key and IV are provided WHEN condition is met', async () => {
      // given
      const plaintext = 'test@example.com:auth-hash-value';
      const key = CryptoJS.enc.Utf8.parse('12345678901234567890123456789012');
      const iv = CryptoJS.enc.Utf8.parse('1234567890123456');

      const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
        iv: iv,
        padding: CryptoJS.pad.ZeroPadding
      }).toString();

      // when
      const decrypted = await cryptoService.decryptAES256(encrypted);

      // then
      expect(decrypted).toBe(plaintext);
    });

    it('SHOULD handle tokens with special characters WHEN decrypting WHEN condition is met', async () => {
      // given
      const plaintext = 'user+test@domain.com:hash-with-special!@#$%';
      const key = CryptoJS.enc.Utf8.parse('12345678901234567890123456789012');
      const iv = CryptoJS.enc.Utf8.parse('1234567890123456');

      const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
        iv: iv,
        padding: CryptoJS.pad.ZeroPadding
      }).toString();

      // when
      const decrypted = await cryptoService.decryptAES256(encrypted);

      // then
      expect(decrypted).toBe(plaintext);
    });

    it('SHOULD throw error WHEN invalid encrypted token is provided WHEN condition is met', async () => {
      // given
      const invalidToken = 'not-a-valid-encrypted-token';

      // when/then
      await expect(cryptoService.decryptAES256(invalidToken)).rejects.toThrow(
        'Failed to decrypt super sign-in token'
      );
    });

    it('SHOULD throw error WHEN decryption results in empty string WHEN condition is met', async () => {
      // given
      const key = CryptoJS.enc.Utf8.parse('12345678901234567890123456789012');
      const iv = CryptoJS.enc.Utf8.parse('1234567890123456');

      const encrypted = CryptoJS.AES.encrypt('', key, {
        iv: iv,
        padding: CryptoJS.pad.ZeroPadding
      }).toString();

      // when/then
      await expect(cryptoService.decryptAES256(encrypted)).rejects.toThrow(
        'Decryption resulted in empty string'
      );
    });

    it('SHOULD throw error with descriptive message WHEN decryption fails WHEN condition is met', async () => {
      // given
      const invalidToken = 'invalid-base64!@#$%^&*()';

      // when/then
      try {
        await cryptoService.decryptAES256(invalidToken);
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error.message).toContain('Failed to decrypt super sign-in token');
      }
    });

    it('SHOULD use ZeroPadding WHEN decrypting WHEN condition is met', async () => {
      // given
      const plaintext = 'test@example.com:hash';
      const key = CryptoJS.enc.Utf8.parse('12345678901234567890123456789012');
      const iv = CryptoJS.enc.Utf8.parse('1234567890123456');

      const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
        iv: iv,
        padding: CryptoJS.pad.ZeroPadding
      }).toString();

      // when
      const decrypted = await cryptoService.decryptAES256(encrypted);

      // then
      expect(decrypted).toBe(plaintext);
    });
  });

  describe('configuration validation', () => {
    it('SHOULD throw error WHEN AES key is not configured WHEN condition is met', async () => {
      // given
      jest.resetModules();
      jest.doMock('@/constants/auth', () => ({
        SUPER_SIGN_IN_CONFIG: {
          aes256Key: undefined,
          aes256IV: '1234567890123456',
        },
      }));

      const { CryptoService: TestCryptoService } = await import('../CryptoService');
      const testService = new TestCryptoService();

      // when/then
      await expect(testService.decryptAES256('test')).rejects.toThrow(
        'AES256 key or IV not configured'
      );

      jest.resetModules();
    });

    it('SHOULD throw error WHEN IV is not configured WHEN condition is met', async () => {
      // given
      jest.resetModules();
      jest.doMock('@/constants/auth', () => ({
        SUPER_SIGN_IN_CONFIG: {
          aes256Key: '12345678901234567890123456789012',
          aes256IV: undefined,
        },
      }));

      const { CryptoService: TestCryptoService } = await import('../CryptoService');
      const testService = new TestCryptoService();

      // when/then
      await expect(testService.decryptAES256('test')).rejects.toThrow(
        'AES256 key or IV not configured'
      );

      jest.resetModules();
    });

    it('SHOULD throw error WHEN AES key length is invalid WHEN condition is met', async () => {
      // given
      jest.resetModules();
      jest.doMock('@/constants/auth', () => ({
        SUPER_SIGN_IN_CONFIG: {
          aes256Key: '123456',
          aes256IV: '1234567890123456',
        },
      }));

      const { CryptoService: TestCryptoService } = await import('../CryptoService');
      const testService = new TestCryptoService();

      // when/then
      await expect(testService.decryptAES256('test')).rejects.toThrow(
        'Invalid AES256 key length'
      );

      jest.resetModules();
    });

    it('SHOULD throw error WHEN IV length is invalid WHEN condition is met', async () => {
      // given
      jest.resetModules();
      jest.doMock('@/constants/auth', () => ({
        SUPER_SIGN_IN_CONFIG: {
          aes256Key: '12345678901234567890123456789012',
          aes256IV: '12345',
        },
      }));

      const { CryptoService: TestCryptoService } = await import('../CryptoService');
      const testService = new TestCryptoService();

      // when/then
      await expect(testService.decryptAES256('test')).rejects.toThrow(
        'Invalid IV length'
      );

      jest.resetModules();
    });
  });

  describe('singleton instance', () => {
    it('SHOULD export a singleton instance WHEN module is imported WHEN condition is met', async () => {
      // given/when
      const { cryptoService: instance1 } = await import('../CryptoService');
      const { cryptoService: instance2 } = await import('../CryptoService');

      // then
      expect(instance1).toBe(instance2);
    });
  });
});
