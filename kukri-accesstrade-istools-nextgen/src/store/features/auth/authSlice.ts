/**
 * Auth Slice
 * Redux slice for authentication state management
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User, AuthResponse } from '@/types/auth';

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  accountId: null,
  userUid: null,
  secretKey: null,
  loading: false,
  error: null,
};

/**
 * Auth slice with reducers for managing authentication state
 */
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * Set loading state
     */
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    /**
     * Set error state
     */
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    /**
     * Set authentication credentials from sign-in response
     */
    setCredentials: (state, action: PayloadAction<AuthResponse>) => {
      state.isAuthenticated = true;
      state.accountId = action.payload.accountId;
      state.userUid = action.payload.userUid;
      state.secretKey = action.payload.secretKey;
      state.user = {
        accountId: action.payload.accountId,
        userUid: action.payload.userUid,
        email: action.payload.email,
      };
      state.loading = false;
      state.error = null;

      // Sync to localStorage and cookies
      if (typeof window !== 'undefined') {
        localStorage.setItem('accountId', action.payload.accountId);
        localStorage.setItem('userUid', action.payload.userUid);
        localStorage.setItem('secretKey', action.payload.secretKey);

        // Set cookies for middleware authentication
        document.cookie = `accountId=${action.payload.accountId}; path=/; max-age=86400`;
        document.cookie = `userUid=${action.payload.userUid}; path=/; max-age=86400`;
        document.cookie = `secretKey=${action.payload.secretKey}; path=/; max-age=86400`;
      }
    },

    /**
     * Update user information
     */
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },

    /**
     * Clear authentication state (sign out)
     */
    clearCredentials: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.accountId = null;
      state.userUid = null;
      state.secretKey = null;
      state.loading = false;
      state.error = null;

      // Clear localStorage and cookies
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accountId');
        localStorage.removeItem('userUid');
        localStorage.removeItem('secretKey');

        // Clear cookies
        document.cookie = 'accountId=; path=/; max-age=0';
        document.cookie = 'userUid=; path=/; max-age=0';
        document.cookie = 'secretKey=; path=/; max-age=0';
      }
    },

    /**
     * Restore authentication state from localStorage
     */
    restoreAuth: (state, action: PayloadAction<AuthResponse>) => {
      state.isAuthenticated = true;
      state.accountId = action.payload.accountId;
      state.userUid = action.payload.userUid;
      state.secretKey = action.payload.secretKey;
      state.user = {
        accountId: action.payload.accountId,
        userUid: action.payload.userUid,
        email: action.payload.email,
      };
    },
  },
});

export const {
  setLoading,
  setError,
  setCredentials,
  setUser,
  clearCredentials,
  restoreAuth,
} = authSlice.actions;

export default authSlice.reducer;
