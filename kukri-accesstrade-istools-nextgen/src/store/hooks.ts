/**
 * Typed Redux Hooks
 * Pre-typed versions of useDispatch and useSelector for type safety
 */

import { useDispatch, useSelector, useStore } from 'react-redux';
import type { AppDispatch, AppStore, RootState } from './index';

/**
 * Use throughout the app instead of plain `useDispatch` for proper typing
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * Use throughout the app instead of plain `useSelector` for proper typing
 */
export const useAppSelector = useSelector.withTypes<RootState>();

/**
 * Use throughout the app instead of plain `useStore` for proper typing
 */
export const useAppStore = useStore.withTypes<AppStore>();
