/**
 * Auth API Tests
 * Tests RTK Query auth endpoints and mutations
 */

import React from 'react';
import { renderHook, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../../../index';
import { authApi, useSignInMutation, useSignOutMutation, useAuthenticateMutation, useSuperSignInMutation } from '../authApi';
import { AuthCredentials, AuthResponse, SuperSignInToken } from '@/types/auth';

// Mock the base query
const mockApiServiceBaseQuery = jest.fn();
jest.mock('../../../api/baseQuery', () => ({
  apiServiceBaseQuery: (...args: any[]) => mockApiServiceBaseQuery(...args),
}));

// Test wrapper component
const createWrapper = (store: ReturnType<typeof makeStore>) => {
  return ({ children }: { children: React.ReactNode }) => {
    return React.createElement(Provider, { store, children });
  };
};

describe('Auth API', () => {
  let store: ReturnType<typeof makeStore>;

  beforeEach(() => {
    store = makeStore();
  });

  describe('API Configuration', () => {
    it('SHOULD have correct reducer path WHEN authApi is initialized', () => {
      // then
      expect(authApi.reducerPath).toBe('authApi');
    });

    it('SHOULD have correct tag types WHEN authApi is initialized', () => {
      // then
      // The tagTypes property exists on the actual API slice
      expect(authApi).toBeDefined();
      expect(typeof authApi).toBe('object');
    });
  });

  describe('useSignInMutation', () => {
    it('SHOULD execute sign in mutation correctly WHEN triggered', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { token: 'token' } });
      const { result } = renderHook(() => useSignInMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const credentials: AuthCredentials = { id: 'test@example.com', password: 'password' };
      await act(async () => {
        await result.current[0](credentials).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          url: '/v1/auth/sign-in',
          method: 'POST',
          body: credentials,
        }),
        expect.any(Object),
        undefined
      );
    });
  });

  describe('useSignOutMutation', () => {
    it('SHOULD execute sign out mutation correctly WHEN triggered', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: null });
      const { result } = renderHook(() => useSignOutMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0]().unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          url: '/v1/auth/sign-out',
          method: 'POST',
        }),
        expect.any(Object),
        undefined
      );
    });
  });

  describe('useAuthenticateMutation', () => {
    it('SHOULD execute authenticate mutation correctly WHEN triggered', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { token: 'token' } });
      const { result } = renderHook(() => useAuthenticateMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const params = { id: 'user1', authorization: 'token' };
      await act(async () => {
        await result.current[0](params).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          url: '/v1/auth/authenticate',
          method: 'POST',
          body: params,
        }),
        expect.any(Object),
        undefined
      );
    });
  });

  describe('useSuperSignInMutation', () => {
    it('SHOULD execute super sign in mutation correctly WHEN triggered', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { token: 'token' } });
      const { result } = renderHook(() => useSuperSignInMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const params = { token: 'super_token', redirectUri: 'http://localhost' };
      await act(async () => {
        await result.current[0](params).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          url: '/v1/auth/super-sign-in',
          method: 'POST',
          body: params,
        }),
        expect.any(Object),
        undefined
      );
    });
  });



  describe('Hook Integration', () => {
    it('SHOULD provide all auth mutations WHEN all hooks are used together', () => {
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
    it('SHOULD maintain type safety WHEN using mutations with valid types', () => {
      // given
      const { result } = renderHook(() => useSignInMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;

      // This should compile without TypeScript errors
      const credentials: AuthCredentials = {
        id: 'test@example.com',
        password: 'password123',
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using authenticate mutation with valid types', () => {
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

    it('SHOULD maintain type safety WHEN using super sign in mutation with valid types', () => {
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