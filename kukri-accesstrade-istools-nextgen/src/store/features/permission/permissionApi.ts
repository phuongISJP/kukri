/**
 * Permission API Slice
 * RTK Query API for checking user permissions with caching
 */

import { createApi } from '@reduxjs/toolkit/query/react';
import { apiServiceBaseQuery } from '@/store/api/baseQuery';

/**
 * Permission API slice for checking user permissions
 * Implements caching to reduce redundant permission checks
 */
export const permissionApi = createApi({
  reducerPath: 'permissionApi',
  baseQuery: apiServiceBaseQuery,
  tagTypes: ['Permission'],
  endpoints: (builder) => ({
    /**
     * Check if the current user has a specific permission
     * @param permissionName - The permission name to check (e.g., 'click_flood:read', 'click_flood:write')
     * @returns boolean - True if user has permission, false otherwise
     * 
     * @example
     * ```typescript
     * const { data: hasPermission, isLoading } = useCheckPermissionQuery('click_flood:read');
     * ```
     */
    checkPermission: builder.query<boolean, string>({
      query: (permissionName) => ({
        url: `/v1/staff/permission/check/${permissionName}`,
        method: 'GET',
      }),
      transformResponse: (response: boolean | { data: boolean }) => {
        // Handle both direct boolean response and wrapped response structure
        if (typeof response === 'boolean') {
          return response;
        }
        return response.data ?? false;
      },
      transformErrorResponse: (error) => {
        console.error('Permission check failed:', error);
        return false;
      },
      // Cache permissions for 5 minutes to reduce API calls
      keepUnusedDataFor: 300,
      providesTags: (result, error, permissionName) => [
        { type: 'Permission', id: permissionName },
      ],
    }),

    /**
     * Check multiple permissions at once
     * This is a custom implementation that uses parallel queries
     * @param permissionNames - Array of permission names to check
     * @returns Record<string, boolean> - Object mapping permission names to their status
     * 
     * Note: While RTK Query doesn't natively support batch queries with dynamic parameters,
     * this implementation uses Promise.all with individual queries for better caching.
     * Each permission result is cached independently.
     */
    checkMultiplePermissions: builder.query<Record<string, boolean>, string[]>({
      async queryFn(permissionNames, _queryApi, _extraOptions, fetchWithBQ) {
        try {
          // Fetch all permissions in parallel
          const results = await Promise.all(
            permissionNames.map(async (name) => {
              const result = await fetchWithBQ({
                url: `/v1/staff/permission/check/${name}`,
                method: 'GET',
              });

              if (result.error) {
                console.error(`Permission check failed for ${name}:`, result.error);
                return { name, hasPermission: false };
              }

              const data = result.data as boolean | { data: boolean };
              const hasPermission = typeof data === 'boolean' ? data : (data.data ?? false);
              return { name, hasPermission };
            })
          );

          // Convert array to object
          const permissionsMap = results.reduce((acc, { name, hasPermission }) => {
            acc[name] = hasPermission;
            return acc;
          }, {} as Record<string, boolean>);

          return { data: permissionsMap };
        } catch (error) {
          console.error('Multiple permission check failed:', error);
          // Return all false on error
          const permissionsMap = permissionNames.reduce((acc, name) => {
            acc[name] = false;
            return acc;
          }, {} as Record<string, boolean>);
          return { data: permissionsMap };
        }
      },
      // Cache for 5 minutes
      keepUnusedDataFor: 300,
    }),

    /**
     * Check if user has all country data access permission
     * @returns boolean - True if user has access to all country data
     * 
     * @example
     * ```typescript
     * const { data: hasAccess, isLoading } = useCheckAllCountryAccessQuery();
     * ```
     */
    checkAllCountryAccess: builder.query<boolean, void>({
      query: () => ({
        url: '/v1/staff/permission/is-all-country-data-access-permitted',
        method: 'GET',
      }),
      transformResponse: (response: boolean | { data: boolean }) => {
        if (typeof response === 'boolean') {
          return response;
        }
        return response.data ?? false;
      },
      transformErrorResponse: (error) => {
        console.error('All country access check failed:', error);
        return false;
      },
      // Cache for 5 minutes
      keepUnusedDataFor: 300,
      providesTags: [{ type: 'Permission', id: 'ALL_COUNTRY_ACCESS' }],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useCheckPermissionQuery,
  useCheckMultiplePermissionsQuery,
  useCheckAllCountryAccessQuery,
  useLazyCheckPermissionQuery,
  useLazyCheckMultiplePermissionsQuery,
  useLazyCheckAllCountryAccessQuery,
} = permissionApi;

// Export the reducer to be included in the store
export default permissionApi.reducer;
