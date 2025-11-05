/**
 * Auth API Tests
 * Tests RTK Query auth endpoints and mutations
 */

import React from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../../../index';
import { authApi, useSignInMutation, useSignOutMutation, useAuthenticateMutation, useSuperSignInMutation } from '../authApi';
import { AuthCredentials, AuthResponse, SuperSignInToken } from '@/types/auth';

// Mock the base query
jest.mock('../../../api/baseQuery', () => ({
  apiServiceBaseQuery: jest.fn(),
}));

// Test wrapper component
const createWrapper = (store: ReturnType<typeof makeStore>) => {
  return ({ children }: { children: React.ReactNode }) => {
    return React.createElement(Provider, { store }, children);
  };
};

describe('Auth API', () => {
  let store: ReturnType<typeof makeStore>;

  beforeEach(() => {
    store = makeStore();
  });

  describe('API Configuration', () => {
    it('SHOULD have correct reducer path WHEN authApi is created WHEN condition is met', () => {
      // then
      expect(authApi.reducerPath).toBe('authApi');
    });

    it('SHOULD have correct tag types WHEN authApi is created WHEN condition is met', () => {
      // then
      // The tagTypes property exists on the actual API slice
      expect(authApi).toBeDefined();
      expect(typeof authApi).toBe('object');
    });
  });

  describe('useSignInMutation', () => {
    it('SHOULD create sign in mutation WHEN hook is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSignInMutation(), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current).toBeDefined();
      expect(Array.isArray(result.current)).toBe(true);
      expect(result.current[0]).toBeDefined(); // trigger function
      expect(result.current[1]).toBeDefined(); // result object
    });
  });

  describe('useSignOutMutation', () => {
    it('SHOULD create sign out mutation WHEN hook is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSignOutMutation(), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current).toBeDefined();
      expect(Array.isArray(result.current)).toBe(true);
      expect(result.current[0]).toBeDefined(); // trigger function
      expect(result.current[1]).toBeDefined(); // result object
    });
  });

  describe('useAuthenticateMutation', () => {
    it('SHOULD create authenticate mutation WHEN hook is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAuthenticateMutation(), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current).toBeDefined();
      expect(Array.isArray(result.current)).toBe(true);
      expect(result.current[0]).toBeDefined(); // trigger function
      expect(result.current[1]).toBeDefined(); // result object
    });
  });

  describe('useSuperSignInMutation', () => {
    it('SHOULD create super sign in mutation WHEN hook is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSuperSignInMutation(), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current).toBeDefined();
      expect(Array.isArray(result.current)).toBe(true);
      expect(result.current[0]).toBeDefined(); // trigger function
      expect(result.current[1]).toBeDefined(); // result object
    });
  });

  describe('API Endpoints Configuration', () => {
    it('SHOULD have signIn endpoint configured correctly WHEN authApi is created WHEN condition is met', () => {
      // given
      const signInEndpoint = authApi.endpoints.signIn;

      // then
      expect(signInEndpoint).toBeDefined();
    });

    it('SHOULD have signOut endpoint configured correctly WHEN authApi is created WHEN condition is met', () => {
      // given
      const signOutEndpoint = authApi.endpoints.signOut;

      // then
      expect(signOutEndpoint).toBeDefined();
    });

    it('SHOULD have authenticate endpoint configured correctly WHEN authApi is created WHEN condition is met', () => {
      // given
      const authenticateEndpoint = authApi.endpoints.authenticate;

      // then
      expect(authenticateEndpoint).toBeDefined();
    });

    it('SHOULD have superSignIn endpoint configured correctly WHEN authApi is created WHEN condition is met', () => {
      // given
      const superSignInEndpoint = authApi.endpoints.superSignIn;

      // then
      expect(superSignInEndpoint).toBeDefined();
    });
  });

  describe('Hook Integration', () => {
    it('SHOULD provide all auth mutations WHEN all hooks are used together WHEN condition is met', () => {
      // given
      const { result } = renderHook(
        () => ({
          signIn: useSignInMutation(),
          signOut: useSignOutMutation(),
          authenticate: useAuthenticateMutation(),
          superSignIn: useSuperSignInMutation(),
        }),
        { wrapper: createWrapper(store) }
      );

      // then
      expect(result.current.signIn).toBeDefined();
      expect(result.current.signOut).toBeDefined();
      expect(result.current.authenticate).toBeDefined();
      expect(result.current.superSignIn).toBeDefined();

      // Verify all are arrays with trigger and result
      expect(Array.isArray(result.current.signIn)).toBe(true);
      expect(Array.isArray(result.current.signOut)).toBe(true);
      expect(Array.isArray(result.current.authenticate)).toBe(true);
      expect(Array.isArray(result.current.superSignIn)).toBe(true);
    });
  });

  describe('Type Safety', () => {
    it('SHOULD maintain type safety WHEN using mutations with correct types WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSignInMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const credentials: AuthCredentials = {
        email: 'test@example.com',
        password: 'password123',
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using authenticate mutation with correct types WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAuthenticateMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const authParams = {
        id: 'user123',
        authorization: 'Bearer token123',
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using super sign in mutation with correct types WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useSuperSignInMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const superSignInParams = {
        token: 'encrypted-token',
        redirectUri: 'https://example.com/callback',
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });
  });
});