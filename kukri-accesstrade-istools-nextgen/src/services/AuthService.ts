
import { AuthCredentials, AuthResponse, AuthError } from '@/types/auth';
import { LOCAL_STORAGE_KEYS, API_ENDPOINTS, AUTH_ERRORS } from '@/constants/auth';
import { currentEnv } from '@/lib/environment';
import { CryptoService } from './CryptoService';
import { StringService } from './StringService';

export class AuthService {
  private stringService: StringService;
  private cryptoService: CryptoService;

  constructor() {
    this.stringService = new StringService();
    this.cryptoService = new CryptoService();
  }

  /**
   * Sign in user with credentials
   * @param credentials User credentials (id and password)
   * @returns Promise<AuthResponse>
   */
  async signIn(credentials: AuthCredentials): Promise<AuthResponse> {
    try {
      const hashedPassword = await this.stringService.hashMd5(credentials.password);
      const authorization = await this.stringService.hashSha256(
        credentials.id + ':' + hashedPassword
      );

      return await this.authenticate(credentials.id, authorization);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Authenticate user with id and authorization hash
   * @param id User ID
   * @param authorization Authorization hash
   * @returns Promise<AuthResponse>
   */
  async authenticate(id: string, authorization: string, saveInfo: boolean = true): Promise<AuthResponse> {
    try {
      const response = await fetch(`${currentEnv.apiUrl}${API_ENDPOINTS.auth(id)}`, {
        method: 'GET',
        headers: {
          'Authorization': authorization,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(AUTH_ERRORS.AUTHENTICATION_FAILED);
      }

      const authData: AuthResponse = await response.json();

      if (!authData.email && id && id.includes('@')) {
        authData.email = id;
      }

      if (saveInfo) {
        this.saveAuthInfo(authData);
      }
      
      return authData;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  /**
   * Super sign-in with encrypted token (matching Angular super-sign-in)
   * @param encryptedToken Encrypted token from URL
   * @returns Promise<AuthResponse>
   */
  async superSignIn(encryptedToken: string): Promise<AuthResponse> {
    try {
      const urlDecodedToken = decodeURIComponent(encryptedToken);

      const decryptedToken = await this.cryptoService.decryptAES256(urlDecodedToken);
      const [email, authorization] = decryptedToken.split(':');
      
      if (!email || !authorization) {
        throw new Error(AUTH_ERRORS.SUPER_SIGN_IN_FAILED);
      }

      const authHash = authorization.substring(0, 64);

      this.signOut();

      const authResponse = await this.authenticate(email, authHash, false);

      const finalAuthData = { ...authResponse, email };
      this.saveAuthInfo(finalAuthData);

      return finalAuthData;
    } catch (error) {
      console.error('Super sign-in error:', error);
      throw this.handleError(error);
    }
  }

  /**
   * Sign out user and clear authentication data
   */
  signOut(): void {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.accountId);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.userUid);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.secretKey);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.email);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.timestampApi);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.theMomentOfGettingApiTimestamp);
    } catch (error) {
      console.error('Error during sign out:', error);
    }
  }

  /**
   * Check if user is signed in
   * @returns boolean
   */
  isSignedIn(): boolean {
    try {
      const accountId = localStorage.getItem(LOCAL_STORAGE_KEYS.accountId);
      const userUid = localStorage.getItem(LOCAL_STORAGE_KEYS.userUid);
      const secretKey = localStorage.getItem(LOCAL_STORAGE_KEYS.secretKey);

      return !!(accountId && userUid && secretKey);
    } catch (error) {
      console.error('Error checking sign-in status:', error);
      return false;
    }
  }

  /**
   * Get current authentication data from localStorage
   * @returns AuthResponse | null
   */
  getAuthData(): AuthResponse | null {
    try {
      const accountId = localStorage.getItem(LOCAL_STORAGE_KEYS.accountId);
      const userUid = localStorage.getItem(LOCAL_STORAGE_KEYS.userUid);
      const secretKey = localStorage.getItem(LOCAL_STORAGE_KEYS.secretKey);
      const email = localStorage.getItem(LOCAL_STORAGE_KEYS.email);

      if (accountId && userUid && secretKey) {
        return { accountId, userUid, secretKey, email: email || undefined };
      }

      return null;
    } catch (error) {
      console.error('Error getting auth data:', error);
      return null;
    }
  }

  /**
   * Save authentication info to localStorage (matching Angular implementation)
   * @param authResponse Authentication response from API
   */
  private saveAuthInfo(authResponse: AuthResponse): void {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEYS.accountId, authResponse.accountId);
      localStorage.setItem(LOCAL_STORAGE_KEYS.userUid, authResponse.userUid);
      localStorage.setItem(LOCAL_STORAGE_KEYS.secretKey, authResponse.secretKey);
      if (authResponse.email) {
        localStorage.setItem(LOCAL_STORAGE_KEYS.email, authResponse.email);
      }
    } catch (error) {
      console.error('Error saving auth info:', error);
      throw new Error('Failed to save authentication data');
    }
  }

  /**
   * Handle authentication errors
   * @param error Original error
   * @returns AuthError
   */
  private handleError(error: unknown): AuthError {
    let message: string = AUTH_ERRORS.AUTHENTICATION_FAILED;
    
    if (error instanceof Error) {
      message = error.message;
    } else if (typeof error === 'string') {
      message = error;
    }

    return {
      message,
      code: 'AUTH_ERROR',
    };
  }
}

export const authService = new AuthService();
