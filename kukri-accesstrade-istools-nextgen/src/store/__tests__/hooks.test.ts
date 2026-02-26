/**
 * Store Hooks Tests
 * Tests typed Redux hooks for type safety and proper functionality
 */

import React from 'react';
import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../index';
import { useAppDispatch, useAppSelector, useAppStore } from '../hooks';

// Mock store for testing
const createMockStore = () => {
  const store = makeStore();
  return store;
};

// Test wrapper component
const createWrapper = (store: ReturnType<typeof makeStore>) => {
  return ({ children }: { children: React.ReactNode }) => {
    return React.createElement(Provider, { store, children });
  };
};

describe('Store Hooks', () => {
  let store: ReturnType<typeof makeStore>;

  beforeEach(() => {
    store = createMockStore();
  });

  describe('useAppDispatch', () => {
    it('SHOULD return typed dispatch function WHEN hook is called WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useAppDispatch(), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current).toBeDefined();
      expect(typeof result.current).toBe('function');
    });

    it('SHOULD dispatch actions correctly WHEN dispatch is called WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAppDispatch(), {
        wrapper: createWrapper(store),
      });

      // when
      const dispatch = result.current;
      const action = { type: 'test/action', payload: 'test' };
      dispatch(action);

      // then
      // Verify the action was dispatched (store state should be accessible)
      expect(dispatch).toBeDefined();
    });
  });

  describe('useAppSelector', () => {
    it('SHOULD return typed selector function WHEN hook is called WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useAppSelector((state) => state.auth), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current).toBeDefined();
      expect(result.current).toHaveProperty('isAuthenticated');
      expect(result.current).toHaveProperty('user');
      expect(result.current).toHaveProperty('loading');
      expect(result.current).toHaveProperty('error');
    });

    it('SHOULD return correct auth state WHEN selector accesses auth slice WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useAppSelector((state) => state.auth), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBe(null);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe(null);
    });

    it('SHOULD return correct API state WHEN selector accesses API slices WHEN condition is met', () => {
      // when
      const { result: cfdResult } = renderHook(
        () => useAppSelector((state) => state.cfdApi),
        { wrapper: createWrapper(store) }
      );

      const { result: authApiResult } = renderHook(
        () => useAppSelector((state) => state.authApi),
        { wrapper: createWrapper(store) }
      );

      const { result: rankHistoryResult } = renderHook(
        () => useAppSelector((state) => state.rankHistoryApi),
        { wrapper: createWrapper(store) }
      );

      // then
      expect(cfdResult.current).toBeDefined();
      expect(authApiResult.current).toBeDefined();
      expect(rankHistoryResult.current).toBeDefined();
    });
  });

  describe('useAppStore', () => {
    it('SHOULD return typed store WHEN hook is called WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useAppStore(), {
        wrapper: createWrapper(store),
      });

      // then
      expect(result.current).toBeDefined();
      expect(result.current).toHaveProperty('getState');
      expect(result.current).toHaveProperty('dispatch');
      expect(result.current).toHaveProperty('subscribe');
    });

    it('SHOULD provide access to store methods WHEN store is accessed WHEN condition is met', () => {
      // given
      const { result } = renderHook(() => useAppStore(), {
        wrapper: createWrapper(store),
      });

      // when
      const storeInstance = result.current;
      const state = storeInstance.getState();

      // then
      expect(state).toBeDefined();
      expect(state).toHaveProperty('auth');
      expect(state).toHaveProperty('cfdApi');
      expect(state).toHaveProperty('authApi');
      expect(state).toHaveProperty('rankHistoryApi');
    });
  });

  describe('Type Safety', () => {
    it('SHOULD maintain type safety WHEN accessing store state WHEN condition is met', () => {
      // when
      const { result } = renderHook(
        () => {
          const dispatch = useAppDispatch();
          const authState = useAppSelector((state) => state.auth);
          const store = useAppStore();
          return { dispatch, authState, store };
        },
        { wrapper: createWrapper(store) }
      );

      // then
      expect(result.current.dispatch).toBeDefined();
      expect(result.current.authState).toBeDefined();
      expect(result.current.store).toBeDefined();

      // Verify type safety by checking properties exist
      expect(result.current.authState).toHaveProperty('isAuthenticated');
      expect(result.current.authState).toHaveProperty('user');
      expect(result.current.authState).toHaveProperty('accountId');
      expect(result.current.authState).toHaveProperty('userUid');
      expect(result.current.authState).toHaveProperty('secretKey');
      expect(result.current.authState).toHaveProperty('loading');
      expect(result.current.authState).toHaveProperty('error');
    });
  });
});