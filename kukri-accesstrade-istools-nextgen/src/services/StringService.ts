import { Md5 } from "ts-md5";

export class StringService {
  /**
   * Hash string using MD5 (matching Angular implementation)
   * @param input String to hash
   * @returns Promise<string>
   */
  async hashMd5(input: string): Promise<string> { 
    return Md5.hashStr(input).toString();
  }

  /**
   * Hash string using SHA256 (matching Angular implementation)
   * @param input String to hash
   * @returns Promise<string>
   */
  async hashSha256(input: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  /**
   * Encode string to Base64 (UTF-8 safe)
   * @param input String to encode
   * @returns string
   */
  encodeBase64(input: string): string {
    const encoder = new TextEncoder();
    const bytes = encoder.encode(input);
    
    let binaryString = '';
    for (let i = 0; i < bytes.length; i++) {
      binaryString += String.fromCharCode(bytes[i]);
    }
    
    return btoa(binaryString);
  }

  /**
   * Decode Base64 string (UTF-8 safe)
   * @param input Base64 string to decode
   * @returns string
   */
  decodeBase64(input: string): string {
    const binaryString = atob(input);
    
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    
    const decoder = new TextDecoder('utf-8');
    return decoder.decode(bytes);
  }

  /**
   * Convert string to Uint8Array
   * @param input String to convert
   * @returns Uint8Array
   */
  stringToUint8Array(input: string): Uint8Array {
    const encoder = new TextEncoder();
    return encoder.encode(input);
  }

  /**
   * Convert Uint8Array to string
   * @param input Uint8Array to convert
   * @returns string
   */
  uint8ArrayToString(input: Uint8Array): string {
    const decoder = new TextDecoder();
    return decoder.decode(input);
  }

  /**
   * Generate UUID v4 (for correlation IDs)
   * @returns string
   */
  generateUuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}

export const stringService = new StringService();
