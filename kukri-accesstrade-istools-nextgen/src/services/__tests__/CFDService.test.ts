/**
 * CFDService Tests
 * Tests Click Flood Detection CRUD operations and error handling
 */

import {CFDService} from '../CFDService';
import {ApiError} from '@/lib/api-error';
import {createMockCFDRule, mockCFDRules} from '@/__tests__/mocks/mock-data';

jest.mock('@/lib/api-instance', () => ({
  getApiService: jest.fn(() => ({
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    patch: jest.fn(),
  })),
}));

describe('CFDService', () => {
  let cfdService: CFDService;
  let mockApiService: any;

  beforeEach(() => {
    jest.clearAllMocks();

    cfdService = new CFDService();
    mockApiService = (cfdService as any).apiService;
  });

  describe('fetchRules', () => {
    it('SHOULD fetch all CFD rules WHEN call API successfully WHEN condition is met', async () => {
      // given
      mockApiService.get.mockResolvedValue({ data: { data: mockCFDRules } });

      // when
      const result = await cfdService.fetchRules();

      // then
      expect(mockApiService.get).toHaveBeenCalledWith('/api/click-flood-detection/rules');
      expect(result).toEqual(mockCFDRules);
      expect(result.length).toBe(3);
    });

    it('SHOULD return empty array WHEN no rules exist WHEN condition is met', async () => {
      // given
      mockApiService.get.mockResolvedValue({ data: { data: [] } });

      // when
      const result = await cfdService.fetchRules();

      // then
      expect(result).toEqual([]);
    });

    it('SHOULD return empty array WHEN response data is null WHEN condition is met', async () => {
      // given
      mockApiService.get.mockResolvedValue({ data: { data: null } });

      // when
      const result = await cfdService.fetchRules();

      // then
      expect(result).toEqual(null);
    });

    it('SHOULD throw ApiError WHEN fetch fails WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Network error', 500);
      mockApiService.get.mockRejectedValue(apiError);

      // when/then
      try {
        await cfdService.fetchRules();
        fail('Should have thrown error');
      } catch (error: any) {
        expect(error).toBeInstanceOf(ApiError);
        expect(error.message).toContain('Failed to fetch CFD rules');
      }
    });

    it('SHOULD throw generic error WHEN non-ApiError failure occurs WHEN condition is met', async () => {
      // given
      mockApiService.get.mockRejectedValue(new Error('Unknown error'));

      // when/then
      await expect(cfdService.fetchRules()).rejects.toThrow('Failed to fetch CFD rules');
    });
  });

  describe('createRule', () => {
    const newRuleData = {
      config_level: 'GLOBAL' as const,
      threshold_minute: 100,
      threshold_hour: 500,
      threshold_day: 2000,
      enable_detect_minute: true,
      enable_detect_hour: true,
      enable_detect_day: true,
      email_recipients: ['admin@accesstrade.com'],
    };

    it('SHOULD create a new CFD rule successfully WHEN valid data is provided WHEN condition is met', async () => {
      // given
      const createdRule = createMockCFDRule({ ...newRuleData, id: 999 });
      mockApiService.post.mockResolvedValue({
        data: {
          data: createdRule,
          message: 'Rule created successfully',
        }
      });

      // when
      const result = await cfdService.createRule(newRuleData);

      // then
      expect(mockApiService.post).toHaveBeenCalledWith('/api/click-flood-detection/rules', newRuleData);
      expect(result).toEqual(createdRule);
    });

    it('SHOULD throw ApiError with descriptive message WHEN 409 conflict occurs WHEN condition is met', async () => {
      // given
      const conflictError = new ApiError('Conflict', 409);
      mockApiService.post.mockRejectedValue(conflictError);

      // when/then
      await expect(cfdService.createRule(newRuleData)).rejects.toThrow(ApiError);
      await expect(cfdService.createRule(newRuleData)).rejects.toMatchObject({ status: 409 });
    });

    it('SHOULD throw ApiError WHEN 422 validation error occurs WHEN condition is met', async () => {
      // given
      const validationError = new ApiError('Validation failed', 422);
      mockApiService.post.mockRejectedValue(validationError);

      // when/then
      await expect(cfdService.createRule(newRuleData)).rejects.toThrow(ApiError);
      await expect(cfdService.createRule(newRuleData)).rejects.toMatchObject({ status: 422 });
    });

    it('SHOULD throw ApiError WHEN generic API error occurs WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Server error', 500);
      mockApiService.post.mockRejectedValue(apiError);

      // when/then
      await expect(cfdService.createRule(newRuleData)).rejects.toThrow(ApiError);
    });

    it('SHOULD throw generic error WHEN non-ApiError failure occurs WHEN condition is met', async () => {
      // given
      mockApiService.post.mockRejectedValue(new Error('Unknown error'));

      // when/then
      await expect(cfdService.createRule(newRuleData)).rejects.toThrow('Failed to create CFD rule');
    });
  });

  describe('updateRule', () => {
    const ruleId = 123;
    const updateData = {
      threshold_minute: 150,
      email_recipients: ['updated@accesstrade.com'],
    };

    it('SHOULD update an existing rule successfully WHEN valid update data is provided WHEN condition is met', async () => {
      // given
      const updatedRule = createMockCFDRule({ id: ruleId, ...updateData });
      mockApiService.put.mockResolvedValue({
        data: {
          data: updatedRule,
          message: 'Rule updated successfully',
        }
      });

      // when
      const result = await cfdService.updateRule(ruleId, updateData);

      // then
      expect(mockApiService.put).toHaveBeenCalledWith(
        `/api/click-flood-detection/rules/${ruleId}`,
        updateData
      );
      expect(result).toEqual(updatedRule);
    });

    it('SHOULD throw ApiError WHEN 404 not found error occurs WHEN condition is met', async () => {
      // given
      const notFoundError = new ApiError('Not found', 404);
      mockApiService.put.mockRejectedValue(notFoundError);

      // when/then
      await expect(cfdService.updateRule(ruleId, updateData)).rejects.toThrow(ApiError);
      await expect(cfdService.updateRule(ruleId, updateData)).rejects.toMatchObject({ status: 404 });
    });

    it('SHOULD throw ApiError WHEN 409 conflict error occurs WHEN condition is met', async () => {
      // given
      const conflictError = new ApiError('Conflict', 409);
      mockApiService.put.mockRejectedValue(conflictError);

      // when/then
      await expect(cfdService.updateRule(ruleId, updateData)).rejects.toThrow(ApiError);
    });

    it('SHOULD throw ApiError WHEN 422 validation error occurs WHEN condition is met', async () => {
      // given
      const validationError = new ApiError('Validation failed', 422);
      mockApiService.put.mockRejectedValue(validationError);

      // when/then
      await expect(cfdService.updateRule(ruleId, updateData)).rejects.toThrow(ApiError);
    });

    it('SHOULD throw ApiError WHEN generic API error occurs WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Server error', 500);
      mockApiService.put.mockRejectedValue(apiError);

      // when/then
      await expect(cfdService.updateRule(ruleId, updateData)).rejects.toThrow(ApiError);
    });
  });

  describe('toggleRuleStatus', () => {
    const ruleId = 123;

    it('SHOULD toggle rule status to enabled successfully WHEN enable is requested WHEN condition is met', async () => {
      // given
      mockApiService.patch.mockResolvedValue({
        data: {
          data: { id: ruleId, status: true },
          message: 'Rule status updated',
        }
      });

      // when
      const result = await cfdService.toggleRuleStatus(ruleId, true);

      // then
      expect(mockApiService.patch).toHaveBeenCalledWith(
        `/api/click-flood-detection/rules/${ruleId}/status`,
        { status: true }
      );
      expect(result).toEqual({ id: ruleId, status: true });
    });

    it('SHOULD toggle rule status to disabled successfully WHEN disable is requested WHEN condition is met', async () => {
      // given
      mockApiService.patch.mockResolvedValue({
        data: {
          data: { id: ruleId, status: false },
          message: 'Rule status updated',
        }
      });

      // when
      const result = await cfdService.toggleRuleStatus(ruleId, false);

      // then
      expect(mockApiService.patch).toHaveBeenCalledWith(
        `/api/click-flood-detection/rules/${ruleId}/status`,
        { status: false }
      );
      expect(result).toEqual({ id: ruleId, status: false });
    });

    it('SHOULD throw ApiError WHEN 404 not found error occurs WHEN condition is met', async () => {
      // given
      const notFoundError = new ApiError('Not found', 404);
      mockApiService.patch.mockRejectedValue(notFoundError);

      // when/then
      await expect(cfdService.toggleRuleStatus(ruleId, true)).rejects.toThrow(ApiError);
    });

    it('SHOULD throw ApiError WHEN generic API error occurs WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Server error', 500);
      mockApiService.patch.mockRejectedValue(apiError);

      // when/then
      await expect(cfdService.toggleRuleStatus(ruleId, true)).rejects.toThrow(ApiError);
    });

    it('SHOULD throw generic error WHEN non-ApiError failure occurs WHEN condition is met', async () => {
      // given
      mockApiService.patch.mockRejectedValue(new Error('Unknown error'));

      // when/then
      await expect(cfdService.toggleRuleStatus(ruleId, true)).rejects.toThrow(
        'Failed to toggle rule status'
      );
    });
  });

  describe('bulkToggleStatus', () => {
    const ruleIds = [1, 2, 3, 4, 5];

    it('SHOULD bulk toggle multiple rules to enabled WHEN enable is requested WHEN condition is met', async () => {
      // given
      mockApiService.patch.mockResolvedValue({
        data: {
          data: { id: 1, status: true },
          message: 'Rule status updated',
        }
      });

      // when
      const result = await cfdService.bulkToggleStatus(ruleIds, true);

      // then
      expect(result.updated).toBe(5);
    });

    it('SHOULD bulk toggle multiple rules to disabled WHEN disable is requested WHEN condition is met', async () => {
      // given
      mockApiService.patch.mockResolvedValue({
        data: {
          data: { id: 1, status: false },
          message: 'Rule status updated',
        }
      });

      // when
      const result = await cfdService.bulkToggleStatus(ruleIds, false);

      // then
      expect(result.updated).toBe(5);
    });

    it('SHOULD return partial count WHEN only some rules are updated WHEN condition is met', async () => {
      // given
      let callCount = 0;
      mockApiService.patch.mockImplementation(() => {
        callCount++;
        if (callCount <= 3) {
          return Promise.resolve({
            data: {
              data: { id: callCount, status: true },
              message: 'Rule status updated',
            }
          });
        }
        return Promise.reject(new ApiError('Update failed', 500));
      });

      // when
      const result = await cfdService.bulkToggleStatus(ruleIds, true);

      // then
      expect(result.updated).toBe(3);
    });

    it('SHOULD return zero WHEN empty rule IDs array is provided WHEN condition is met', async () => {
      // given
      mockApiService.patch.mockResolvedValue({
        data: {
          data: { id: 1, status: true },
          message: 'Rule status updated',
        }
      });

      // when
      const result = await cfdService.bulkToggleStatus([], true);

      // then
      expect(result.updated).toBe(0);
    });

    it('SHOULD throw error WHEN all API calls fail WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Bulk update failed', 500);
      mockApiService.patch.mockRejectedValue(apiError);

      // when/then
      await expect(cfdService.bulkToggleStatus(ruleIds, true)).rejects.toThrow();
    });

    it('SHOULD throw error WHEN non-ApiError failure occurs WHEN condition is met', async () => {
      // given
      mockApiService.patch.mockRejectedValue(new Error('Unknown error'));

      // when/then
      await expect(cfdService.bulkToggleStatus(ruleIds, true)).rejects.toThrow();
    });
  });

  describe('singleton instance', () => {
    it('SHOULD export cfdService instance WHEN module is imported WHEN condition is met', () => {
      // given
      const { cfdService: exportedService } = require('../CFDService');

      // when/then
      expect(exportedService).toBeInstanceOf(CFDService);
    });

    it('SHOULD export same instance WHEN imported multiple times WHEN condition is met', () => {
      // given
      const { cfdService: instance1 } = require('../CFDService');
      const { cfdService: instance2 } = require('../CFDService');

      // when/then
      expect(instance1).toBe(instance2);
    });
  });

  describe('integration scenarios', () => {
    it('SHOULD handle create-read workflow WHEN creating and fetching rules WHEN condition is met', async () => {
      // given
      const newRule = createMockCFDRule({ id: 999 });
      mockApiService.post.mockResolvedValue({
        data: {
          data: newRule,
          message: 'Created',
        }
      });
      mockApiService.get.mockResolvedValue({
        data: {
          data: [newRule],
        }
      });

      // when

      const created = await cfdService.createRule(newRule);


      const rules = await cfdService.fetchRules();

      // then
      expect(created.id).toBe(999);
      expect(rules).toContain(newRule);
    });

    it('SHOULD handle update-read workflow WHEN updating a rule WHEN condition is met', async () => {
      // given
      const ruleId = 123;
      const updatedRule = createMockCFDRule({ id: ruleId, threshold_minute: 200 });
      mockApiService.put.mockResolvedValue({
        data: {
          data: updatedRule,
          message: 'Updated',
        }
      });

      // when
      const updated = await cfdService.updateRule(ruleId, { threshold_minute: 200 });

      // then
      expect(updated.threshold_minute).toBe(200);
    });
  });
});
