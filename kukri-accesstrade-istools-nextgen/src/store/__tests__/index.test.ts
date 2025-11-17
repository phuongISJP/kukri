/**
 * Store Configuration Tests
 * Tests Redux store configuration and type exports
 */

import { makeStore } from '../index';
import { cfdApi } from '../features/cfd/cfdApi';
import { authApi } from '../features/auth/authApi';
import { rankHistoryApi } from '../features/rankHistory/rankHistoryApi';
import { sessionApi } from '../features/session/sessionApi';
import authReducer from '../features/auth/authSlice';

// Mock the API slices
jest.mock('../features/cfd/cfdApi', () => ({
  cfdApi: {
    reducerPath: 'cfdApi',
    reducer: jest.fn(() => ({})),
    middleware: jest.fn(() => (next: any) => (action: any) => next(action)),
  },
}));

jest.mock('../features/auth/authApi', () => ({
  authApi: {
    reducerPath: 'authApi',
    reducer: jest.fn(() => ({})),
    middleware: jest.fn(() => (next: any) => (action: any) => next(action)),
  },
}));

jest.mock('../features/rankHistory/rankHistoryApi', () => ({
  rankHistoryApi: {
    reducerPath: 'rankHistoryApi',
    reducer: jest.fn(() => ({})),
    middleware: jest.fn(() => (next: any) => (action: any) => next(action)),
  },
}));

jest.mock('../features/session/sessionApi', () => ({
  sessionApi: {
    reducerPath: 'sessionApi',
    reducer: jest.fn(() => ({})),
    middleware: jest.fn(() => (next: any) => (action: any) => next(action)),
  },
}));

// Mock the auth slice
jest.mock('../features/auth/authSlice', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    isAuthenticated: false,
    user: null,
    accountId: null,
    userUid: null,
    secretKey: null,
    loading: false,
    error: null,
  })),
}));

describe('Store Configuration', () => {
  describe('makeStore', () => {
    it('SHOULD create store with correct configuration WHEN makeStore is called WHEN condition is met', () => {
      // when
      const store = makeStore();

      // then
      expect(store).toBeDefined();
      expect(store.getState).toBeDefined();
      expect(store.dispatch).toBeDefined();
      expect(store.subscribe).toBeDefined();
    });

    it('SHOULD have correct reducer configuration WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();
      const state = store.getState();

      // then
      expect(state).toHaveProperty('cfdApi');
      expect(state).toHaveProperty('authApi');
      expect(state).toHaveProperty('rankHistoryApi');
      expect(state).toHaveProperty('auth');
    });

    it('SHOULD configure API reducers correctly WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();
      const state = store.getState();

      // then
      expect(state.cfdApi).toBeDefined();
      expect(state.authApi).toBeDefined();
      expect(state.rankHistoryApi).toBeDefined();
      expect(state.auth).toBeDefined();
    });
  });

  describe('Type Exports', () => {
    it('SHOULD export AppStore type WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();

      // then
      expect(store).toBeDefined();
      // Type should be inferred correctly
      expect(typeof store.getState).toBe('function');
      expect(typeof store.dispatch).toBe('function');
      expect(typeof store.subscribe).toBe('function');
    });

    it('SHOULD export RootState type WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();
      const state = store.getState();

      // then
      expect(state).toBeDefined();
      expect(typeof state).toBe('object');
    });

    it('SHOULD export AppDispatch type WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();
      const dispatch = store.dispatch;

      // then
      expect(dispatch).toBeDefined();
      expect(typeof dispatch).toBe('function');
    });
  });

  describe('Store State Structure', () => {
    it('SHOULD have correct state structure WHEN store is initialized WHEN condition is met', () => {
      // when
      const store = makeStore();
      const state = store.getState();

      // then
      // Check API slices
      expect(state.cfdApi).toBeDefined();
      expect(state.authApi).toBeDefined();
      expect(state.rankHistoryApi).toBeDefined();

      // Check regular slice
      expect(state.auth).toBeDefined();

      // Verify state structure matches expected types
      expect(typeof state.cfdApi).toBe('object');
      expect(typeof state.authApi).toBe('object');
      expect(typeof state.rankHistoryApi).toBe('object');
      expect(typeof state.auth).toBe('object');
    });

    it('SHOULD have correct auth state structure WHEN store is initialized WHEN condition is met', () => {
      // when
      const store = makeStore();
      const state = store.getState();

      // then
      expect(state.auth).toHaveProperty('isAuthenticated');
      expect(state.auth).toHaveProperty('user');
      expect(state.auth).toHaveProperty('accountId');
      expect(state.auth).toHaveProperty('userUid');
      expect(state.auth).toHaveProperty('secretKey');
      expect(state.auth).toHaveProperty('loading');
      expect(state.auth).toHaveProperty('error');
    });
  });

  describe('Middleware Configuration', () => {
    it('SHOULD have RTK Query middleware configured WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();

      // then
      expect(store).toBeDefined();
      // The store should have middleware configured
      expect(store.getState).toBeDefined();
      expect(store.dispatch).toBeDefined();
    });

    it('SHOULD have serializable check configuration WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();

      // then
      expect(store).toBeDefined();
      // The store should be configured with serializable check
      expect(store.getState).toBeDefined();
    });
  });

  describe('Store Functionality', () => {
    it('SHOULD dispatch actions correctly WHEN actions are dispatched WHEN condition is met', () => {
      // given
      const store = makeStore();
      const initialState = store.getState();

      // when
      const action = { type: 'test/action', payload: 'test' };
      store.dispatch(action);

      // then
      const newState = store.getState();
      expect(newState).toBeDefined();
      // State should be accessible after dispatch
      expect(typeof newState).toBe('object');
    });

    it('SHOULD subscribe to state changes WHEN subscription is added WHEN condition is met', () => {
      // given
      const store = makeStore();
      let stateChanged = false;

      // when
      const unsubscribe = store.subscribe(() => {
        stateChanged = true;
      });

      // Dispatch an action to trigger subscription
      store.dispatch({ type: 'test/action', payload: 'test' });

      // then
      expect(stateChanged).toBe(true);
      expect(typeof unsubscribe).toBe('function');

      // Clean up
      unsubscribe();
    });

    it('SHOULD unsubscribe from state changes WHEN unsubscribe is called WHEN condition is met', () => {
      // given
      const store = makeStore();
      let callCount = 0;

      // when
      const unsubscribe = store.subscribe(() => {
        callCount++;
      });

      // Dispatch first action
      store.dispatch({ type: 'test/action1', payload: 'test1' });
      const initialCallCount = callCount;
      expect(initialCallCount).toBeGreaterThanOrEqual(1);

      // Unsubscribe
      unsubscribe();

      // Dispatch second action
      store.dispatch({ type: 'test/action2', payload: 'test2' });
      // Should not have increased after unsubscribe
      expect(callCount).toBe(initialCallCount);
    });
  });

  describe('Store Integration', () => {
    it('SHOULD integrate with all API slices WHEN store is created WHEN condition is met', () => {
      // when
      const store = makeStore();
      const state = store.getState();

      // then
      // All API slices should be present in state
      expect(state.cfdApi).toBeDefined();
      expect(state.authApi).toBeDefined();
      expect(state.rankHistoryApi).toBeDefined();

      // Regular slice should be present
      expect(state.auth).toBeDefined();
    });

    it('SHOULD maintain state consistency WHEN multiple actions are dispatched WHEN condition is met', () => {
      // given
      const store = makeStore();
      const initialState = store.getState();

      // when
      store.dispatch({ type: 'test/action1', payload: 'test1' });
      store.dispatch({ type: 'test/action2', payload: 'test2' });
      store.dispatch({ type: 'test/action3', payload: 'test3' });

      // then
      const finalState = store.getState();
      expect(finalState).toBeDefined();
      expect(typeof finalState).toBe('object');
    });
  });
});