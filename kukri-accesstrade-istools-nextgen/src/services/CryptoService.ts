import { SUPER_SIGN_IN_CONFIG } from '@/constants/auth';
import CryptoJS from 'crypto-js';

export class CryptoService {
  /**
   * Decrypt AES256 encrypted token (matching Angular super-sign-in implementation)
   * Uses CryptoJS with ZeroPadding to match the original Angular implementation
   * @param encryptedToken Encrypted token to decrypt
   * @returns Promise<string>
   */
  async decryptAES256(encryptedToken: string): Promise<string> {
    try {
      const keyString = SUPER_SIGN_IN_CONFIG.aes256Key;
      const ivString = SUPER_SIGN_IN_CONFIG.aes256IV;

      if (!keyString || !ivString) {
        throw new Error('AES256 key or IV not configured');
      }

      if (keyString.length !== 32) {
        throw new Error(`Invalid AES256 key length: ${keyString.length} bytes, expected 32 bytes`);
      }

      if (ivString.length !== 16) {
        throw new Error(`Invalid IV length: ${ivString.length} bytes, expected 16 bytes`);
      }


      const keyUtf8 = CryptoJS.enc.Utf8.parse(keyString);
      const ivUtf8 = CryptoJS.enc.Utf8.parse(ivString);

      const decrypted = CryptoJS.AES.decrypt(encryptedToken, keyUtf8, {
        iv: ivUtf8,
        padding: CryptoJS.pad.ZeroPadding
      });

      const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);

      if (!decryptedString) {
        throw new Error('Decryption resulted in empty string - invalid token or key/IV mismatch');
      }

      return decryptedString;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Failed to decrypt super sign-in token: ${error.message}`);
      }
      throw new Error('Failed to decrypt super sign-in token');
    }
  }
}

export const cryptoService = new CryptoService();
