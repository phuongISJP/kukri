export const LOCAL_STORAGE_KEYS = {
  accountId: 'accountId',
  userUid: 'userUid',
  secretKey: 'secretKey',
  email: 'email',
  locale: 'locale',
  isAppRunning: 'isAppRunning',
  timestampApi: 'timestampApi',
  theMomentOfGettingApiTimestamp: 'theMomentOfGettingApiTimestamp',
} as const;

export const API_REQUEST_HEADERS = {
  contentType: 'application/json',
  userType: 'staff',
} as const;

export const CRYPTO_CONFIG = {
  algorithmName: 'HMAC',
  hashName: 'SHA-256',
  headerBase64: 'eyJhbGciOiJIUzI1NiJ9', // {"alg":"HS256"}
  timestampCacheExpirationInSeconds: 3,
} as const;

export const SUPER_SIGN_IN_CONFIG = {
  aes256Key: process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_KEY || '',
  aes256IV: process.env.NEXT_PUBLIC_SUPER_SIGN_IN_AES256_IV || '',
} as const;

export const AUTH_ROUTES = {
  signIn: '/sign-in',
  superSignIn: '/sign-in/super',
  dashboard: '/istools',
  home: '/',
} as const;

export const API_ENDPOINTS = {
  auth: (id: string) => `/staff/auth/${id}`,
  timestamp: '/timestamp',
} as const;

export const AUTH_ERRORS = {
  AUTHENTICATION_FAILED: 'Authentication failed',
  INVALID_CREDENTIALS: 'Invalid credentials',
  TOKEN_EXPIRED: 'Token expired',
  UNAUTHORIZED: 'Unauthorized access',
  NETWORK_ERROR: 'Network error occurred',
  SUPER_SIGN_IN_FAILED: 'Super sign-in authentication failed',
} as const;
