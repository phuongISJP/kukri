/**
 * AuthContext Tests
 * Testing authentication context, state management, and auth flow
 */

import React from 'react';
import {act, renderHook, waitFor} from '@testing-library/react';
import {AuthProvider, useAuth} from '../AuthContext';
import {LOCAL_STORAGE_KEYS} from '@/constants/auth';
import {AuthCredentials} from '@/types/auth';

jest.mock('@/services/AuthService', () => ({
  authService: {
    signIn: jest.fn(),
    signOut: jest.fn(),
    authenticate: jest.fn(),
    superSignIn: jest.fn(),
  },
}));

jest.mock('@/services/JwtService', () => ({
  jwtService: {
    generateRequestHeaders: jest.fn(),
  },
}));

jest.mock('@/services/StringService', () => ({
  stringService: {
    generateUuid: jest.fn(),
  },
}));


const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
);

describe('AuthContext', () => {
  const localStorageMock = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
  };
  
  let cookieStore: Record<string, string> = {};
  
  beforeEach(() => {
    jest.clearAllMocks();
    Object.defineProperty(window, 'localStorage', { value: localStorageMock });
    Object.defineProperty(document, 'cookie', {
      writable: true,
      value: '',
      configurable: true,
    });
    
    Object.defineProperty(document, 'cookie', {
      get: jest.fn(() => {
        return Object.entries(cookieStore)
          .map(([key, value]) => `${key}=${value}`)
          .join('; ');
      }),
      set: jest.fn((value: string) => {
        const [cookiePair] = value.split(';');
        if (cookiePair) {
          
      // given
      // No setup required

      // when
const [key, val] = cookiePair.split('=');
          if (val && !value.includes('1970')) {
            cookieStore[key] = val;

      // then
      // Add assertions here
    
          } else {
            delete cookieStore[key];
          }
        }
      }),
      configurable: true,
    });
    
    cookieStore = {};
    localStorageMock.getItem.mockReturnValue(null);
  });

  describe('Initial state', () => {
    it('SHOULD initialize with unauthenticated state WHEN no existing auth data WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useAuth(), { wrapper });

      // then
      expect(result.current.authState.isAuthenticated).toBe(false);
      expect(result.current.authState.user).toBeNull();
      expect(result.current.authState.accountId).toBeNull();
      expect(result.current.authState.userUid).toBeNull();
      expect(result.current.authState.secretKey).toBeNull();
      expect(result.current.authState.loading).toBe(false);
      expect(result.current.authState.error).toBeNull();
    });

    it('SHOULD restore auth state WHEN localStorage has valid auth data WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'test-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'test-uid',
          [LOCAL_STORAGE_KEYS.secretKey]: 'test-secret',
          [LOCAL_STORAGE_KEYS.email]: 'test@example.com',
        };
        return data[key] || null;
      });

      // when
      const { result } = renderHook(() => useAuth(), { wrapper });

      // then
      await waitFor(() => {
        expect(result.current.authState.isAuthenticated).toBe(true);
        expect(result.current.authState.accountId).toBe('test-account');
        expect(result.current.authState.userUid).toBe('test-uid');
        expect(result.current.authState.secretKey).toBe('test-secret');
        expect(result.current.authState.user).toEqual({
          accountId: 'test-account',
          userUid: 'test-uid',
          email: 'test@example.com',
        });
      });
      

      expect(cookieStore['accountId']).toBe('test-account');
      expect(cookieStore['userUid']).toBe('test-uid');
      expect(cookieStore['secretKey']).toBe('test-secret');
    });

    it('SHOULD handle localStorage errors gracefully WHEN condition is met', async () => {
      // given
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('localStorage error');
      });

      // when
      const { result } = renderHook(() => useAuth(), { wrapper });

      // then
      await waitFor(() => {
        expect(result.current.authState.loading).toBe(false);
        expect(result.current.authState.isAuthenticated).toBe(false);
      });
      
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error checking existing auth:',
        expect.any(Error)
      );
      
      consoleSpy.mockRestore();
    });

    it('SHOULD remain unauthenticated WHEN localStorage has incomplete auth data WHEN condition is met', async () => {
      // given - missing secretKey
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'test-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'test-uid',
        };
        return data[key] || null;
      });

      // when
      const { result } = renderHook(() => useAuth(), { wrapper });

      // then
      await waitFor(() => {
        expect(result.current.authState.loading).toBe(false);
        expect(result.current.authState.isAuthenticated).toBe(false);
      });
    });
  });

  describe('Sign in', () => {
    it('SHOULD authenticate user successfully WHEN valid credentials provided WHEN condition is met', async () => {
      // given
      const mockAuthService = require('@/services/AuthService').authService;
      const mockResponse = {
        accountId: 'account123',
        userUid: 'user456',
        secretKey: 'secret789',
        email: 'user@example.com',
      };
      mockAuthService.signIn.mockResolvedValue(mockResponse);

      const credentials: AuthCredentials = {
        id: 'account123',
        password: 'password123',
      };

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      await act(async () => {
        await result.current.signIn(credentials);
      });

      // then
      expect(result.current.authState.isAuthenticated).toBe(true);
      expect(result.current.authState.accountId).toBe('account123');
      expect(result.current.authState.userUid).toBe('user456');
      expect(result.current.authState.secretKey).toBe('secret789');
      expect(result.current.authState.user).toEqual({
        accountId: 'account123',
        userUid: 'user456',
        email: 'user@example.com',
      });
      expect(result.current.authState.loading).toBe(false);
      expect(result.current.authState.error).toBeNull();


      expect(cookieStore['accountId']).toBe('account123');
      expect(cookieStore['userUid']).toBe('user456');
      expect(cookieStore['secretKey']).toBe('secret789');
    });

    it('SHOULD handle sign in errors WHEN authentication fails WHEN condition is met', async () => {
      // given
      const mockAuthService = require('@/services/AuthService').authService;
      const errorMessage = 'Invalid credentials';
      mockAuthService.signIn.mockRejectedValue(new Error(errorMessage));

      const credentials: AuthCredentials = {
        id: 'invalid',
        password: 'wrong',
      };

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      let thrownError;
      try {
        await act(async () => {
          await result.current.signIn(credentials);
        });
      } catch (error) {
        thrownError = error;
      }

      // then - verify error was thrown and auth state is cleared
      expect(thrownError).toBeDefined();
      expect((thrownError as Error).message).toBe(errorMessage);
      expect(result.current.authState.isAuthenticated).toBe(false);
      expect(result.current.authState.loading).toBe(false);

    });

    it('SHOULD handle non-Error objects in sign in failure WHEN condition is met', async () => {
      // given
      const mockAuthService = require('@/services/AuthService').authService;
      mockAuthService.signIn.mockRejectedValue('String error');

      const credentials: AuthCredentials = {
        id: 'test',
        password: 'test',
      };

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      let thrownError;
      try {
        await act(async () => {
          await result.current.signIn(credentials);
        });
      } catch (error) {
        thrownError = error;
      }

      // then - verify error was thrown and handled gracefully
      expect(thrownError).toBe('String error');
      expect(result.current.authState.isAuthenticated).toBe(false);

    });
  });

  describe('Sign out', () => {
    it('SHOULD clear auth state and cookies WHEN signing out WHEN condition is met', async () => {
      // given - authenticated state
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'test-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'test-uid',
          [LOCAL_STORAGE_KEYS.secretKey]: 'test-secret',
        };
        return data[key] || null;
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.authState.isAuthenticated).toBe(true);
      });

      // when
      act(() => {
        result.current.signOut();
      });

      // then
      await waitFor(() => {
        expect(result.current.authState.isAuthenticated).toBe(false);
        expect(result.current.authState.user).toBeNull();
        expect(result.current.authState.accountId).toBeNull();
        expect(result.current.authState.userUid).toBeNull();
        expect(result.current.authState.secretKey).toBeNull();
        expect(result.current.authState.loading).toBe(false);
      });


      expect(cookieStore['accountId']).toBeUndefined();
      expect(cookieStore['userUid']).toBeUndefined();
      expect(cookieStore['secretKey']).toBeUndefined();
    });

    it('SHOULD handle sign out errors gracefully WHEN condition is met', async () => {
      // given
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      


      const { result } = renderHook(() => useAuth(), { wrapper });

      // when - signOut is called (errors are caught internally)
      act(() => {
        result.current.signOut();
      });

      // then - signOut should still complete and clear auth state
      await waitFor(() => {
        expect(result.current.authState.isAuthenticated).toBe(false);
      });
      

      consoleSpy.mockRestore();
    });
  });

  describe('Authenticate', () => {
    it('SHOULD authenticate with id and authorization WHEN valid WHEN condition is met', async () => {
      // given
      const mockAuthService = require('@/services/AuthService').authService;
      const mockResponse = {
        accountId: 'auth-account',
        userUid: 'auth-uid',
        secretKey: 'auth-secret',
        email: 'auth@example.com',
      };
      mockAuthService.authenticate.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      await act(async () => {
        await result.current.authenticate('test-id', 'Bearer token123');
      });

      // then
      expect(result.current.authState.isAuthenticated).toBe(true);
      expect(result.current.authState.accountId).toBe('auth-account');
      expect(result.current.authState.userUid).toBe('auth-uid');
      expect(result.current.authState.secretKey).toBe('auth-secret');
      expect(mockAuthService.authenticate).toHaveBeenCalledWith('test-id', 'Bearer token123');
    });

    it('SHOULD handle authenticate errors WHEN authentication fails WHEN condition is met', async () => {
      // given
      const mockAuthService = require('@/services/AuthService').authService;
      const errorMessage = 'Invalid token';
      mockAuthService.authenticate.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      let thrownError;
      try {
        await act(async () => {
          await result.current.authenticate('test-id', 'invalid-token');
        });
      } catch (error) {
        thrownError = error;
      }

      // then - verify error was thrown and auth state is cleared
      expect(thrownError).toBeDefined();
      expect((thrownError as Error).message).toBe(errorMessage);
      expect(result.current.authState.isAuthenticated).toBe(false);

    });
  });

  describe('Super sign in', () => {
    it('SHOULD authenticate with token WHEN super sign in succeeds WHEN condition is met', async () => {
      // given
      const mockAuthService = require('@/services/AuthService').authService;
      const mockResponse = {
        accountId: 'super-account',
        userUid: 'super-uid',
        secretKey: 'super-secret',
        email: 'super@example.com',
      };
      mockAuthService.superSignIn.mockResolvedValue(mockResponse);

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      await act(async () => {
        await result.current.superSignIn('super-token');
      });

      // then
      expect(result.current.authState.isAuthenticated).toBe(true);
      expect(result.current.authState.accountId).toBe('super-account');
      expect(result.current.authState.userUid).toBe('super-uid');
      expect(result.current.authState.secretKey).toBe('super-secret');
      expect(mockAuthService.superSignIn).toHaveBeenCalledWith('super-token');
    });

    it('SHOULD handle super sign in errors WHEN authentication fails WHEN condition is met', async () => {
      // given
      const mockAuthService = require('@/services/AuthService').authService;
      const errorMessage = 'Invalid super token';
      mockAuthService.superSignIn.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      let thrownError;
      try {
        await act(async () => {
          await result.current.superSignIn('invalid-super-token');
        });
      } catch (error) {
        thrownError = error;
      }

      // then - verify error was thrown and auth state is cleared
      expect(thrownError).toBeDefined();
      expect((thrownError as Error).message).toBe(errorMessage);
      expect(result.current.authState.isAuthenticated).toBe(false);

    });
  });

  describe('Helper functions', () => {
    it('SHOULD return true WHEN user is fully authenticated WHEN condition is met', async () => {
      // given - authenticated state
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'test-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'test-uid',
          [LOCAL_STORAGE_KEYS.secretKey]: 'test-secret',
        };
        return data[key] || null;
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.authState.isAuthenticated).toBe(true);
      });

      // when & then
      expect(result.current.isSignedIn()).toBe(true);
    });

    it('SHOULD return false WHEN user is not authenticated WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAuth(), { wrapper });

      // when & then
      expect(result.current.isSignedIn()).toBe(false);
    });

    it('SHOULD return false WHEN user has partial authentication WHEN condition is met', async () => {
      // given - missing secretKey
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'test-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'test-uid',
        };
        return data[key] || null;
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.authState.loading).toBe(false);
      });

      // when & then
      expect(result.current.isSignedIn()).toBe(false);
    });

    it('SHOULD generate auth headers successfully WHEN condition is met', async () => {
      // given
      const mockJwtService = require('@/services/JwtService').jwtService;
      const mockStringService = require('@/services/StringService').stringService;
      
      mockStringService.generateUuid.mockReturnValue('test-uuid');
      mockJwtService.generateRequestHeaders.mockResolvedValue({
        'X-Correlation-ID': 'test-uuid',
        'Authorization': 'Bearer test-token',
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      const headers = await act(async () => {
        return await result.current.generateAuthHeaders();
      });

      // then
      expect(headers).toEqual({
        'X-Correlation-ID': 'test-uuid',
        'Authorization': 'Bearer test-token',
      });
      expect(mockStringService.generateUuid).toHaveBeenCalled();
      expect(mockJwtService.generateRequestHeaders).toHaveBeenCalledWith('test-uuid');
    });

    it('SHOULD handle errors in generateAuthHeaders WHEN condition is met', async () => {
      // given
      const mockJwtService = require('@/services/JwtService').jwtService;
      mockJwtService.generateRequestHeaders.mockRejectedValue(new Error('JWT error'));

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when & then
      await expect(async () => {
        await act(async () => {
          await result.current.generateAuthHeaders();
        });
      }).rejects.toThrow('Failed to generate authentication headers');
    });

    it('SHOULD refresh authentication state WHEN condition is met', async () => {
      // given
      localStorageMock.getItem.mockImplementation((key: string) => {
        const data: Record<string, string> = {
          [LOCAL_STORAGE_KEYS.accountId]: 'refreshed-account',
          [LOCAL_STORAGE_KEYS.userUid]: 'refreshed-uid',
          [LOCAL_STORAGE_KEYS.secretKey]: 'refreshed-secret',
        };
        return data[key] || null;
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      await act(async () => {
        await result.current.refreshAuth();
      });

      // then
      await waitFor(() => {
        expect(result.current.authState.accountId).toBe('refreshed-account');
        expect(result.current.authState.userUid).toBe('refreshed-uid');
        expect(result.current.authState.secretKey).toBe('refreshed-secret');
      });
    });
  });

  describe('Cookie handling', () => {
    it('SHOULD handle cookie errors gracefully when setting cookies WHEN condition is met', async () => {
      // given
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      

      Object.defineProperty(document, 'cookie', {
        get: jest.fn(),
        set: jest.fn(() => {
          throw new Error('Cookie error');
        }),
        configurable: true,
      });

      const mockAuthService = require('@/services/AuthService').authService;
      mockAuthService.signIn.mockResolvedValue({
        accountId: 'test-account',
        userUid: 'test-uid',
        secretKey: 'test-secret',
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      await act(async () => {
        await result.current.signIn({
          id: 'test',
          password: 'test',
        });
      });

      // then
      expect(consoleSpy).toHaveBeenCalledWith('Failed to set cookie:', expect.any(Error));

      expect(result.current.authState.isAuthenticated).toBe(true);
      
      consoleSpy.mockRestore();
    });

    it('SHOULD handle cookie errors gracefully when deleting cookies WHEN condition is met', () => {
      // given
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      

      Object.defineProperty(document, 'cookie', {
        get: jest.fn(),
        set: jest.fn((value: string) => {
          if (value.includes('1970')) {
            throw new Error('Delete cookie error');
          }
        }),
        configurable: true,
      });

      const { result } = renderHook(() => useAuth(), { wrapper });

      // when
      act(() => {
        result.current.signOut();
      });

      // then
      expect(consoleSpy).toHaveBeenCalledWith('Failed to delete cookie:', expect.any(Error));

      expect(result.current.authState.isAuthenticated).toBe(false);
      
      consoleSpy.mockRestore();
    });
  });

  describe('useAuth hook', () => {
    it('SHOULD throw error WHEN used outside AuthProvider WHEN condition is met', () => {
      // given
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      // when & then
      expect(() => {
        renderHook(() => useAuth());
      }).toThrow('useAuth must be used within an AuthProvider');

      consoleSpy.mockRestore();
    });
  });
});
