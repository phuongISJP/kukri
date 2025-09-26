export interface AuthCredentials {
  id: string;
  password: string;
}

export interface AuthResponse {
  accountId: string;
  userUid: string;
  secretKey: string;
  email?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  accountId: string | null;
  userUid: string | null;
  secretKey: string | null;
  loading: boolean;
  error: string | null;
}

export interface User {
  accountId: string;
  userUid: string;
  email?: string;
  name?: string;
  permissions?: string[];
  countryCode?: string;
}

export interface JwtPayload {
  sub: string;
  iat: number;
}

export interface JwtHeader {
  alg: string;
  typ: string;
}

export interface AuthToken {
  header: string;
  payload: string;
  signature: string;
  fullToken: string;
}

export interface RequestOptions {
  headers: Record<string, string>;
  observe?: 'response';
}

export interface ApiRequestHeaders {
  'Authorization': string;
  'Content-Type': string;
  'X-Accesstrade-User-Type': string;
  'X-Correlation-Id': string;
}

export interface SuperSignInToken {
  email: string;
  authorization: string;
  redirectUri?: string;
}

export interface AuthError {
  message: string;
  code?: string;
  correlationId?: string;
}

export interface LocalStorageKeys {
  accountId: 'accountId';
  userUid: 'userUid';
  secretKey: 'secretKey';
  locale: 'locale';
  isAppRunning: 'isAppRunning';
  timestampApi: 'timestampApi';
  theMomentOfGettingApiTimestamp: 'theMomentOfGettingApiTimestamp';
}

export interface CryptoConfig {
  algorithmName: 'HMAC';
  hashName: 'SHA-256';
  headerBase64: 'eyJhbGciOiJIUzI1NiJ9';
  timestampCacheExpirationInSeconds: 3;
}

export interface SuperSignInConfig {
  aes256Key: string;
  aes256IV: string;
}

export interface AuthContextType {
  authState: AuthState;
  signIn: (credentials: AuthCredentials) => Promise<void>;
  signOut: () => void;
  authenticate: (id: string, authorization: string) => Promise<void>;
  superSignIn: (token: string, redirectUri?: string) => Promise<void>;
  isSignedIn: () => boolean;
  generateAuthHeaders: () => Promise<ApiRequestHeaders>;
  refreshAuth: () => Promise<void>;
}

export interface ApiResponse<T = unknown> {
  data: T;
  status: number;
  message?: string;
}

export interface ApiError {
  status: number;
  message: string;
  correlationId?: string;
  stack?: string;
}

export interface UseAuthReturn {
  authState: AuthState;
  signIn: (credentials: AuthCredentials) => Promise<void>;
  signOut: () => void;
  isSignedIn: boolean;
  loading: boolean;
  error: string | null;
}

export interface UseApiReturn {
  get: <T = unknown>(path: string) => Promise<T>;
  post: <T = unknown>(path: string, data: unknown) => Promise<T>;
  put: <T = unknown>(path: string, data: unknown) => Promise<T>;
  delete: (path: string) => Promise<boolean>;
  loading: boolean;
  error: string | null;
}
