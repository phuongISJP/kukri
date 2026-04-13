/**
 * Redux Store Configuration
 * Configures the Redux store with RTK Query middleware
 */

import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';

import { cfdApi } from './features/cfd/cfdApi';
import { authApi } from './features/auth/authApi';
import { rankHistoryApi } from './features/rankHistory/rankHistoryApi';
import { sessionApi } from './features/session/sessionApi';
import { permissionApi } from './features/permission/permissionApi';
import { refreshStatusApi } from './features/refreshStatus/refreshStatusApi';
import { postbackApi } from './features/postback/postbackApi';

import authReducer from './features/auth/authSlice';

/**
 * Configure Redux store with all reducers and middleware
 */
export const makeStore = () => {
  const store = configureStore({
    reducer: {
      [cfdApi.reducerPath]: cfdApi.reducer,
      [authApi.reducerPath]: authApi.reducer,
      [rankHistoryApi.reducerPath]: rankHistoryApi.reducer,
      [sessionApi.reducerPath]: sessionApi.reducer,
      [permissionApi.reducerPath]: permissionApi.reducer,
      [refreshStatusApi.reducerPath]: refreshStatusApi.reducer,
      [postbackApi.reducerPath]: postbackApi.reducer,

      auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        },
      })
        // Add RTK Query middleware
        .concat(cfdApi.middleware)
        .concat(authApi.middleware)
        .concat(rankHistoryApi.middleware)
        .concat(sessionApi.middleware)
        .concat(permissionApi.middleware)
        .concat(refreshStatusApi.middleware)
        .concat(postbackApi.middleware),
  });

  // Setup listeners for refetchOnFocus and refetchOnReconnect behaviors
  // DISABLED: To prevent automatic refetching, especially on errors
  // Individual queries control their own refetch behavior explicitly
  // setupListeners(store.dispatch);

  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
