/**
 * useCampaigns Hook Tests
 * Tests campaign data fetching with async search functionality
 */

import {act, renderHook, waitFor} from '@testing-library/react';
import {useCampaigns} from '../useCampaigns';
import {useLegacyApi} from '../useApi';
import {Campaign} from '@/types/campaign';

jest.mock('../useApi');
jest.mock('lodash', () => ({
  debounce: (fn: any) => {
    const debounced = (...args: any[]) => fn(...args);
    return debounced;
  },
}));

const mockUseLegacyApi = useLegacyApi as jest.MockedFunction<typeof useLegacyApi>;

describe('useCampaigns', () => {
  const mockGet = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseLegacyApi.mockReturnValue({
      get: mockGet,
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
      loading: false,
      error: null,
    });
  });

  const createMockCampaign = (id: string, name: string): Campaign => ({
    id,
    value: parseInt(id),
    name,
  });

  describe('Initialization', () => {
    it('SHOULD initialize with empty state WHEN no options are provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useCampaigns());

      // then
      expect(result.current.campaigns).toEqual([]);
      expect(result.current.campaignOptions).toEqual([]);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(result.current.refetch).toBeInstanceOf(Function);
      expect(result.current.loadOptions).toBeInstanceOf(Function);
      expect(result.current.searchCampaigns).toBeInstanceOf(Function);
      expect(result.current.loadInitialCampaigns).toBeInstanceOf(Function);
    });

    it('SHOULD not fetch immediately WHEN immediate is false WHEN condition is met', () => {
      // when
      renderHook(() => useCampaigns({ immediate: false }));

      // then
      expect(mockGet).not.toHaveBeenCalled();
    });

    it('SHOULD fetch immediately WHEN immediate is true WHEN condition is met', async () => {
      // given
      mockGet.mockResolvedValue([createMockCampaign('1', 'Campaign 1')]);

      // when
      renderHook(() => useCampaigns({ immediate: true }));

      // then
      await waitFor(() => {
        expect(mockGet).toHaveBeenCalled();
      });
    });
  });

  describe('Campaign Fetching', () => {
    it('SHOULD fetch campaigns with default country code WHEN refetch is called WHEN condition is met', async () => {
      // given
      const mockCampaigns = [
        createMockCampaign('1', 'Campaign 1'),
        createMockCampaign('2', 'Campaign 2'),
      ];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('searchKeyword=&countryCode=ID')
      );
      expect(result.current.campaigns).toEqual(mockCampaigns);
    });

    it('SHOULD fetch campaigns with custom filters WHEN refetch is called with filters WHEN condition is met', async () => {
      // given
      const mockCampaigns = [createMockCampaign('1', 'Test Campaign')];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch({ searchKeyword: 'test', countryCode: 'VN' });
      });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('searchKeyword=test&countryCode=VN')
      );
    });

    it('SHOULD handle array response WHEN API returns array directly WHEN condition is met', async () => {
      // given
      const mockCampaigns = [createMockCampaign('1', 'Campaign 1')];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(result.current.campaigns).toEqual(mockCampaigns);
    });

    it('SHOULD handle object response WHEN API returns object with campaigns property WHEN condition is met', async () => {
      // given
      const mockCampaigns = [createMockCampaign('1', 'Campaign 1')];
      mockGet.mockResolvedValue({ campaigns: mockCampaigns });

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(result.current.campaigns).toEqual(mockCampaigns);
    });

    it('SHOULD handle object response WHEN API returns object with data property WHEN condition is met', async () => {
      // given
      const mockCampaigns = [createMockCampaign('1', 'Campaign 1')];
      mockGet.mockResolvedValue({ data: mockCampaigns });

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(result.current.campaigns).toEqual(mockCampaigns);
    });

    it('SHOULD set error state WHEN fetch fails WHEN condition is met', async () => {
      // given
      const errorMessage = 'Network error';
      mockGet.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(result.current.error).toBe(errorMessage);
      expect(result.current.campaigns).toEqual([]);
    });

    it('SHOULD handle empty keyword search WHEN refetch is called WHEN condition is met', async () => {
      // given
      mockGet.mockResolvedValue([createMockCampaign('1', 'Campaign 1')]);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch({ searchKeyword: '', countryCode: 'ID' });
      });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('searchKeyword=&countryCode=ID')
      );
      expect(result.current.campaigns).toHaveLength(1);
    });

    it('SHOULD refetch different data WHEN parameters change WHEN condition is met', async () => {
      // given
      mockGet
        .mockResolvedValueOnce([createMockCampaign('1', 'Campaign 1')])
        .mockResolvedValueOnce([createMockCampaign('2', 'Campaign 2')]);

      const { result } = renderHook(() => useCampaigns());

      // when - First fetch
      await act(async () => {
        await result.current.refetch({ searchKeyword: 'test1', countryCode: 'ID' });
      });

      expect(result.current.campaigns[0].value).toBe(1);


      await act(async () => {
        await result.current.refetch({ searchKeyword: 'test2', countryCode: 'ID' });
      });

      // then - Should fetch new data
      expect(mockGet).toHaveBeenCalledTimes(2);
      expect(result.current.campaigns[0].value).toBe(2);
    });
  });

  describe('Campaign Options', () => {
    it('SHOULD convert campaigns to select options WHEN campaigns are loaded WHEN condition is met', async () => {
      // given
      const mockCampaigns = [
        createMockCampaign('1', 'Campaign 1'),
        createMockCampaign('2', 'Campaign 2'),
      ];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(result.current.campaignOptions).toEqual([
        { value: '1', label: '1 - Campaign 1', data: mockCampaigns[0] },
        { value: '2', label: '2 - Campaign 2', data: mockCampaigns[1] },
      ]);
    });

    it('SHOULD filter out options with empty values WHEN campaigns have no ID WHEN condition is met', async () => {
      // given
      const mockCampaigns = [
        createMockCampaign('1', 'Campaign 1'),
        { id: null, value: null, name: 'Invalid' } as any,
      ];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(result.current.campaignOptions).toHaveLength(1);
      expect(result.current.campaignOptions[0].value).toBe('1');
    });

    it('SHOULD use campaign value property WHEN available WHEN condition is met', async () => {
      // given
      const mockCampaigns = [
        { id: '1', value: 100, name: 'Campaign 1' } as Campaign,
      ];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.refetch();
      });

      // then
      expect(result.current.campaignOptions[0].value).toBe('100');
    });
  });

  describe('Async Search', () => {
    it('SHOULD return initial campaigns WHEN input is less than 3 characters WHEN condition is met', async () => {
      // given
      const initialCampaigns = [createMockCampaign('1', 'Campaign 1')];
      mockGet.mockResolvedValue(initialCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      const options = await act(async () => {
        return await result.current.searchCampaigns({ inputValue: 'ab', countryCode: 'ID' });
      });

      // then
      expect(options).toBeDefined();
      expect(mockGet).toHaveBeenCalled();
    });

    it('SHOULD search campaigns WHEN input is 3 or more characters WHEN condition is met', async () => {
      // given
      const searchResults = [createMockCampaign('1', 'Test Campaign')];
      mockGet.mockResolvedValue(searchResults);

      const { result } = renderHook(() => useCampaigns());

      // when
      const options = await act(async () => {
        return await result.current.searchCampaigns({ inputValue: 'test', countryCode: 'ID' });
      });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('searchKeyword=test&countryCode=ID')
      );
      expect(options).toHaveLength(1);
      expect(options[0].label).toContain('Test Campaign');
    });

    it('SHOULD return empty array WHEN search fails WHEN condition is met', async () => {
      // given
      mockGet.mockRejectedValue(new Error('Search failed'));
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

      const { result } = renderHook(() => useCampaigns());

      // when
      const options = await act(async () => {
        return await result.current.searchCampaigns({ inputValue: 'test', countryCode: 'ID' });
      });

      // then
      expect(options).toEqual([]);

      consoleError.mockRestore();
    });

    it('SHOULD use default country code WHEN not provided in search WHEN condition is met', async () => {
      // given
      mockGet.mockResolvedValue([createMockCampaign('1', 'Campaign 1')]);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.searchCampaigns({ inputValue: 'test' });
      });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('countryCode=ID')
      );
    });
  });

  describe('Load Initial Campaigns', () => {
    it('SHOULD load campaigns with empty search WHEN loadInitialCampaigns is called WHEN condition is met', async () => {
      // given
      const mockCampaigns = [createMockCampaign('1', 'Campaign 1')];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      const options = await act(async () => {
        return await result.current.loadInitialCampaigns('VN');
      });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('searchKeyword=&countryCode=VN')
      );
      expect(options).toHaveLength(1);
    });

    it('SHOULD use default country code WHEN not provided WHEN condition is met', async () => {
      // given
      mockGet.mockResolvedValue([createMockCampaign('1', 'Campaign 1')]);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.loadInitialCampaigns();
      });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('countryCode=ID')
      );
    });

    it('SHOULD return empty array WHEN initial load fails WHEN condition is met', async () => {
      // given
      mockGet.mockRejectedValue(new Error('Load failed'));
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

      const { result } = renderHook(() => useCampaigns());

      // when
      const options = await act(async () => {
        return await result.current.loadInitialCampaigns();
      });

      // then
      expect(options).toEqual([]);

      consoleError.mockRestore();
    });
  });

  describe('Load Options (Debounced)', () => {
    it('SHOULD return promise WHEN loadOptions is called WHEN condition is met', async () => {
      // given
      mockGet.mockResolvedValue([createMockCampaign('1', 'Campaign 1')]);

      const { result } = renderHook(() => useCampaigns());

      // when
      const promise = result.current.loadOptions('test', 'ID');

      // then
      expect(promise).toBeInstanceOf(Promise);
      await promise;
    });

    it('SHOULD pass parameters to search WHEN loadOptions is called WHEN condition is met', async () => {
      // given
      const mockCampaigns = [createMockCampaign('1', 'Test Campaign')];
      mockGet.mockResolvedValue(mockCampaigns);

      const { result } = renderHook(() => useCampaigns());

      // when
      await act(async () => {
        await result.current.loadOptions('test', 'VN');
      });


      await waitFor(() => {
        expect(mockGet).toHaveBeenCalled();
      }, { timeout: 1000 });

      // then
      expect(mockGet).toHaveBeenCalledWith(
        expect.stringContaining('searchKeyword=test&countryCode=VN')
      );
    });
  });

  describe('Loading States', () => {
    it('SHOULD set loading to true during fetch WHEN refetch is called WHEN condition is met', async () => {
      // given
      mockGet.mockImplementation(
        () => new Promise(resolve => setTimeout(() => resolve([]), 100))
      );

      const { result } = renderHook(() => useCampaigns());

      // when
      act(() => {
        result.current.refetch();
      });

      // then
      expect(result.current.loading).toBe(true);

      await waitFor(() => expect(result.current.loading).toBe(false));
    });
  });

  describe('Concurrent Request Handling', () => {
    it('SHOULD not start new request WHEN already loading WHEN condition is met', async () => {
      // given
      mockGet.mockImplementation(
        () => new Promise(resolve => setTimeout(() => resolve([]), 100))
      );

      const { result } = renderHook(() => useCampaigns());

      // when
      act(() => {
        result.current.refetch();
        result.current.refetch();
      });

      await waitFor(() => expect(result.current.loading).toBe(false));

      // then
      expect(mockGet).toHaveBeenCalledTimes(1);
    });
  });
});
