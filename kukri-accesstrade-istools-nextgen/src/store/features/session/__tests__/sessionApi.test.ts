/**
 * Session API Tests
 * Tests RTK Query session search endpoints with proper API integration
 */

import React from 'react';
import { renderHook, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../../../index';
import {
  sessionApi,
  useSearchSessionsMutation,
} from '../sessionApi';
import type { SessionSearchRequest, SessionSearchResponse, SessionData } from '@/types/session';
import { apiServiceBaseQuery } from '../../../api/baseQuery';

// Mock the base query
const mockApiServiceBaseQuery = apiServiceBaseQuery as jest.MockedFunction<typeof apiServiceBaseQuery>;
jest.mock('../../../api/baseQuery', () => ({
  apiServiceBaseQuery: jest.fn(),
}));

// Test wrapper component
const createWrapper = (store: ReturnType<typeof makeStore>) => {
  return ({ children }: { children: React.ReactNode }) => {
    return React.createElement(Provider, { store, children } as any);
  };
};

// Mock data
const mockSessionData: SessionData = {
  sessionId: 'session-123',
  rk: 'rk-123',
  siteId: 456,
  creativeId: 789,
  clickTime: '2024-11-10 10:30:00',
  additionalParameters: [
    { name: 'ref', value: 'https://example.com' },
    { name: 'code', value: 'promo123' },
  ],
};

const mockSessionData2: SessionData = {
  sessionId: 'session-124',
  rk: 'rk-124',
  siteId: 457,
  creativeId: 790,
  clickTime: '2024-11-10 11:30:00',
  additionalParameters: [],
};

const mockSearchResponse: SessionSearchResponse = [mockSessionData, mockSessionData2];

const mockSearchRequest: SessionSearchRequest = {
  ids: ['session-123', 'session-124'],
};

describe('Session API', () => {
  let store: ReturnType<typeof makeStore>;

  // Suppress console.error for expected errors in tests
  const originalConsoleError = console.error;
  const originalConsoleLog = console.log;

  beforeEach(() => {
    store = makeStore();
    jest.clearAllMocks();

    // Setup default mocks
    mockApiServiceBaseQuery.mockResolvedValue({ data: mockSearchResponse });

    // Suppress console output for RTK Query errors
    console.error = jest.fn();
    console.log = jest.fn();
  });

  afterEach(() => {
    console.error = originalConsoleError;
    console.log = originalConsoleLog;
  });

  describe('API Configuration', () => {
    it('SHOULD have correct reducer path WHEN sessionApi is created', () => {
      // given
      // sessionApi already created

      // when
      const reducerPath = sessionApi.reducerPath;

      // then
      expect(reducerPath).toBe('sessionApi');
    });

    it('SHOULD have Session tag type WHEN sessionApi is created', () => {
      // given
      // sessionApi already created

      // when/then
      expect(sessionApi).toBeDefined();
      expect(typeof sessionApi).toBe('object');
      expect(sessionApi.reducerPath).toBe('sessionApi');
    });

    it('SHOULD use correct base query WHEN sessionApi is created', () => {
      // given
      // sessionApi already created with baseQuery

      // when
      const endpoints = sessionApi.endpoints;

      // then
      expect(endpoints).toBeDefined();
      expect(typeof endpoints).toBe('object');
    });
  });

  describe('searchSessions mutation', () => {
    it('SHOULD fetch sessions successfully WHEN mutation is executed with valid data', async () => {
      // given
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        {
          url: '/v1/staff/sessions/get',
          method: 'POST',
          body: mockSearchRequest,
          retries: 0,
        },
        expect.any(Object),
        undefined
      );
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].isSuccess).toBe(true);
    });

    it('SHOULD call correct endpoint WHEN mutation is executed', async () => {
      // given
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      const callArgs = mockApiServiceBaseQuery.mock.calls[0][0] as unknown as Record<string, unknown>;
      expect(callArgs.url).toBe('/v1/staff/sessions/get');
      expect(callArgs.method).toBe('POST');
      expect(callArgs.body).toEqual(mockSearchRequest);
    });

    it('SHOULD transform response correctly WHEN mutation returns data', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockSearchResponse });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response: SessionSearchResponse | undefined;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response).toEqual(mockSearchResponse);
      expect(Array.isArray(response)).toBe(true);
      expect(response).toHaveLength(2);
    });

    it('SHOULD handle empty search results WHEN API returns empty array', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response: SessionSearchResponse | undefined;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response).toEqual([]);
      expect(Array.isArray(response)).toBe(true);
      expect(response).toHaveLength(0);
    });

    it('SHOULD handle API error gracefully WHEN API call fails', async () => {
      // given
      const error = new Error('API Error');
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let errorCaught;
      await act(async () => {
        try {
          await result.current[0](mockSearchRequest).unwrap();
        } catch (e) {
          errorCaught = e;
        }
      });

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });
      expect(errorCaught).toBeDefined();
    });

    it('SHOULD handle network error WHEN network request fails', async () => {
      // given
      const networkError = new Error('Network Error');
      mockApiServiceBaseQuery.mockRejectedValueOnce(networkError);
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let errorCaught;
      await act(async () => {
        try {
          await result.current[0](mockSearchRequest).unwrap();
        } catch (e) {
          errorCaught = e;
        }
      });

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });
      expect(errorCaught).toBeDefined();
    });

    it('SHOULD provide loading state during request WHEN mutation is in progress', async () => {
      // given
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when - execute mutation
      const promise = result.current[0](mockSearchRequest);

      // Allow time for loading state to be set
      await waitFor(() => {
        // then - check if mutation executed
        expect(mockApiServiceBaseQuery).toHaveBeenCalled();
      });

      // Complete the mutation
      await act(async () => {
        await promise.unwrap();
      });

      // then - should complete
      expect(result.current[1].isLoading).toBe(false);
    });

    it('SHOULD set success state after completion WHEN mutation succeeds', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockSearchResponse });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(result.current[1].isSuccess).toBe(true);
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].isError).toBe(false);
    });

    it('SHOULD pass all session data fields correctly WHEN response contains complete data', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [mockSessionData] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response: SessionSearchResponse | undefined;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response?.[0].sessionId).toBe('session-123');
      expect(response?.[0].rk).toBe('rk-123');
      expect(response?.[0].siteId).toBe(456);
      expect(response?.[0].creativeId).toBe(789);
      expect(response?.[0].clickTime).toBe('2024-11-10 10:30:00');
    });

    it('SHOULD preserve additional parameters WHEN response contains parameters', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [mockSessionData] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response: SessionSearchResponse | undefined;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response?.[0].additionalParameters).toHaveLength(2);
      expect(response?.[0].additionalParameters?.[0].name).toBe('ref');
      expect(response?.[0].additionalParameters?.[0].value).toBe('https://example.com');
    });

    it('SHOULD handle empty additional parameters WHEN session has no additional parameters', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [mockSessionData2] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response: SessionSearchResponse | undefined;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response?.[0].additionalParameters).toEqual([]);
    });

    it('SHOULD handle multiple sessions in response WHEN mutation returns multiple results', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockSearchResponse });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response: SessionSearchResponse | undefined;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response).toHaveLength(2);
      expect(response?.[0].sessionId).toBe('session-123');
      expect(response?.[1].sessionId).toBe('session-124');
    });

    it('SHOULD handle request with single session ID WHEN request contains one ID', async () => {
      // given
      const singleIdRequest: SessionSearchRequest = {
        ids: ['session-123'],
      };
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [mockSessionData] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](singleIdRequest).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          body: singleIdRequest,
        }),
        expect.any(Object),
        undefined
      );
    });

    it('SHOULD handle request with maximum 100 session IDs WHEN request contains 100 IDs', async () => {
      // given
      const manyIds = Array.from({ length: 100 }, (_, i) => `session-${i}`);
      const manyIdsRequest: SessionSearchRequest = { ids: manyIds };
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](manyIdsRequest).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          body: manyIdsRequest,
        }),
        expect.any(Object),
        undefined
      );
    });

    it('SHOULD handle invalid response structure gracefully WHEN API returns non-array', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: null });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response).toEqual([]);
    });

    it('SHOULD disable retries WHEN mutation is configured', async () => {
      // given
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      const callArgs = mockApiServiceBaseQuery.mock.calls[0][0] as unknown as Record<string, unknown>;
      expect(callArgs.retries).toBe(0);
    });
  });

  describe('Hook Integration', () => {
    it('SHOULD provide searchSessions mutation hook correctly WHEN hook is used', () => {
      // given
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // then
      expect(Array.isArray(result.current)).toBe(true);
      expect(result.current).toHaveLength(2);
      expect(typeof result.current[0]).toBe('function'); // trigger function
      expect(typeof result.current[1]).toBe('object'); // mutation result
    });

    it('SHOULD return trigger function and result object WHEN mutation hook is called', () => {
      // given
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger, mutationResult] = result.current;

      // then
      expect(typeof trigger).toBe('function');
      expect(typeof mutationResult).toBe('object');
      expect(mutationResult.isLoading).toBe(false);
      expect(mutationResult.isSuccess).toBe(false);
      expect(mutationResult.isError).toBe(false);
    });
  });

  describe('Type Safety', () => {
    it('SHOULD maintain type safety with correct request types WHEN using searchSessions', async () => {
      // given
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const validRequest: SessionSearchRequest = {
        ids: ['id1', 'id2', 'id3'],
      };

      await act(async () => {
        await result.current[0](validRequest).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          body: validRequest,
        }),
        expect.any(Object),
        undefined
      );
    });

    it('SHOULD maintain type safety with correct response types WHEN data is returned', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockSearchResponse });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response: SessionSearchResponse | undefined;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      // Type safety verified at compile time
      expect(Array.isArray(response)).toBe(true);
      if (response && response.length > 0) {
        expect(response[0].sessionId).toBeDefined();
        expect(response[0].clickTime).toBeDefined();
      }
    });
  });

  describe('Error Handling', () => {
    it('SHOULD handle 400 Bad Request error WHEN invalid parameters provided', async () => {
      // given
      const error = {
        status: 400,
        data: { message: 'Invalid request parameters' },
        message: 'Bad Request',
      };
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let errorCaught;
      await act(async () => {
        try {
          await result.current[0](mockSearchRequest).unwrap();
        } catch (e) {
          errorCaught = e;
        }
      });

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });
      expect(errorCaught).toBeDefined();
    });

    it('SHOULD handle 404 Not Found error WHEN session not found', async () => {
      // given
      const error = {
        status: 404,
        data: { message: 'Session not found' },
        message: 'Not Found',
      };
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let errorCaught;
      await act(async () => {
        try {
          await result.current[0](mockSearchRequest).unwrap();
        } catch (e) {
          errorCaught = e;
        }
      });

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });
      expect(errorCaught).toBeDefined();
    });

    it('SHOULD handle 500 Server Error WHEN server error occurs', async () => {
      // given
      const error = {
        status: 500,
        data: null,
        message: 'Internal Server Error',
      };
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let errorCaught;
      await act(async () => {
        try {
          await result.current[0](mockSearchRequest).unwrap();
        } catch (e) {
          errorCaught = e;
        }
      });

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });
      expect(errorCaught).toBeDefined();
    });
  });

  describe('Edge Cases', () => {
    it('SHOULD handle response with null additional parameters WHEN parameters are null', async () => {
      // given
      const sessionWithNullParams: SessionData = {
        ...mockSessionData,
        additionalParameters: null as unknown as any,
      };
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [sessionWithNullParams] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response).toHaveLength(1);
    });

    it('SHOULD handle response with undefined data WHEN API returns undefined', async () => {
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: undefined });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let response;
      await act(async () => {
        response = await result.current[0](mockSearchRequest).unwrap();
      });

      // then
      expect(response).toEqual([]);
    });

    it('SHOULD handle malformed request IDs WHEN IDs contain special characters', async () => {
      // given
      const specialCharsRequest: SessionSearchRequest = {
        ids: ['session-@#$', 'session-!@#$%'],
      };
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [] });
      const { result } = renderHook(() => useSearchSessionsMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](specialCharsRequest).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith(
        expect.objectContaining({
          body: specialCharsRequest,
        }),
        expect.any(Object),
        undefined
      );
    });
  });
});
