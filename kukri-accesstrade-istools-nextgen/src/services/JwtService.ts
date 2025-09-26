import { LOCAL_STORAGE_KEYS, CRYPTO_CONFIG, API_REQUEST_HEADERS } from '@/constants/auth';
import { ApiRequestHeaders } from '@/types/auth';
import { currentEnv } from '@/lib/environment';
import { StringService } from './StringService';

export class JwtService {
  private stringService: StringService;
  private userUid: string | null = null;
  private secretKey: string | null = null;
  readonly timestampCacheExpirationInSeconds: number = 3;

  constructor() {
    this.stringService = new StringService();
    this.loadAuthInfo();
  }

  /**
   * Load authentication info from localStorage
   */
  loadAuthInfo(): void {
    try {
      this.userUid = localStorage.getItem(LOCAL_STORAGE_KEYS.userUid);
      this.secretKey = localStorage.getItem(LOCAL_STORAGE_KEYS.secretKey);
    } catch (error) {
      this.userUid = null;
      this.secretKey = null;
    }
  }

  /**
   * Generate request headers with JWT authentication
   * @param correlationId Correlation ID for request tracking
   * @returns Promise<ApiRequestHeaders>
   */
  async generateRequestHeaders(correlationId: string): Promise<ApiRequestHeaders> {
    if (!this.userUid || !this.secretKey) {
      this.loadAuthInfo();
      if (!this.userUid || !this.secretKey) {
        throw new Error('Authentication data not available');
      }
    }

    try {
      const cryptoKey = await this.generateCryptoKey(this.secretKey);
      const token = await this.generateToken(this.userUid, cryptoKey);

      return {
        'Authorization': `Bearer ${token}`,
        'Content-Type': API_REQUEST_HEADERS.contentType,
        'X-Accesstrade-User-Type': API_REQUEST_HEADERS.userType,
        'X-Correlation-Id': correlationId,
      };
    } catch (error) {
      throw new Error('Failed to generate authentication headers');
    }
  }

  /**
   * Generate JWT token (matching Angular implementation)
   * @param userUid User UID
   * @param cryptoKey Crypto key generated from secret
   * @returns Promise<string>
   */
  async generateToken(userUid: string, cryptoKey: CryptoKey): Promise<string> {
    if (this.isCachedTimestampValid()) {
      const cachedTimestamp = localStorage.getItem(LOCAL_STORAGE_KEYS.timestampApi);
      return this.encodeSignatureString(userUid, cryptoKey, cachedTimestamp);
    } else {
      try {
        const response = await this.getTimestampFromApi();
        const apiTimestamp = String(response);
        this.saveMomentOfGettingApiTimestamp();
        this.saveApiTimestamp(apiTimestamp);
        return this.encodeSignatureString(userUid, cryptoKey, apiTimestamp);
      } catch (error) {
        console.error('Error getting timestamp from API:', error);
        const fallbackTimestamp = Math.floor(Date.now() / 1000).toString();
        return this.encodeSignatureString(userUid, cryptoKey, fallbackTimestamp);
      }
    }
  }

  /**
   * Generate crypto key from secret key (matching Angular implementation)
   * @param secretKey Secret key from authentication
   * @returns Promise<CryptoKey>
   */
  async generateCryptoKey(secretKey: string): Promise<CryptoKey> {
    const keyData = this.stringService.stringToUint8Array(secretKey);
    return Promise.resolve(
      crypto.subtle.importKey(
        'raw',
        keyData.buffer as ArrayBuffer,
        {
          name: CRYPTO_CONFIG.algorithmName,
          hash: {
            name: CRYPTO_CONFIG.hashName
          }
        },
        false,
        ['sign']
      ).then((key: CryptoKey) => { return key; })
    );
  }

  /**
   * Check if cached timestamp is still valid
   * @returns boolean
   */
  private isCachedTimestampValid(): boolean {
    try {
      const localTimestamp = localStorage.getItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);
      if (!localTimestamp) return false;

      const currentTime = Math.floor(Date.now() / 1000);
      const cachedTime = parseInt(localTimestamp, 10);
      const delta = Math.abs(currentTime - cachedTime);

      return delta <= CRYPTO_CONFIG.timestampCacheExpirationInSeconds;
    } catch (error) {
      console.error('Error checking timestamp validity:', error);
      return false;
    }
  }

  /**
   * Get timestamp from API (matching Angular implementation)
   * @returns Promise<string>
   */
  private async getTimestampFromApi(): Promise<string> {
    const response = await fetch(`${currentEnv.apiUrl}/timestamp`);
    if (!response.ok) {
      throw new Error(`Failed to get timestamp: ${response.statusText}`);
    }
    return await response.text();
  }

  /**
   * Encode JWT signature string (matching Angular implementation)
   * @param userUid User UID
   * @param cryptoKey Crypto key
   * @param timestamp API timestamp
   * @returns Promise<string>
   */
  private encodeSignatureString(
    userUid: string,
    cryptoKey: CryptoKey,
    timestamp: string | null
  ): Promise<string> {
    if (!timestamp) {
      throw new Error('Timestamp is required for JWT generation');
    }
    
    const jwtPayload: string = `{"sub":"${userUid}","iat":${timestamp}}`;
    const jwtHeaderPayloadBase64: string = CRYPTO_CONFIG.headerBase64 + '.' + this.stringService.encodeBase64(jwtPayload);
    
    const headerPayloadData = this.stringService.stringToUint8Array(jwtHeaderPayloadBase64);
    return Promise.resolve(
      crypto.subtle.sign(
        {
          name: CRYPTO_CONFIG.algorithmName,
          hash: {
            name: CRYPTO_CONFIG.hashName
          }
        },
        cryptoKey,
        headerPayloadData.buffer as ArrayBuffer
      ).then((signatureArrayBuffer: ArrayBuffer) => {
        const signatureUnit8Array: Uint8Array = new Uint8Array(signatureArrayBuffer);
        const signatureBase64 = this.arrayBufferToBase64(signatureUnit8Array);
        return jwtHeaderPayloadBase64 + '.' + signatureBase64;
      })
    );
  }

  /**
   * Convert Uint8Array to Base64 string (for binary data like JWT signatures)
   * This matches Angular's binary-to-base64 conversion exactly
   * @param buffer Uint8Array binary data
   * @returns Base64 encoded string
   */
  private arrayBufferToBase64(buffer: Uint8Array): string {
    let binary = '';
    const len = buffer.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(buffer[i]);
    }
    return btoa(binary);
  }

  /**
   * Save API timestamp to localStorage
   * @param timestamp API timestamp
   */
  private saveApiTimestamp(timestamp: string): void {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.timestampApi, timestamp);
    } catch (error) {
      console.error('Error saving API timestamp:', error);
    }
  }

  /**
   * Save moment of getting API timestamp
   */
  private saveMomentOfGettingApiTimestamp(): void {
    try {
      const currentTime = Math.floor(Date.now() / 1000).toString();
      localStorage.setItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp, currentTime);
    } catch (error) {
      console.error('Error saving timestamp moment:', error);
    }
  }
}

export const jwtService = new JwtService();
