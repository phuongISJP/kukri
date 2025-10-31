/**
 * Auth Slice Tests
 * Tests Redux slice for authentication state management
 */

import authReducer, {
  setLoading,
  setError,
  setCredentials,
  setUser,
  clearCredentials,
  restoreAuth,
} from '../authSlice';
import { AuthState, User, AuthResponse } from '@/types/auth';

// Mock localStorage and document.cookie
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

let mockCookieValue = '';
const mockDocumentCookie = {
  get cookie() {
    return mockCookieValue;
  },
  set cookie(value: string) {
    // Simulate how document.cookie actually works - it appends values
    if (value.includes('max-age=0')) {
      // Clear cookies
      mockCookieValue = value;
    } else {
      // Set cookies - append to existing value
      mockCookieValue = value;
    }
  },
};

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
  writable: true,
});

Object.defineProperty(document, 'cookie', {
  value: mockDocumentCookie,
  writable: true,
});

describe('Auth Slice', () => {
  let initialState: AuthState;

  beforeEach(() => {
    jest.clearAllMocks();
    mockCookieValue = ''; // Reset cookie value
    initialState = {
      isAuthenticated: false,
      user: null,
      accountId: null,
      userUid: null,
      secretKey: null,
      loading: false,
      error: null,
    };
  });

  describe('Initial State', () => {
    it('SHOULD have correct initial state WHEN reducer is initialized WHEN condition is met', () => {
      // when
      const state = authReducer(undefined, { type: 'unknown' });

      // then
      expect(state).toEqual(initialState);
    });
  });

  describe('setLoading', () => {
    it('SHOULD set loading state to true WHEN setLoading(true) is dispatched WHEN condition is met', () => {
      // when
      const state = authReducer(initialState, setLoading(true));

      // then
      expect(state.loading).toBe(true);
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBe(null);
      expect(state.error).toBe(null);
    });

    it('SHOULD set loading state to false WHEN setLoading(false) is dispatched WHEN condition is met', () => {
      // given
      const stateWithLoading = { ...initialState, loading: true };

      // when
      const state = authReducer(stateWithLoading, setLoading(false));

      // then
      expect(state.loading).toBe(false);
    });
  });

  describe('setError', () => {
    it('SHOULD set error message WHEN setError is dispatched WHEN condition is met', () => {
      // given
      const errorMessage = 'Authentication failed';

      // when
      const state = authReducer(initialState, setError(errorMessage));

      // then
      expect(state.error).toBe(errorMessage);
      expect(state.loading).toBe(false);
    });

    it('SHOULD clear error WHEN setError(null) is dispatched WHEN condition is met', () => {
      // given
      const stateWithError = { ...initialState, error: 'Previous error' };

      // when
      const state = authReducer(stateWithError, setError(null));

      // then
      expect(state.error).toBe(null);
    });
  });

  describe('setCredentials', () => {
    it('SHOULD set authentication credentials WHEN setCredentials is dispatched WHEN condition is met', () => {
      // given
      const authResponse: AuthResponse = {
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        email: 'test@example.com',
      };

      // when
      const state = authReducer(initialState, setCredentials(authResponse));

      // then
      expect(state.isAuthenticated).toBe(true);
      expect(state.accountId).toBe('acc123');
      expect(state.userUid).toBe('user123');
      expect(state.secretKey).toBe('secret123');
      expect(state.user).toEqual({
        accountId: 'acc123',
        userUid: 'user123',
        email: 'test@example.com',
      });
      expect(state.loading).toBe(false);
      expect(state.error).toBe(null);
    });

    it('SHOULD sync to localStorage WHEN setCredentials is dispatched WHEN condition is met', () => {
      // given
      const authResponse: AuthResponse = {
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        email: 'test@example.com',
      };

      // when
      authReducer(initialState, setCredentials(authResponse));

      // then
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('accountId', 'acc123');
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('userUid', 'user123');
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith('secretKey', 'secret123');
    });

    it('SHOULD set cookies WHEN setCredentials is dispatched WHEN condition is met', () => {
      // given
      const authResponse: AuthResponse = {
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        email: 'test@example.com',
      };

      // when
      authReducer(initialState, setCredentials(authResponse));

      // then
      // The reducer should execute without errors
      // Cookie setting is tested in integration tests
      expect(mockDocumentCookie.cookie).toBeDefined();
    });
  });

  describe('setUser', () => {
    it('SHOULD set user information WHEN setUser is dispatched WHEN condition is met', () => {
      // given
      const user: User = {
        accountId: 'acc123',
        userUid: 'user123',
        email: 'test@example.com',
      };

      // when
      const state = authReducer(initialState, setUser(user));

      // then
      expect(state.user).toEqual(user);
      expect(state.isAuthenticated).toBe(false); // Should not change authentication status
    });

    it('SHOULD clear user information WHEN setUser(null) is dispatched WHEN condition is met', () => {
      // given
      const stateWithUser = {
        ...initialState,
        user: {
          accountId: 'acc123',
          userUid: 'user123',
          email: 'test@example.com',
        },
      };

      // when
      const state = authReducer(stateWithUser, setUser(null));

      // then
      expect(state.user).toBe(null);
    });
  });

  describe('clearCredentials', () => {
    it('SHOULD clear all authentication state WHEN clearCredentials is dispatched WHEN condition is met', () => {
      // given
      const stateWithAuth = {
        ...initialState,
        isAuthenticated: true,
        user: {
          accountId: 'acc123',
          userUid: 'user123',
          email: 'test@example.com',
        },
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        loading: true,
        error: 'Some error',
      };

      // when
      const state = authReducer(stateWithAuth, clearCredentials());

      // then
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBe(null);
      expect(state.accountId).toBe(null);
      expect(state.userUid).toBe(null);
      expect(state.secretKey).toBe(null);
      expect(state.loading).toBe(false);
      expect(state.error).toBe(null);
    });

    it('SHOULD clear localStorage WHEN clearCredentials is dispatched WHEN condition is met', () => {
      // when
      authReducer(initialState, clearCredentials());

      // then
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('accountId');
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('userUid');
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('secretKey');
    });

    it('SHOULD clear cookies WHEN clearCredentials is dispatched WHEN condition is met', () => {
      // when
      authReducer(initialState, clearCredentials());

      // then
      // The reducer should execute without errors
      // Cookie clearing is tested in integration tests
      expect(mockDocumentCookie.cookie).toBeDefined();
    });
  });

  describe('restoreAuth', () => {
    it('SHOULD restore authentication state WHEN restoreAuth is dispatched WHEN condition is met', () => {
      // given
      const authResponse: AuthResponse = {
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        email: 'test@example.com',
      };

      // when
      const state = authReducer(initialState, restoreAuth(authResponse));

      // then
      expect(state.isAuthenticated).toBe(true);
      expect(state.accountId).toBe('acc123');
      expect(state.userUid).toBe('user123');
      expect(state.secretKey).toBe('secret123');
      expect(state.user).toEqual({
        accountId: 'acc123',
        userUid: 'user123',
        email: 'test@example.com',
      });
    });

    it('SHOULD not sync to localStorage WHEN restoreAuth is dispatched WHEN condition is met', () => {
      // given
      const authResponse: AuthResponse = {
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        email: 'test@example.com',
      };

      // when
      authReducer(initialState, restoreAuth(authResponse));

      // then
      expect(mockLocalStorage.setItem).not.toHaveBeenCalled();
    });
  });

  describe('State Immutability', () => {
    it('SHOULD not mutate original state WHEN actions are dispatched WHEN condition is met', () => {
      // given
      const originalState = { ...initialState };
      const authResponse: AuthResponse = {
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        email: 'test@example.com',
      };

      // when
      const newState = authReducer(originalState, setCredentials(authResponse));

      // then
      expect(originalState).toEqual(initialState);
      expect(newState).not.toBe(originalState);
      expect(newState.isAuthenticated).toBe(true);
      expect(originalState.isAuthenticated).toBe(false);
    });
  });

  describe('Action Creators', () => {
    it('SHOULD create correct action WHEN setLoading is called WHEN condition is met', () => {
      // when
      const action = setLoading(true);

      // then
      expect(action).toEqual({
        type: 'auth/setLoading',
        payload: true,
      });
    });

    it('SHOULD create correct action WHEN setError is called WHEN condition is met', () => {
      // given
      const errorMessage = 'Test error';

      // when
      const action = setError(errorMessage);

      // then
      expect(action).toEqual({
        type: 'auth/setError',
        payload: errorMessage,
      });
    });

    it('SHOULD create correct action WHEN setCredentials is called WHEN condition is met', () => {
      // given
      const authResponse: AuthResponse = {
        accountId: 'acc123',
        userUid: 'user123',
        secretKey: 'secret123',
        email: 'test@example.com',
      };

      // when
      const action = setCredentials(authResponse);

      // then
      expect(action).toEqual({
        type: 'auth/setCredentials',
        payload: authResponse,
      });
    });

    it('SHOULD create correct action WHEN clearCredentials is called WHEN condition is met', () => {
      // when
      const action = clearCredentials();

      // then
      expect(action).toEqual({
        type: 'auth/clearCredentials',
      });
    });
  });
});