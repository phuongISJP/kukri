/**
 * StringService Tests
 * Tests string manipulation utilities: hashing, encoding, UUID generation
 */

import {StringService} from '../StringService';

describe('StringService', () => {
  let stringService: StringService;

  beforeEach(() => {
    stringService = new StringService();
  });

  describe('hashMd5', () => {
    it('SHOULD hash string using MD5 WHEN valid input is provided WHEN condition is met', async () => {
      // given
      const input = 'testPassword123';

      // when
      const hash = await stringService.hashMd5(input);

      // then
      expect(hash).toBeDefined();
      expect(typeof hash).toBe('string');
      expect(hash.length).toBe(32);
    });

    it('SHOULD produce consistent hashes WHEN same input is provided multiple times WHEN condition is met', async () => {
      // given
      const input = 'consistent-input';

      // when
      const hash1 = await stringService.hashMd5(input);
      const hash2 = await stringService.hashMd5(input);

      // then
      expect(hash1).toBe(hash2);
    });

    it('SHOULD produce different hashes WHEN different inputs are provided WHEN condition is met', async () => {
      // given/when
      const hash1 = await stringService.hashMd5('input1');
      const hash2 = await stringService.hashMd5('input2');

      // then
      expect(hash1).not.toBe(hash2);
    });

    it('SHOULD handle empty string WHEN provided WHEN condition is met', async () => {
      // given/when
      const hash = await stringService.hashMd5('');

      // then
      expect(hash).toBeDefined();
      expect(hash.length).toBe(32);
    });

    it('SHOULD handle special characters WHEN provided WHEN condition is met', async () => {
      // given
      const input = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

      // when
      const hash = await stringService.hashMd5(input);

      // then
      expect(hash).toBeDefined();
      expect(hash.length).toBe(32);
    });

    it('SHOULD handle unicode characters WHEN provided WHEN condition is met', async () => {
      // given
      const input = '你好世界🌍';

      // when
      const hash = await stringService.hashMd5(input);

      // then
      expect(hash).toBeDefined();
      expect(hash.length).toBe(32);
    });
  });

  describe('hashSha256', () => {
    beforeEach(() => {
      const mockDigest = jest.fn((algorithm, data) => {

        const arr = new Uint8Array(data);
        const mockHash = new Uint8Array(32);


        let seed = 0;
        for (let i = 0; i < arr.length; i++) {
          seed += arr[i] * (i + 1);
        }

        for (let i = 0; i < 32; i++) {
          mockHash[i] = (seed + i * 7) % 256;
        }

        return Promise.resolve(mockHash.buffer);
      });

      global.crypto.subtle.digest = mockDigest;
    });

    it('SHOULD hash string using SHA256 WHEN valid input is provided WHEN condition is met', async () => {
      // given
      const input = 'testPassword123';

      // when
      const hash = await stringService.hashSha256(input);

      // then
      expect(hash).toBeDefined();
      expect(typeof hash).toBe('string');
      expect(hash.length).toBe(64);
    });

    it('SHOULD produce consistent hashes WHEN same input is provided multiple times WHEN condition is met', async () => {
      // given
      const input = 'consistent-input';

      // when
      const hash1 = await stringService.hashSha256(input);
      const hash2 = await stringService.hashSha256(input);

      // then
      expect(hash1).toBe(hash2);
    });

    it('SHOULD produce different hashes WHEN different inputs are provided WHEN condition is met', async () => {
      // given/when
      const hash1 = await stringService.hashSha256('input1');
      const hash2 = await stringService.hashSha256('input2');

      // then
      expect(hash1).not.toBe(hash2);
    });

    it('SHOULD handle empty string WHEN provided WHEN condition is met', async () => {
      // given/when
      const hash = await stringService.hashSha256('');

      // then
      expect(hash).toBeDefined();
      expect(hash.length).toBe(64);
    });

    it('SHOULD use Web Crypto API WHEN hashing WHEN condition is met', async () => {
      // given
      const digestSpy = jest.spyOn(crypto.subtle, 'digest');

      // when
      await stringService.hashSha256('test');

      // then
      expect(digestSpy).toHaveBeenCalledWith('SHA-256', expect.any(Uint8Array));
    });
  });

  describe('encodeBase64', () => {
    it('SHOULD encode string to Base64 WHEN valid input is provided WHEN condition is met', () => {
      // given
      const input = 'Hello World';

      // when
      const encoded = stringService.encodeBase64(input);

      // then
      expect(encoded).toBe(btoa(String.fromCharCode(...new TextEncoder().encode(input))));
    });

    it('SHOULD handle UTF-8 characters correctly WHEN provided WHEN condition is met', () => {
      // given
      const input = '你好世界';

      // when
      const encoded = stringService.encodeBase64(input);

      // then
      expect(encoded).toBeDefined();
      expect(typeof encoded).toBe('string');
    });

    it('SHOULD handle empty string WHEN provided WHEN condition is met', () => {
      // given/when
      const encoded = stringService.encodeBase64('');

      // then
      expect(encoded).toBe('');
    });

    it('SHOULD handle special characters WHEN provided WHEN condition is met', () => {
      // given
      const input = '!@#$%^&*()';

      // when
      const encoded = stringService.encodeBase64(input);

      // then
      expect(encoded).toBeDefined();
      expect(encoded.length).toBeGreaterThan(0);
    });
  });

  describe('decodeBase64', () => {
    it('SHOULD decode Base64 string WHEN valid Base64 is provided WHEN condition is met', () => {
      // given
      const original = 'Hello World';
      const encoded = stringService.encodeBase64(original);

      // when
      const decoded = stringService.decodeBase64(encoded);

      // then
      expect(decoded).toBe(original);
    });

    it('SHOULD handle UTF-8 characters correctly WHEN decoding WHEN condition is met', () => {
      // given
      const original = '你好世界';
      const encoded = stringService.encodeBase64(original);

      // when
      const decoded = stringService.decodeBase64(encoded);

      // then
      expect(decoded).toBe(original);
    });

    it('SHOULD handle emoji characters WHEN decoding WHEN condition is met', () => {
      // given
      const original = '🌍🌎🌏';
      const encoded = stringService.encodeBase64(original);

      // when
      const decoded = stringService.decodeBase64(encoded);

      // then
      expect(decoded).toBe(original);
    });

    it('SHOULD decode empty string WHEN provided WHEN condition is met', () => {
      // given/when
      const decoded = stringService.decodeBase64('');

      // then
      expect(decoded).toBe('');
    });
  });

  describe('encode/decode Base64 round-trip', () => {
    it('SHOULD correctly encode and decode various strings WHEN performing round-trip WHEN condition is met', () => {
      // given
      const testCases = [
        'Simple text',
        'Text with numbers 123456',
        'Special chars: !@#$%^&*()',
        'Unicode: 你好世界',
        'Mixed: Hello 世界 123!',
        'Long text: ' + 'a'.repeat(1000),
      ];

      // when/then
      testCases.forEach(input => {
        const encoded = stringService.encodeBase64(input);
        const decoded = stringService.decodeBase64(encoded);
        expect(decoded).toBe(input);
      });
    });
  });

  describe('stringToUint8Array', () => {
    it('SHOULD convert string to Uint8Array WHEN valid input is provided WHEN condition is met', () => {
      // given
      const input = 'Hello';

      // when
      const result = stringService.stringToUint8Array(input);

      // then
      expect(result).toBeInstanceOf(Uint8Array);
      expect(result.length).toBeGreaterThan(0);
    });

    it('SHOULD handle empty string WHEN provided WHEN condition is met', () => {
      // given/when
      const result = stringService.stringToUint8Array('');

      // then
      expect(result).toBeInstanceOf(Uint8Array);
      expect(result.length).toBe(0);
    });

    it('SHOULD handle UTF-8 characters WHEN provided WHEN condition is met', () => {
      // given
      const input = '你好';

      // when
      const result = stringService.stringToUint8Array(input);

      // then
      expect(result).toBeInstanceOf(Uint8Array);
      expect(result.length).toBeGreaterThan(input.length);
    });
  });

  describe('uint8ArrayToString', () => {
    it('SHOULD convert Uint8Array to string WHEN valid array is provided WHEN condition is met', () => {
      // given
      const original = 'Hello World';
      const uint8Array = stringService.stringToUint8Array(original);

      // when
      const result = stringService.uint8ArrayToString(uint8Array);

      // then
      expect(result).toBe(original);
    });

    it('SHOULD handle empty array WHEN provided WHEN condition is met', () => {
      // given/when
      const result = stringService.uint8ArrayToString(new Uint8Array());

      // then
      expect(result).toBe('');
    });

    it('SHOULD handle UTF-8 characters WHEN converting WHEN condition is met', () => {
      // given
      const original = '你好世界🌍';
      const uint8Array = stringService.stringToUint8Array(original);

      // when
      const result = stringService.uint8ArrayToString(uint8Array);

      // then
      expect(result).toBe(original);
    });
  });

  describe('generateUuid', () => {
    it('SHOULD generate valid UUID v4 format WHEN called WHEN condition is met', () => {
      // given/when
      const uuid = stringService.generateUuid();

      // then
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      expect(uuid).toMatch(uuidRegex);
    });

    it('SHOULD generate unique UUIDs WHEN called multiple times WHEN condition is met', () => {
      // given/when
      const uuid1 = stringService.generateUuid();
      const uuid2 = stringService.generateUuid();
      const uuid3 = stringService.generateUuid();

      // then
      expect(uuid1).not.toBe(uuid2);
      expect(uuid2).not.toBe(uuid3);
      expect(uuid1).not.toBe(uuid3);
    });

    it('SHOULD generate UUIDs with correct length WHEN called WHEN condition is met', () => {
      // given/when
      const uuid = stringService.generateUuid();

      // then
      expect(uuid.length).toBe(36);
    });

    it('SHOULD generate multiple unique UUIDs WHEN called many times WHEN condition is met', () => {
      // given
      const uuids = new Set<string>();
      const count = 100;

      // when
      for (let i = 0; i < count; i++) {
        uuids.add(stringService.generateUuid());
      }

      // then
      expect(uuids.size).toBe(count);
    });

    it('SHOULD have version 4 indicator WHEN UUID is generated WHEN condition is met', () => {
      // given/when
      const uuid = stringService.generateUuid();

      // then
      expect(uuid[14]).toBe('4');
    });

    it('SHOULD have correct variant bits WHEN UUID is generated WHEN condition is met', () => {
      // given/when
      const uuid = stringService.generateUuid();

      // then
      const variantChar = uuid[19].toLowerCase();
      expect(['8', '9', 'a', 'b']).toContain(variantChar);
    });
  });

  describe('singleton instance', () => {
    it('SHOULD export a singleton instance WHEN module is imported WHEN condition is met', async () => {
      // given/when
      const { stringService: instance1 } = await import('../StringService');
      const { stringService: instance2 } = await import('../StringService');

      // then
      expect(instance1).toBe(instance2);
    });
  });
});
