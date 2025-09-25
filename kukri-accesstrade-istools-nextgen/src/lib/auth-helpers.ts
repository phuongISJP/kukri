import { API_REQUEST_HEADERS } from '@/constants/auth';
import { ApiRequestHeaders } from '@/types/auth';

/**
 * Gets authentication headers for API requests
 * This integrates with the existing authentication system
 */
export async function getAuthHeaders(): Promise<Record<string, string> | null> {
  try {
    if (typeof window === 'undefined') {
      return null;
    }

    if (typeof document === 'undefined' || document.readyState === 'loading') {
      return null;
    }

    const accountId = localStorage.getItem('accountId');
    const userUid = localStorage.getItem('userUid');
    const secretKey = localStorage.getItem('secretKey');

    if (!accountId || !userUid || !secretKey) {
      return null;
    }

    const { JwtService } = await import('@/services/JwtService');

    const jwtService = new JwtService();

    const cryptoKey = await jwtService.generateCryptoKey(secretKey);

    const token = await jwtService.generateToken(userUid, cryptoKey);

    const correlationId = generateCorrelationId() ?? '';

    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': API_REQUEST_HEADERS.contentType,
      'X-Accesstrade-User-Type': API_REQUEST_HEADERS.userType,
      'X-Correlation-Id': correlationId,
    };

    return headers;
  } catch (error) {
    return null;
  }
}

/**
 * Generates a correlation ID for request tracking
 * Uses crypto.randomUUID() if available, otherwise falls back to custom UUID generator
 */
export function generateCorrelationId(): string | null {
  return crypto.randomUUID();
}

/**
 * Checks if user is authenticated
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const accountId = localStorage.getItem('accountId');
  const userUid = localStorage.getItem('userUid');
  const secretKey = localStorage.getItem('secretKey');



  const result = !!(accountId && userUid && secretKey);
  return result;
}

/**
 * Clears authentication data
 */
export function clearAuthData(): void {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem('accountId');
  localStorage.removeItem('userUid');
  localStorage.removeItem('secretKey');
  localStorage.removeItem('timestampApi');
  localStorage.removeItem('theMomentOfGettingApiTimestamp');
}

/**
 * Gets current user info from localStorage
 */
export function getCurrentUser(): { accountId: string; userUid: string } | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const accountId = localStorage.getItem('accountId');
  const userUid = localStorage.getItem('userUid');

  if (!accountId || !userUid) {
    return null;
  }

  return {
    accountId,
    userUid,
  };
}

/**
 * Sets up auth error listener for the API service
 */
export function setupAuthErrorListener(onAuthError?: () => void): void {
  if (typeof window === 'undefined') {
    return;
  }

  window.addEventListener('api-auth-error', () => {
    console.warn('API authentication error detected');
    if (onAuthError) {
      onAuthError();
    } else {
      clearAuthData();
      window.location.href = '/sign-in';
    }
  });
}