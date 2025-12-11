/**
 * Permission API Tests
 * Tests RTK Query permission endpoints with proper API integration
 */

import React from 'react';
import { renderHook, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../../../index';
import {
    permissionApi,
    useCheckPermissionQuery,
    useCheckMultiplePermissionsQuery,
    useCheckAllCountryAccessQuery
} from '../permissionApi';
import { apiServiceBaseQuery } from '../../../api/baseQuery';

// Mock the base query
const mockApiServiceBaseQuery = apiServiceBaseQuery as unknown as jest.Mock;
jest.mock('../../../api/baseQuery', () => ({
    apiServiceBaseQuery: jest.fn(),
}));

// Test wrapper component
const createWrapper = (store: ReturnType<typeof makeStore>) => {
    return ({ children }: { children: React.ReactNode }) => {
        return React.createElement(Provider, { store, children });
    };
};

describe('Permission API', () => {
    let store: ReturnType<typeof makeStore>;

    // Suppress console.error
    const originalConsoleError = console.error;

    beforeEach(() => {
        store = makeStore();
        jest.clearAllMocks();
        console.error = jest.fn();
        // Default mock response for baseQuery
        mockApiServiceBaseQuery.mockResolvedValue({ data: true });
    });

    afterEach(() => {
        console.error = originalConsoleError;
    });

    describe('checkPermission', () => {
        it('SHOULD call correct endpoint WHEN boolean response is received', async () => {
            // given
            const permissionName = 'test:permission';
            mockApiServiceBaseQuery.mockResolvedValueOnce({ data: true });
            const { result } = renderHook(() => useCheckPermissionQuery(permissionName), {
                wrapper: createWrapper(store),
            });

            // then
            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
                expect.objectContaining({
                    url: `/v1/staff/permission/check/${permissionName}`,
                    method: 'GET',
                }),
                expect.any(Object),
                undefined
            );
            expect(result.current.data).toBe(true);
        });

        it('SHOULD parse data correctly WHEN response is wrapped', async () => {
            // given
            const permissionName = 'test:permission';
            mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { data: true } });
            const { result } = renderHook(() => useCheckPermissionQuery(permissionName), {
                wrapper: createWrapper(store),
            });

            // then
            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data).toBe(true);
        });

        it('SHOULD return error WHEN API call fails', async () => {
            // given
            const permissionName = 'test:permission';
            mockApiServiceBaseQuery.mockResolvedValueOnce({ error: { status: 500, data: 'Error' } });
            const { result } = renderHook(() => useCheckPermissionQuery(permissionName), {
                wrapper: createWrapper(store),
            });

            // then
            await waitFor(() => {
                // When error happens, the transformer normally returns false as data?
                // Wait, transformErrorResponse returns false... but RTK Query puts that in `error`??
                // actually `transformErrorResponse` transforms the *error* object.
                // It does NOT change the result to success=true, data=false.
                // It makes `isError`=true, and `error`=false.
                expect(result.current.isError).toBe(true);
                expect(result.current.error).toBe(false);
            }, { timeout: 2000 });
        });
    });

    describe('checkAllCountryAccess', () => {
        it('SHOULD call correct endpoint WHEN checking all country access', async () => {
            // given
            mockApiServiceBaseQuery.mockResolvedValueOnce({ data: true });
            const { result } = renderHook(() => useCheckAllCountryAccessQuery(), {
                wrapper: createWrapper(store),
            });

            // then
            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
                expect.objectContaining({
                    url: '/v1/staff/permission/is-all-country-data-access-permitted',
                    method: 'GET',
                }),
                expect.any(Object),
                undefined
            );
        });
    });

    // Note: checkMultiplePermissions uses queryFn, which bypasses baseQuery for the *main* call 
    // but uses fetchWithBQ (which we mocked in the previous test attempt). 
    // However, here we are mocking `apiServiceBaseQuery`. 
    // In `queryFn` implementation: `permissionApi.ts:62`: `queryFn(..., fetchWithBQ)`
    // `fetchWithBQ` is passed by RTK Query. It uses `baseQuery` internally.
    // So validation should checking if `baseQuery` was called multiple times.

    describe('checkMultiplePermissions', () => {
        it('SHOULD handle partial failures WHEN one permission check fails', async () => {
            // given
            const permissions = ['perm1', 'perm2'];
            mockApiServiceBaseQuery.mockImplementation(async (args) => {
                const url = args.url as string;
                if (url.includes('perm1')) return { data: true };
                if (url.includes('perm2')) return { error: { status: 500 } };
                return { data: false };
            });

            const { result } = renderHook(() => useCheckMultiplePermissionsQuery(permissions), {
                wrapper: createWrapper(store),
            });

            // then
            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data).toEqual({
                perm1: true,
                perm2: false,
            });
        });

        it('SHOULD handle catastrophic failure WHEN queryFn throws', async () => {
            // given
            const permissions = ['perm1'];
            // Mock implementation to throw
            mockApiServiceBaseQuery.mockImplementation(async () => {
                throw new Error('Catastrophic failure');
            });

            const { result } = renderHook(() => useCheckMultiplePermissionsQuery(permissions), {
                wrapper: createWrapper(store),
            });

            // then
            // When queryFn throws, RTK Query handles it.
            // But my queryFn has a try/catch block that returns data: { map -> false } on error.
            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(result.current.data).toEqual({
                perm1: false,
            });
        });

        it('SHOULD call endpoints for each permission WHEN multiple permissions are checked', async () => {
            // given
            const permissions = ['perm1', 'perm2'];
            // Mock responses for each call
            mockApiServiceBaseQuery.mockImplementation(async (args) => {
                const url = args.url as string; // cast to string
                if (url.includes('perm1')) return { data: true };
                if (url.includes('perm2')) return { data: { data: false } };
                return { data: false };
            });

            const { result } = renderHook(() => useCheckMultiplePermissionsQuery(permissions), {
                wrapper: createWrapper(store),
            });

            // then
            await waitFor(() => {
                expect(result.current.isSuccess).toBe(true);
            });

            expect(mockApiServiceBaseQuery).toHaveBeenCalledTimes(2);
            expect(result.current.data).toEqual({
                perm1: true,
                perm2: false,
            });
        });
    });

});
