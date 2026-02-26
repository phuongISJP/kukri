/**
 * RefreshStatusService Tests
 * Tests refresh status API service with success and error scenarios
 */

import { RefreshStatusService, refreshStatusService } from '../RefreshStatusService';
import { api } from '@/lib/api-instance';

jest.mock('@/lib/api-instance', () => ({
  api: {
    get: jest.fn(),
  },
}));

const mockApi = api as jest.Mocked<typeof api>;

describe('RefreshStatusService', () => {
  let service: RefreshStatusService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new RefreshStatusService();
  });

  describe('getRefreshStatus', () => {
    it('SHOULD call api.get with correct endpoint WHEN getRefreshStatus is called', async () => {
      // given
      const mockResponse = {
        data: {
          success: true,
          data: {
            country: 'VN',
            lastUpdated: '2026-01-28T10:30:00Z',
            conversionConfirmed: [],
            conversionOccurred: [],
            clickLog: [],
            summary: { total: 0, done: 0, inProgress: 0, pending: 0, percentage: 0 },
            currentProcessing: null,
          },
        },
      };
      mockApi.get.mockResolvedValue(mockResponse);

      // when
      await service.getRefreshStatus();

      // then
      expect(mockApi.get).toHaveBeenCalledWith('/v1/staff/refresh-status');
    });

    it('SHOULD return response.data WHEN api call succeeds', async () => {
      // given
      const expectedData = {
        success: true,
        data: {
          country: 'VN',
          lastUpdated: '2026-01-28T10:30:00Z',
          conversionConfirmed: [],
          conversionOccurred: [],
          clickLog: [],
          summary: { total: 0, done: 0, inProgress: 0, pending: 0, percentage: 0 },
          currentProcessing: null,
        },
      };
      mockApi.get.mockResolvedValue({ data: expectedData });

      // when
      const result = await service.getRefreshStatus();

      // then
      expect(result).toEqual(expectedData);
    });

    it('SHOULD log error and rethrow WHEN api call fails', async () => {
      // given
      const error = new Error('Network error');
      mockApi.get.mockRejectedValue(error);
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

      // when/then
      await expect(service.getRefreshStatus()).rejects.toThrow('Network error');
      expect(consoleSpy).toHaveBeenCalledWith('API call failed:', error);

      consoleSpy.mockRestore();
    });

    it('SHOULD rethrow the original error WHEN api call fails', async () => {
      // given
      const error = new Error('Server error');
      mockApi.get.mockRejectedValue(error);
      jest.spyOn(console, 'error').mockImplementation();

      // when/then
      await expect(service.getRefreshStatus()).rejects.toBe(error);

      (console.error as jest.Mock).mockRestore();
    });
  });

  describe('singleton instance', () => {
    it('SHOULD export a singleton instance WHEN module is imported', () => {
      // then
      expect(refreshStatusService).toBeInstanceOf(RefreshStatusService);
    });
  });
});
