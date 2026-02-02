/**
 * useRefreshStatus Hook Tests
 * Tests the refresh status hook wrapper around RTK Query
 */

import { renderHook } from '@testing-library/react';
import { useRefreshStatus } from '../useRefreshStatus';
import { useGetRefreshStatusQuery } from '@/store/features/refreshStatus/refreshStatusApi';
import {
  mockRefreshStatusData,
  mockRefreshStatusDataEmpty,
  mockRefreshStatusDataAllDone,
} from '@/components/refresh-status/__tests__/fixtures/refresh-status.fixture';

// Mock the RTK Query hook
jest.mock('@/store/features/refreshStatus/refreshStatusApi', () => ({
  useGetRefreshStatusQuery: jest.fn(),
}));

const mockUseGetRefreshStatusQuery = useGetRefreshStatusQuery as jest.MockedFunction<
  typeof useGetRefreshStatusQuery
>;

describe('useRefreshStatus', () => {
  // Reset mocks before each test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Loading State', () => {
    it('SHOULD return loading state initially WHEN query is loading', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: true,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.isLoading).toBe(true);
      expect(result.current.data).toBeUndefined();
      expect(result.current.isError).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });

  describe('Success State', () => {
    it('SHOULD return data on successful fetch WHEN query succeeds', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.isLoading).toBe(false);
      expect(result.current.data).toEqual(mockRefreshStatusData);
      expect(result.current.isError).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('SHOULD return all done data WHEN all statuses are complete', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: mockRefreshStatusDataAllDone,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.data).toEqual(mockRefreshStatusDataAllDone);
      expect(result.current.data?.summary.percentage).toBe(100);
    });
  });

  describe('Error State', () => {
    it('SHOULD return isError true WHEN query fails with error', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: { error: 'Failed to fetch refresh status data' },
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.isLoading).toBe(false);
      expect(result.current.data).toBeUndefined();
      expect(result.current.isError).toBe(true);
      expect(result.current.error).not.toBeNull();
    });

    it('SHOULD transform error to user-friendly message WHEN error has message', () => {
      // given
      const mockRefetch = jest.fn();
      const errorMessage = 'Network request failed';
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: { error: errorMessage },
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.error).toEqual({ message: errorMessage });
    });

    it('SHOULD return default error message WHEN error message is undefined', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: {}, // Error object without 'error' property
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.error).toEqual({ message: 'An error occurred' });
    });

    it('SHOULD return default error message WHEN error is empty object', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: {},
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.error?.message).toBe('An error occurred');
    });
  });

  describe('Refetch Function', () => {
    it('SHOULD return refetch function WHEN hook is called', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.refetch).toBe(mockRefetch);
      expect(typeof result.current.refetch).toBe('function');
    });

    it('SHOULD call RTK Query refetch WHEN refetch is invoked', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      const { result } = renderHook(() => useRefreshStatus());

      // when
      result.current.refetch();

      // then
      expect(mockRefetch).toHaveBeenCalledTimes(1);
    });
  });

  describe('Empty Data', () => {
    it('SHOULD handle empty data gracefully WHEN data arrays are empty', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: mockRefreshStatusDataEmpty,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.data).toEqual(mockRefreshStatusDataEmpty);
      expect(result.current.data?.conversionConfirmed).toHaveLength(0);
      expect(result.current.data?.conversionOccurred).toHaveLength(0);
      expect(result.current.data?.clickLog).toHaveLength(0);
      expect(result.current.data?.summary.total).toBe(0);
    });

    it('SHOULD handle undefined data WHEN query has not resolved', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.data).toBeUndefined();
      expect(result.current.isLoading).toBe(false);
      expect(result.current.isError).toBe(false);
    });
  });

  describe('Error Transformation Edge Cases', () => {
    it('SHOULD return null error WHEN no error exists', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.error).toBeNull();
    });

    it('SHOULD handle null error property WHEN error is null', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: false,
        error: null,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.error).toBeNull();
    });

    it('SHOULD preserve original error message WHEN error has custom message', () => {
      // given
      const mockRefetch = jest.fn();
      const customErrorMessage = 'Custom API error: Rate limit exceeded';
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: undefined,
        isLoading: false,
        isError: true,
        error: { error: customErrorMessage },
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current.error?.message).toBe(customErrorMessage);
    });
  });

  describe('Hook Return Value Structure', () => {
    it('SHOULD return all expected properties WHEN hook is called', () => {
      // given
      const mockRefetch = jest.fn();
      mockUseGetRefreshStatusQuery.mockReturnValue({
        data: mockRefreshStatusData,
        isLoading: false,
        isError: false,
        error: undefined,
        refetch: mockRefetch,
      } as any);

      // when
      const { result } = renderHook(() => useRefreshStatus());

      // then
      expect(result.current).toHaveProperty('data');
      expect(result.current).toHaveProperty('isLoading');
      expect(result.current).toHaveProperty('isError');
      expect(result.current).toHaveProperty('error');
      expect(result.current).toHaveProperty('refetch');
    });
  });
});
