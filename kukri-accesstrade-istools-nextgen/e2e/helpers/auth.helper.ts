import CryptoJS from 'crypto-js';

/**
 * Authentication Helper Utilities for E2E Tests
 */

/**
 * Generate an encrypted super sign-in token
 * Matches the encryption used in the super sign-in feature
 */
export function generateSuperSignInToken(
  email: string,
  authorizationHash: string,
  key: string = process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY || '',
  iv: string = process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV || ''
): string {
  if (!key || !iv) {
    throw new Error('Super sign-in AES256 key or IV not configured in environment');
  }

  if (key.length !== 32) {
    throw new Error(`Invalid AES256 key length: ${key.length} bytes, expected 32 bytes`);
  }

  if (iv.length !== 16) {
    throw new Error(`Invalid IV length: ${iv.length} bytes, expected 16 bytes`);
  }

  // Format: email:authorizationHash
  const plaintext = `${email}:${authorizationHash}`;

  // Encrypt using AES256 with ZeroPadding (matching CryptoService)
  const keyUtf8 = CryptoJS.enc.Utf8.parse(key);
  const ivUtf8 = CryptoJS.enc.Utf8.parse(iv);

  const encrypted = CryptoJS.AES.encrypt(plaintext, keyUtf8, {
    iv: ivUtf8,
    padding: CryptoJS.pad.ZeroPadding,
  });

  return encrypted.toString();
}

/**
 * Decrypt a super sign-in token (for verification in tests)
 */
export function decryptSuperSignInToken(
  encryptedToken: string,
  key: string = process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY || '',
  iv: string = process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV || ''
): string {
  if (!key || !iv) {
    throw new Error('Super sign-in AES256 key or IV not configured in environment');
  }

  const keyUtf8 = CryptoJS.enc.Utf8.parse(key);
  const ivUtf8 = CryptoJS.enc.Utf8.parse(iv);

  const decrypted = CryptoJS.AES.decrypt(encryptedToken, keyUtf8, {
    iv: ivUtf8,
    padding: CryptoJS.pad.ZeroPadding,
  });

  return decrypted.toString(CryptoJS.enc.Utf8);
}

/**
 * Generate MD5 hash of a string (for password hashing)
 */
export async function hashMd5(input: string): Promise<string> {
  const { Md5 } = await import('ts-md5');
  return Md5.hashStr(input).toString();
}

/**
 * Generate SHA256 hash of a string (for authorization)
 */
export async function hashSha256(input: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Generate authorization hash for authentication
 * Matches the logic in AuthService.signIn()
 */
export async function generateAuthorizationHash(
  userId: string,
  password: string
): Promise<string> {
  const hashedPassword = await hashMd5(password);
  const authorization = await hashSha256(`${userId}:${hashedPassword}`);
  return authorization;
}

/**
 * Create a valid super sign-in token for testing
 */
export async function createValidSuperSignInToken(
  email: string,
  password: string
): Promise<string> {
  // Generate authorization hash
  const authorizationHash = await generateAuthorizationHash(email, password);

  // Encrypt to create token
  const token = generateSuperSignInToken(email, authorizationHash);

  return token;
}

/**
 * Create an invalid super sign-in token (for error testing)
 */
export function createInvalidSuperSignInToken(): string {
  return 'invalid-token-that-cannot-be-decrypted';
}

/**
 * Create a malformed super sign-in token (missing colon separator)
 */
export function createMalformedSuperSignInToken(
  key: string = process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY || '',
  iv: string = process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV || ''
): string {
  // Encrypt a string without the required "email:hash" format
  const plaintext = 'malformed-token-without-separator';

  const keyUtf8 = CryptoJS.enc.Utf8.parse(key);
  const ivUtf8 = CryptoJS.enc.Utf8.parse(iv);

  const encrypted = CryptoJS.AES.encrypt(plaintext, keyUtf8, {
    iv: ivUtf8,
    padding: CryptoJS.pad.ZeroPadding,
  });

  return encrypted.toString();
}

/**
 * Verify authentication state from cookies
 */
export interface AuthState {
  accountId?: string;
  userUid?: string;
  secretKey?: string;
}

export function isAuthenticated(authState: AuthState): boolean {
  return !!(authState.accountId && authState.userUid && authState.secretKey);
}

/**
 * Verify authentication state matches expected values
 */
export function verifyAuthState(
  actual: AuthState,
  expected: Partial<AuthState>
): boolean {
  if (expected.accountId && actual.accountId !== expected.accountId) {
    return false;
  }
  if (expected.userUid && actual.userUid !== expected.userUid) {
    return false;
  }
  if (expected.secretKey && actual.secretKey !== expected.secretKey) {
    return false;
  }
  return true;
}

/**
 * Test user credentials interface
 */
export interface TestCredentials {
  userId: string;
  password: string;
  expectedAccountId?: string;
}

/**
 * Get test credentials from environment
 */
export function getTestCredentials(): TestCredentials {
  const userId = process.env.TEST_USER_ID;
  const password = process.env.TEST_USER_PASSWORD;

  if (!userId || !password) {
    throw new Error(
      'TEST_USER_ID and TEST_USER_PASSWORD must be set in environment variables'
    );
  }

  return {
    userId,
    password,
  };
}

/**
 * Check if test credentials are available
 */
export function hasTestCredentials(): boolean {
  return !!(process.env.TEST_USER_ID && process.env.TEST_USER_PASSWORD);
}

/**
 * Check if super sign-in is configured
 */
export function hasSuperSignInConfig(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY &&
    process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV
  );
}
