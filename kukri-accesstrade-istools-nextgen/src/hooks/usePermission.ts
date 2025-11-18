'use client';

import {useMemo} from 'react';
import {
  useCheckPermissionQuery,
  useCheckMultiplePermissionsQuery,
  useCheckAllCountryAccessQuery,
} from '@/store/features/permission/permissionApi';

export interface UsePermissionReturn {
  hasPermission: boolean | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export interface UseMultiplePermissionsReturn {
  permissions: Record<string, boolean>;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

/**
 * Hook to check if the current user has a specific permission
 * Uses RTK Query for caching and state management
 * 
 * @param permissionName - The permission name to check (e.g., 'click_flood:read')
 * @param options - Options object
 * @param options.enabled - If false, permission check will not execute automatically (default: true)
 * @returns Object containing hasPermission status, loading state, error, and refetch function
 * 
 * @example
 * ```tsx
 * const { hasPermission, loading } = usePermission('click_flood:read');
 * 
 * if (loading) return <LoadingSpinner />;
 * if (!hasPermission) return <AccessDenied />;
 * return <ClickFloodDetection />;
 * ```
 */
export function usePermission(
  permissionName: string,
  options: { enabled?: boolean } = { enabled: true }
): UsePermissionReturn {
  // Memoize enabled option to prevent unnecessary re-renders
  const enabled = useMemo(() => options.enabled ?? true, [options.enabled]);

  // Use RTK Query hook with skip option
  const {
    data,
    isLoading,
    error: queryError,
    refetch,
  } = useCheckPermissionQuery(permissionName, {
    skip: !enabled || !permissionName,
  });

  // Transform RTK Query state to match the hook interface
  const hasPermission = data ?? null;
  const loading = isLoading;
  const error = queryError ? new Error('Permission check failed') : null;

  return {
    hasPermission,
    loading,
    error,
    refetch,
  };
}

/**
 * Hook to check multiple permissions at once
 * Uses RTK Query for caching and state management
 * 
 * @param permissionNames - Array of permission names to check
 * @param options - Options object
 * @param options.enabled - If false, permission check will not execute automatically (default: true)
 * @returns Object containing permissions status map, loading state, error, and refetch function
 * 
 * @example
 * ```tsx
 * const { permissions, loading } = useMultiplePermissions([
 *   'click_flood:read',
 *   'click_flood:write'
 * ]);
 * 
 * if (loading) return <LoadingSpinner />;
 * 
 * const canRead = permissions['click_flood:read'];
 * const canWrite = permissions['click_flood:write'];
 * ```
 */
export function useMultiplePermissions(
  permissionNames: string[],
  options: { enabled?: boolean } = { enabled: true }
): UseMultiplePermissionsReturn {
  // Memoize enabled option
  const enabled = useMemo(() => options.enabled ?? true, [options.enabled]);

  // Memoize permission names array for stable reference
  const memoizedPermissionNames = useMemo(() => permissionNames, [JSON.stringify(permissionNames)]);

  // Use RTK Query hook with skip option
  const {
    data,
    isLoading,
    error: queryError,
    refetch,
  } = useCheckMultiplePermissionsQuery(memoizedPermissionNames, {
    skip: !enabled || !memoizedPermissionNames || memoizedPermissionNames.length === 0,
  });

  // Transform RTK Query state to match the hook interface
  const permissions = data ?? {};
  const loading = isLoading;
  const error = queryError ? new Error('Permission check failed') : null;

  return {
    permissions,
    loading,
    error,
    refetch,
  };
}

/**
 * Hook to check if user has all country data access permission
 * Uses RTK Query for caching and state management
 * 
 * @param options - Options object
 * @param options.enabled - If false, permission check will not execute automatically (default: true)
 * @returns Object containing hasPermission status, loading state, error, and refetch function
 * 
 * @example
 * ```tsx
 * const { hasPermission, loading } = useAllCountryDataAccessPermission();
 * 
 * if (loading) return <LoadingSpinner />;
 * if (hasPermission) {
 *   // Show all country data
 * }
 * ```
 */
export function useAllCountryDataAccessPermission(
  options: { enabled?: boolean } = { enabled: true }
): UsePermissionReturn {
  // Memoize enabled option
  const enabled = useMemo(() => options.enabled ?? true, [options.enabled]);

  // Use RTK Query hook with skip option
  const {
    data,
    isLoading,
    error: queryError,
    refetch,
  } = useCheckAllCountryAccessQuery(undefined, {
    skip: !enabled,
  });

  // Transform RTK Query state to match the hook interface
  const hasPermission = data ?? null;
  const loading = isLoading;
  const error = queryError ? new Error('Permission check failed') : null;

  return {
    hasPermission,
    loading,
    error,
    refetch,
  };
}

export default usePermission;
