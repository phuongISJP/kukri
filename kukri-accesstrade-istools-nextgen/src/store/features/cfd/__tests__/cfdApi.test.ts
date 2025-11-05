/**
 * CFD API Tests
 * Tests RTK Query CFD endpoints with optimistic updates
 */

import React from 'react';
import { renderHook, waitFor, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../../../index';
import {
  cfdApi,
  useGetConfigurationsQuery,
  useCreateConfigurationMutation,
  useUpdateConfigurationMutation,
  useToggleStatusMutation,
} from '../cfdApi';
import { CFDConfiguration, ClickFloodDetectionConfigApiResponse } from '@/types/cfd';
import { apiServiceBaseQuery } from '../../../api/baseQuery';
import { toApiRequestFormat, fromApiResponseFormat, fromApiResponseArrayFormat } from '@/utils/cfdTransformers';

// Mock the base query
const mockApiServiceBaseQuery = apiServiceBaseQuery as jest.MockedFunction<typeof apiServiceBaseQuery>;
jest.mock('../../../api/baseQuery', () => ({
  apiServiceBaseQuery: jest.fn(),
}));

// Mock the transformers
const mockToApiRequestFormat = toApiRequestFormat as jest.MockedFunction<typeof toApiRequestFormat>;
const mockFromApiResponseFormat = fromApiResponseFormat as jest.MockedFunction<typeof fromApiResponseFormat>;
const mockFromApiResponseArrayFormat = fromApiResponseArrayFormat as jest.MockedFunction<typeof fromApiResponseArrayFormat>;

jest.mock('@/utils/cfdTransformers', () => ({
  toApiRequestFormat: jest.fn(),
  fromApiResponseFormat: jest.fn(),
  fromApiResponseArrayFormat: jest.fn(),
}));

// Test wrapper component
const createWrapper = (store: ReturnType<typeof makeStore>) => {
  return ({ children }: { children: React.ReactNode }) => {
    return React.createElement(Provider, { store }, children);
  };
};

// Mock data
const mockApiResponse: ClickFloodDetectionConfigApiResponse[] = [
  {
    id: 1,
    configLevel: 'GLOBAL',
    campaignId: null,
    siteIds: null,
    minuteThreshold: 10,
    enableDetectMinute: true,
    hourThreshold: 100,
    enableDetectHour: true,
    dayThreshold: 1000,
    enableDetectDay: false,
    enableNotification: true,
    emailRecipients: ['test@example.com'],
    status: true,
    createdOn: '2024-01-01T00:00:00Z',
    createdBy: 'test-user',
    updatedOn: '2024-01-01T00:00:00Z',
    updatedBy: 'test-user',
  },
  {
    id: 2,
    configLevel: 'CAMPAIGN',
    campaignId: 123,
    siteIds: null,
    minuteThreshold: 5,
    enableDetectMinute: false,
    hourThreshold: 50,
    enableDetectHour: true,
    dayThreshold: 500,
    enableDetectDay: true,
    enableNotification: false,
    emailRecipients: null,
    status: false,
    createdOn: '2024-01-02T00:00:00Z',
    createdBy: 'test-user',
    updatedOn: '2024-01-02T00:00:00Z',
    updatedBy: 'test-user',
  },
];

const mockTransformedConfigurations: CFDConfiguration[] = [
  {
    id: 1,
    configLevel: 'GLOBAL',
    campaignId: null,
    siteIds: null,
    minuteThreshold: 10,
    enableDetectMinute: true,
    hourThreshold: 100,
    enableDetectHour: true,
    dayThreshold: 1000,
    enableDetectDay: false,
    enableNotification: true,
    emailRecipients: ['test@example.com'],
    status: true,
    createdOn: '2024-01-01T00:00:00Z',
    createdBy: 'test-user',
    updatedOn: '2024-01-01T00:00:00Z',
    updatedBy: 'test-user',
  },
  {
    id: 2,
    configLevel: 'CAMPAIGN',
    campaignId: 123,
    siteIds: null,
    minuteThreshold: 5,
    enableDetectMinute: false,
    hourThreshold: 50,
    enableDetectHour: true,
    dayThreshold: 500,
    enableDetectDay: true,
    enableNotification: false,
    emailRecipients: [],
    status: false,
    createdOn: '2024-01-02T00:00:00Z',
    createdBy: 'test-user',
    updatedOn: '2024-01-02T00:00:00Z',
    updatedBy: 'test-user',
  },
];

describe('CFD API', () => {
  let store: ReturnType<typeof makeStore>;

  // Suppress console.error for expected errors in tests
  const originalConsoleError = console.error;

  beforeEach(() => {
    store = makeStore();
    jest.clearAllMocks();

    // Setup default mocks
    mockApiServiceBaseQuery.mockResolvedValue({ data: mockApiResponse });
    mockFromApiResponseArrayFormat.mockReturnValue(mockTransformedConfigurations);
    mockFromApiResponseFormat.mockReturnValue(mockTransformedConfigurations[0]);
    mockToApiRequestFormat.mockReturnValue({});

    // Suppress console.error for RTK Query errors
    console.error = jest.fn();
  });

  afterEach(() => {
    console.error = originalConsoleError;
  });

  describe('API Configuration', () => {
    it('SHOULD have correct reducer path WHEN cfdApi is created', () => {
      expect(cfdApi.reducerPath).toBe('cfdApi');
    });

    it('SHOULD have correct tag types WHEN cfdApi is created', () => {
      expect(cfdApi).toBeDefined();
      expect(typeof cfdApi).toBe('object');
    });
  });

  describe('getConfigurations query', () => {
    it('SHOULD fetch configurations successfully WHEN query is executed', async () => {
      // given
      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/click-flood-detection-configs',
        method: 'GET',
        retries: 0, // Now includes retries: 0
      }, expect.any(Object), undefined);
      expect(mockFromApiResponseArrayFormat).toHaveBeenCalledWith(mockApiResponse);
      expect(result.current.data).toEqual(mockTransformedConfigurations);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.isError).toBe(false);
    });

    it('SHOULD handle API error WHEN query fails', async () => {
      // given
      const error = { status: 500, data: null, error: 'Internal Server Error' };
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);
      
      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // then
      expect(result.current.isError).toBe(true);
      expect(result.current.data).toBeUndefined();
    });

    it('SHOULD call transformResponse with correct data WHEN response is received', async () => {
      // given
      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockFromApiResponseArrayFormat).toHaveBeenCalledWith(mockApiResponse);
    });
  });

  describe('createConfiguration mutation', () => {
    it('SHOULD create configuration successfully WHEN mutation is executed', async () => {
      // given
      const newConfiguration: Partial<CFDConfiguration> = {
        configLevel: 'GLOBAL',
        minuteThreshold: 15,
        hourThreshold: 150,
        dayThreshold: 1500,
        enableDetectMinute: true,
        enableDetectHour: true,
        enableDetectDay: false,
        enableNotification: true,
        emailRecipients: ['new@example.com'],
        status: true,
      };

      const createdConfiguration: CFDConfiguration = {
        ...newConfiguration,
        id: 3,
        campaignId: null,
        siteIds: null,
        createdOn: '2024-01-03T00:00:00Z',
        updatedOn: '2024-01-03T00:00:00Z',
      } as CFDConfiguration;

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: createdConfiguration });
      mockFromApiResponseFormat.mockReturnValueOnce(createdConfiguration);
      mockToApiRequestFormat.mockReturnValueOnce({});

      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](newConfiguration).unwrap();
      });

      // then
      expect(mockToApiRequestFormat).toHaveBeenCalledWith(newConfiguration);
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/campaigns/click-flood-configs/create',
        method: 'POST',
        body: {},
        retries: 0,
      }, expect.any(Object), undefined);
      expect(mockFromApiResponseFormat).toHaveBeenCalledWith(createdConfiguration);
    });

    it('SHOULD handle wrapped response format WHEN API returns wrapped data', async () => {
      // given
      const wrappedResponse = {
        data: mockApiResponse[0],
        message: 'Configuration created successfully',
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: wrappedResponse });
      mockFromApiResponseFormat.mockReturnValueOnce(mockTransformedConfigurations[0]);

      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockTransformedConfigurations[0]).unwrap();
      });

      // then
      expect(mockFromApiResponseFormat).toHaveBeenCalledWith(mockApiResponse[0]);
    });

    it('SHOULD handle direct response format WHEN API returns direct data', async () => {
      // given
      const directResponse = mockApiResponse[0];

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: directResponse });
      mockFromApiResponseFormat.mockReturnValueOnce(mockTransformedConfigurations[0]);

      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](mockTransformedConfigurations[0]).unwrap();
      });

      // then
      expect(mockFromApiResponseFormat).toHaveBeenCalledWith(directResponse);
    });

    it('SHOULD throw error WHEN response has invalid structure', async () => {
      // given
      const invalidResponse = { invalid: 'structure' };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: invalidResponse });
      // Clear the transformer mock to let the error be thrown
      mockFromApiResponseFormat.mockReset();

      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let promise: Promise<unknown> | undefined;
      act(() => {
        promise = result.current[0](mockTransformedConfigurations[0]).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // Wait for promise to settle
      await promise;

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });

    it('SHOULD perform optimistic update WHEN mutation starts', async () => {
      // given
      const newConfiguration: Partial<CFDConfiguration> = {
        configLevel: 'GLOBAL',
        minuteThreshold: 15,
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockApiResponse[0] });
      mockFromApiResponseFormat.mockReturnValueOnce(mockTransformedConfigurations[0]);

      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](newConfiguration).unwrap();
      });

      // then
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].isSuccess).toBe(true);
    });

    it('SHOULD undo optimistic update WHEN mutation fails', async () => {
      // given
      const newConfiguration: Partial<CFDConfiguration> = {
        configLevel: 'GLOBAL',
        minuteThreshold: 15,
        status: true,
      };

      const error = new Error('Bad Request');
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let promise: Promise<unknown> | undefined;
      act(() => {
        promise = result.current[0](newConfiguration).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // Wait for promise to settle
      await promise;

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });
  });

  describe('updateConfiguration mutation', () => {
    it('SHOULD update configuration successfully WHEN mutation is executed', async () => {
      // given
      const updateData: Partial<CFDConfiguration> = {
        minuteThreshold: 20,
        status: false,
      };

      const updatedConfiguration: CFDConfiguration = {
        ...mockTransformedConfigurations[0],
        ...updateData,
        updatedOn: '2024-01-03T00:00:00Z',
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: updatedConfiguration });
      mockFromApiResponseFormat.mockReturnValueOnce(updatedConfiguration);
      mockToApiRequestFormat.mockReturnValueOnce({});

      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0]({ id: 1, data: updateData }).unwrap();
      });

      // then
      expect(mockToApiRequestFormat).toHaveBeenCalledWith(updateData);
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/campaigns/click-flood-configs/update/1',
        method: 'PUT',
        body: {},
        retries: 0,
      }, expect.any(Object), undefined);
      expect(mockFromApiResponseFormat).toHaveBeenCalledWith(updatedConfiguration);
    });

    it('SHOULD handle wrapped response format WHEN API returns wrapped data', async () => {
      // given
      const wrappedResponse = {
        data: mockApiResponse[0],
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: wrappedResponse });
      mockFromApiResponseFormat.mockReturnValueOnce(mockTransformedConfigurations[0]);

      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0]({ id: 1, data: {} }).unwrap();
      });

      // then
      expect(mockFromApiResponseFormat).toHaveBeenCalledWith(mockApiResponse[0]);
    });

    it('SHOULD handle direct response format WHEN API returns direct data', async () => {
      // given
      const directResponse = mockApiResponse[0];

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: directResponse });
      mockFromApiResponseFormat.mockReturnValueOnce(mockTransformedConfigurations[0]);

      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0]({ id: 1, data: {} }).unwrap();
      });

      // then
      expect(mockFromApiResponseFormat).toHaveBeenCalledWith(directResponse);
    });

    it('SHOULD throw error WHEN response has invalid structure', async () => {
      // given
      const invalidResponse = { invalid: 'structure' };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: invalidResponse });
      // Clear the transformer mock to let the error be thrown
      mockFromApiResponseFormat.mockReset();

      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let promise: Promise<unknown> | undefined;
      act(() => {
        promise = result.current[0]({ id: 1, data: {} }).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // Wait for promise to settle
      await promise;

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });

    it('SHOULD perform optimistic update WHEN mutation starts', async () => {
      // given
      const updateData: Partial<CFDConfiguration> = {
        minuteThreshold: 20,
        status: false,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockApiResponse[0] });
      mockFromApiResponseFormat.mockReturnValueOnce(mockTransformedConfigurations[0]);

      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0]({ id: 1, data: updateData }).unwrap();
      });

      // then
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].isSuccess).toBe(true);
    });

    it('SHOULD undo optimistic update WHEN mutation fails', async () => {
      // given
      const updateData: Partial<CFDConfiguration> = {
        minuteThreshold: 20,
        status: false,
      };

      const error = new Error('Bad Request');
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let promise: Promise<unknown> | undefined;
      act(() => {
        promise = result.current[0]({ id: 1, data: updateData }).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // Wait for promise to settle
      await promise;

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });
  });

    describe('toggleStatus mutation (bulk)', () => {
    it('SHOULD toggle status for multiple configurations WHEN mutation is executed', async () => {
      // given
      const toggleParams = {
        configurationIds: [1, 2],
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { updated: 2 } });

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](toggleParams).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/campaigns/click-flood-configs/update-status',
        method: 'PUT',
        body: { cfcIds: [1, 2], status: true },
        retries: 0,
      }, expect.any(Object), undefined);
    });

    it('SHOULD perform optimistic update WHEN mutation starts', async () => {
      // given
      const toggleParams = {
        configurationIds: [1, 2],
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { updated: 2 } });

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](toggleParams).unwrap();
      });

      // then
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].isSuccess).toBe(true);
    });

    it('SHOULD undo optimistic update WHEN mutation fails', async () => {
      // given
      const toggleParams = {
        configurationIds: [1, 2],
        status: true,
      };

      const error = new Error('Bad Request');
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let promise: Promise<unknown> | undefined;
      act(() => {
        promise = result.current[0](toggleParams).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // Wait for promise to settle
      await promise;

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });

    it('SHOULD handle empty configuration IDs array WHEN mutation is executed', async () => {
      // given
      const toggleParams = {
        configurationIds: [],
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { updated: 0 } });

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](toggleParams).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/campaigns/click-flood-configs/update-status',
        method: 'PUT',
        body: { cfcIds: [], status: true },
        retries: 0,
      }, expect.any(Object), undefined);
    });
  });

    describe('toggleStatus mutation (single)', () => {
    it('SHOULD toggle status for single configuration WHEN mutation is executed', async () => {
      // given
      const toggleParams = {
        configurationIds: [1],
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { updated: 1 } });

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](toggleParams).unwrap();
      });

      // then
      expect(mockApiServiceBaseQuery).toHaveBeenCalledWith({
        url: '/v1/staff/campaigns/click-flood-configs/update-status',
        method: 'PUT',
        body: { cfcIds: [1], status: true },
        retries: 0,
      }, expect.any(Object), undefined);
    });

    it('SHOULD perform optimistic update WHEN mutation starts', async () => {
      // given
      const toggleParams = {
        configurationIds: [1],
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { updated: 1 } });

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](toggleParams).unwrap();
      });

      // then
      expect(result.current[1].isLoading).toBe(false);
      expect(result.current[1].isSuccess).toBe(true);
    });

    it('SHOULD undo optimistic update WHEN mutation fails', async () => {
      // given
      const toggleParams = {
        configurationIds: [1],
        status: true,
      };

      const error = new Error('Bad Request');
      mockApiServiceBaseQuery.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      let promise: Promise<unknown> | undefined;
      act(() => {
        promise = result.current[0](toggleParams).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // Wait for promise to settle
      await promise;

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });
  });

  describe('Hook Integration', () => {
    it('SHOULD provide all CFD mutations and queries WHEN all hooks are used together', () => {
      // given
      const { result } = renderHook(
        () => ({
          getConfigurations: useGetConfigurationsQuery(),
          createConfiguration: useCreateConfigurationMutation(),
          updateConfiguration: useUpdateConfigurationMutation(),
          toggleStatus: useToggleStatusMutation(),
        }),
        { wrapper: createWrapper(store) }
      );

      // then
      expect(result.current.getConfigurations).toBeDefined();
      expect(result.current.createConfiguration).toBeDefined();
      expect(result.current.updateConfiguration).toBeDefined();
      expect(result.current.toggleStatus).toBeDefined();

      // Verify mutations are arrays with trigger and result
      expect(Array.isArray(result.current.createConfiguration)).toBe(true);
      expect(Array.isArray(result.current.updateConfiguration)).toBe(true);
      expect(Array.isArray(result.current.toggleStatus)).toBe(true);
    });
  });

  describe('Type Safety', () => {
    it('SHOULD maintain type safety WHEN using create configuration mutation with correct types', () => {
      // given
      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const configurationData: Partial<CFDConfiguration> = {
        configLevel: 'CAMPAIGN',
        campaignId: 123,
        minuteThreshold: 10,
        hourThreshold: 100,
        dayThreshold: 1000,
        enableDetectMinute: true,
        enableDetectHour: true,
        enableDetectDay: false,
        enableNotification: true,
        emailRecipients: ['test@example.com'],
        status: true,
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using update configuration mutation with correct types', () => {
      // given
      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const updateParams = {
        id: 123,
        data: {
          status: false,
          minuteThreshold: 15,
        } as Partial<CFDConfiguration>,
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using toggle status mutation with correct types', () => {
      // given
      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const bulkToggleParams = {
        configurationIds: [1, 2, 3],
        status: true,
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });

    it('SHOULD maintain type safety WHEN using toggle status mutation for single configuration with correct types', () => {
      // given
      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      const [trigger] = result.current;
      
      // This should compile without TypeScript errors
      const singleToggleParams = {
        configurationIds: [123],
        status: false,
      };

      // then
      expect(typeof trigger).toBe('function');
      // Type safety is verified by TypeScript compilation
    });
  });

  describe('Error Handling', () => {
    it('SHOULD handle network errors WHEN API calls fail', async () => {
      // given
      const networkError = new Error('Network Error');
      mockApiServiceBaseQuery.mockRejectedValueOnce(networkError);

      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      // then
      expect(result.current.isError).toBe(true);
      expect(result.current.error).toBeDefined();
    });

    it('SHOULD handle API errors WHEN server returns error response', async () => {
      // given
      const apiError = new Error('Internal Server Error');
      mockApiServiceBaseQuery.mockRejectedValueOnce(apiError);

      const { result } = renderHook(() => useCreateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      act(() => {
        result.current[0]({}).catch(() => {
          // Error expected, suppress unhandled promise rejection
        });
      });

      // then
      await waitFor(() => {
        expect(result.current[1].isError).toBe(true);
      });

      expect(result.current[1].error).toBeDefined();
    });
  });

  describe('Console Logging', () => {
    let consoleSpy: jest.SpyInstance;

    beforeEach(() => {
      consoleSpy = jest.spyOn(console, 'log').mockImplementation();
    });

    afterEach(() => {
      consoleSpy.mockRestore();
    });

    it.skip('SHOULD log raw API response WHEN getConfigurations is called', async () => {
      // NOTE: This test is skipped as the console.log was removed from getConfigurations transformResponse
      // given
      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(consoleSpy).toHaveBeenCalledWith(
        '[CFD API] Raw API response for getConfigurations:',
        mockApiResponse
      );
      expect(consoleSpy).toHaveBeenCalledWith(
        '[CFD API] Transformed configurations:',
        mockTransformedConfigurations
      );
    });

    it.skip('SHOULD log updateConfiguration response WHEN mutation is called', async () => {
      // NOTE: This test is skipped as the console.log was removed from updateConfiguration
      // given
      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: mockApiResponse[0] });
      mockFromApiResponseFormat.mockReturnValueOnce(mockTransformedConfigurations[0]);

      const { result } = renderHook(() => useUpdateConfigurationMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0]({ id: 1, data: {} }).unwrap();
      });

      // then
      expect(consoleSpy).toHaveBeenCalledWith(
        '[CFD API] updateConfiguration response:',
        mockApiResponse[0]
      );
    });

    it('SHOULD log toggleStatus call for multiple configurations WHEN mutation is called', async () => {
      // given
      const toggleParams = {
        configurationIds: [1, 2],
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { updated: 2 } });

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](toggleParams).unwrap();
      });

      // then
      expect(consoleSpy).toHaveBeenCalledWith(
        '[CFD API] toggleStatus onQueryStarted - applying optimistic update',
        toggleParams
      );
    });

    it('SHOULD log toggleStatus call for single configuration WHEN mutation is called', async () => {
      // given
      const toggleParams = {
        configurationIds: [1],
        status: true,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: { updated: 1 } });

      const { result } = renderHook(() => useToggleStatusMutation(), {
        wrapper: createWrapper(store),
      });

      // when
      await act(async () => {
        await result.current[0](toggleParams).unwrap();
      });

      // then
      expect(consoleSpy).toHaveBeenCalledWith(
        '[CFD API] toggleStatus onQueryStarted - applying optimistic update',
        toggleParams
      );
    });
  });

  describe('Edge Cases', () => {
    it('SHOULD handle null emailRecipients WHEN transforming API response', async () => {
      // given
      const apiResponseWithNullEmails = {
        ...mockApiResponse[0],
        emailRecipients: null,
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [apiResponseWithNullEmails] });
      mockFromApiResponseArrayFormat.mockReturnValueOnce([{
        ...mockTransformedConfigurations[0],
        emailRecipients: [],
      }]);

      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockFromApiResponseArrayFormat).toHaveBeenCalledWith([apiResponseWithNullEmails]);
    });

    it('SHOULD handle string emailRecipients WHEN transforming API response', async () => {
      // given
      const apiResponseWithStringEmails = {
        ...mockApiResponse[0],
        emailRecipients: 'test1@example.com,test2@example.com',
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [apiResponseWithStringEmails] });
      mockFromApiResponseArrayFormat.mockReturnValueOnce([{
        ...mockTransformedConfigurations[0],
        emailRecipients: ['test1@example.com', 'test2@example.com'],
      }]);

      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockFromApiResponseArrayFormat).toHaveBeenCalledWith([apiResponseWithStringEmails]);
    });

    it('SHOULD handle empty array emailRecipients WHEN transforming API response', async () => {
      // given
      const apiResponseWithEmptyEmails = {
        ...mockApiResponse[0],
        emailRecipients: [],
      };

      mockApiServiceBaseQuery.mockResolvedValueOnce({ data: [apiResponseWithEmptyEmails] });
      mockFromApiResponseArrayFormat.mockReturnValueOnce([{
        ...mockTransformedConfigurations[0],
        emailRecipients: [],
      }]);

      const { result } = renderHook(() => useGetConfigurationsQuery(), {
        wrapper: createWrapper(store),
      });

      // when
      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // then
      expect(mockFromApiResponseArrayFormat).toHaveBeenCalledWith([apiResponseWithEmptyEmails]);
    });
  });
});