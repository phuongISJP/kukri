/**
 * Auth API Slice
 * RTK Query API for authentication operations
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiServiceBaseQuery } from '@/store/api/baseQuery';
import { AuthCredentials, AuthResponse, SuperSignInToken } from '@/types/auth';

/**
 * Auth API slice for authentication operations
 */
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    /**
     * Sign in with user credentials
     */
    signIn: builder.mutation<AuthResponse, AuthCredentials>({
      query: (credentials) => ({
        url: '/v1/auth/sign-in',
        method: 'POST',
        body: credentials,
      }),
    }),

    /**
     * Sign out
     */
    signOut: builder.mutation<void, void>({
      query: () => ({
        url: '/v1/auth/sign-out',
        method: 'POST',
      }),
    }),

    /**
     * Authenticate with ID and authorization token
     */
    authenticate: builder.mutation<AuthResponse, { id: string; authorization: string }>({
      query: ({ id, authorization }) => ({
        url: '/v1/auth/authenticate',
        method: 'POST',
        body: { id, authorization },
      }),
    }),

    /**
     * Super sign-in with encrypted token
     */
    superSignIn: builder.mutation<AuthResponse, { token: string; redirectUri?: string }>({
      query: ({ token, redirectUri }) => ({
        url: '/v1/auth/super-sign-in',
        method: 'POST',
        body: { token, redirectUri },
      }),
    }),
  }),
});

// Export hooks for usage in components
export const {
  useSignInMutation,
  useSignOutMutation,
  useAuthenticateMutation,
  useSuperSignInMutation,
} = authApi;
