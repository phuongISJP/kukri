'use client';

import React, {createContext, ReactNode, useCallback, useContext, useEffect, useReducer} from 'react';
import {ApiRequestHeaders, AuthContextType, AuthCredentials, AuthState, User} from '@/types/auth';
import {LOCAL_STORAGE_KEYS} from '@/constants/auth';
import {authService} from '@/services/AuthService';

const setCookie = (name: string, value: string, days: number = 7) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  try {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
  } catch (error) {
    console.warn('Failed to set cookie:', error);
  }
};

const deleteCookie = (name: string) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  try {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;SameSite=Lax`;
  } catch (error) {
    console.warn('Failed to delete cookie:', error);
  }
};

const initialAuthState: AuthState = {
  isAuthenticated: false,
  user: null,
  accountId: null,
  userUid: null,
  secretKey: null,
  loading: true,
  error: null,
};

type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { accountId: string; userUid: string; secretKey: string; user?: User } }
  | { type: 'AUTH_ERROR'; payload: string }
  | { type: 'AUTH_LOGOUT' }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_LOADING'; payload: boolean };

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'AUTH_START':
      return {
        ...state,
        loading: true,
        error: null,
      };
    case 'AUTH_SUCCESS':
      if (typeof window !== 'undefined') {
        setCookie('accountId', action.payload.accountId);
        setCookie('userUid', action.payload.userUid);
        if (action.payload.secretKey) {
          setCookie('secretKey', action.payload.secretKey);
        }
      }

      return {
        ...state,
        isAuthenticated: true,
        accountId: action.payload.accountId,
        userUid: action.payload.userUid,
        secretKey: action.payload.secretKey,
        user: action.payload.user || {
          accountId: action.payload.accountId,
          userUid: action.payload.userUid,
        },
        loading: false,
        error: null,
      };
    case 'AUTH_ERROR':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        accountId: null,
        userUid: null,
        secretKey: null,
        loading: false,
        error: action.payload,
      };
    case 'AUTH_LOGOUT':
      if (typeof window !== 'undefined') {
        deleteCookie('accountId');
        deleteCookie('userUid');
        deleteCookie('secretKey');
      }

      return {
        ...initialAuthState,
        loading: false,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      };
    default:
      return state;
  }
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [authState, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    if (typeof window === 'undefined') {
      dispatch({ type: 'SET_LOADING', payload: false });
      return;
    }

    checkExistingAuth();
  }, []);

  const checkExistingAuth = () => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }

      const accountId = localStorage.getItem(LOCAL_STORAGE_KEYS.accountId);
      const userUid = localStorage.getItem(LOCAL_STORAGE_KEYS.userUid);
      const secretKey = localStorage.getItem(LOCAL_STORAGE_KEYS.secretKey);
      const email = localStorage.getItem(LOCAL_STORAGE_KEYS.email);

      if (accountId && userUid && secretKey) {
        dispatch({
          type: 'AUTH_SUCCESS',
          payload: {
            accountId,
            userUid,
            secretKey,
            user: {
              accountId,
              userUid,
              email: email || undefined,
            },
          },
        });
      } else {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    } catch (error) {
      console.error('Error checking existing auth:', error);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const signIn = async (credentials: AuthCredentials): Promise<void> => {
    dispatch({ type: 'AUTH_START' });

    try {
      const { authService } = await import('@/services/AuthService');
      const authResponse = await authService.signIn(credentials);

      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          accountId: authResponse.accountId,
          userUid: authResponse.userUid,
          secretKey: authResponse.secretKey,
          user: {
            accountId: authResponse.accountId,
            userUid: authResponse.userUid,
            email: authResponse.email,
          },
        },
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Authentication failed';
      dispatch({ type: 'AUTH_ERROR', payload: errorMessage });
      throw error;
    }
  };

  const signOut = (): void => {
    try {
      // Clear auth data synchronously before state update
      authService.signOut();
      dispatch({ type: 'AUTH_LOGOUT' });
    } catch (error) {
      console.error('Error during sign out:', error);
      dispatch({ type: 'AUTH_LOGOUT' });
    }
  };

  const authenticate = async (id: string, authorization: string): Promise<void> => {
    dispatch({ type: 'AUTH_START' });

    try {
      const { authService } = await import('@/services/AuthService');
      const authResponse = await authService.authenticate(id, authorization);

      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          accountId: authResponse.accountId,
          userUid: authResponse.userUid,
          secretKey: authResponse.secretKey,
          user: {
            accountId: authResponse.accountId,
            userUid: authResponse.userUid,
            email: authResponse.email,
          },
        },
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Authentication failed';
      dispatch({ type: 'AUTH_ERROR', payload: errorMessage });
      throw error;
    }
  };

  const superSignIn = useCallback(async (token: string): Promise<void> => {
    dispatch({ type: 'AUTH_START' });

    try {
      const { authService } = await import('@/services/AuthService');
      const authResponse = await authService.superSignIn(token);

      dispatch({
        type: 'AUTH_SUCCESS',
        payload: {
          accountId: authResponse.accountId,
          userUid: authResponse.userUid,
          secretKey: authResponse.secretKey,
          user: {
            accountId: authResponse.accountId,
            userUid: authResponse.userUid,
            email: authResponse.email,
          },
        },
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Super sign-in failed';
      dispatch({ type: 'AUTH_ERROR', payload: errorMessage });
      throw error;
    }
  }, [dispatch]);

  const isSignedIn = (): boolean => {
    return authState.isAuthenticated && 
           !!authState.accountId && 
           !!authState.userUid && 
           !!authState.secretKey;
  };

  const generateAuthHeaders = async (): Promise<ApiRequestHeaders> => {
    try {
      const { jwtService } = await import('@/services/JwtService');
      const { stringService } = await import('@/services/StringService');

      const correlationId = stringService.generateUuid();
      return await jwtService.generateRequestHeaders(correlationId);
    } catch {
      throw new Error('Failed to generate authentication headers');
    }
  };

  const refreshAuth = async (): Promise<void> => {
    checkExistingAuth();
  };

  const contextValue: AuthContextType = {
    authState,
    signIn,
    signOut,
    authenticate,
    superSignIn,
    isSignedIn,
    generateAuthHeaders,
    refreshAuth,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export type { Dispatch as AuthDispatch } from 'react';
export type { AuthAction };
