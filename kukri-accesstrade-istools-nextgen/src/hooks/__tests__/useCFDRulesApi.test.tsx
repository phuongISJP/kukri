/**
 * useCFDRulesApi Hook Tests
 * Tests CFD Rules API operations with loading states and error handling
 */

import {act, renderHook, waitFor} from '@testing-library/react';
import {useCFDRulesApi} from '../useCFDRulesApi';
import {ApiError} from '@/lib/api-error';
import {createMockCFDRule} from '@/__tests__/mocks/mock-data';



jest.mock('@/services/CFDService', () => ({
  cfdService: {
    createRule: jest.fn(),
    updateRule: jest.fn(),
    toggleRuleStatus: jest.fn(),
    bulkToggleStatus: jest.fn(),
  },
}));


const {cfdService} = require('@/services/CFDService');

describe('useCFDRulesApi', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createRule', () => {
    it('SHOULD create rule successfully WHEN valid data is provided WHEN condition is met', async () => {
      // given
      const newRule = createMockCFDRule({ id: 999 });
      cfdService.createRule.mockResolvedValue(newRule);

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      let createdRule: any;
      await act(async () => {
        createdRule = await result.current.createRule({ threshold_minute: 100 });
      });

      // then
      expect(createdRule).toEqual(newRule);
      expect(result.current.isCreating).toBe(false);
      expect(result.current.createError).toBeNull();
      expect(cfdService.createRule).toHaveBeenCalledWith({ threshold_minute: 100 });
    });

    it('SHOULD set loading state WHEN creation is in progress WHEN condition is met', async () => {
      // given
      cfdService.createRule.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(createMockCFDRule()), 100)));

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      act(() => {
        result.current.createRule({ threshold_minute: 100 });
      });

      // then
      expect(result.current.isCreating).toBe(true);

      await waitFor(() => {
        expect(result.current.isCreating).toBe(false);
      });
    });

    it('SHOULD throw error WHEN API fails WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Rule already exists', 409);
      cfdService.createRule.mockRejectedValue(apiError);

      const { result } = renderHook(() => useCFDRulesApi());

      // when/then
      await expect(act(async () => {
        await result.current.createRule({ threshold_minute: 100 });
      })).rejects.toThrow();
    });
  });

  describe('updateRule', () => {
    it('SHOULD update rule successfully WHEN valid data is provided WHEN condition is met', async () => {
      // given
      const updatedRule = createMockCFDRule({ id: 123, threshold_minute: 200 });
      cfdService.updateRule.mockResolvedValue(updatedRule);

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      let updated: any;
      await act(async () => {
        updated = await result.current.updateRule(123, { threshold_minute: 200 });
      });

      // then
      expect(updated).toEqual(updatedRule);
      expect(result.current.updateError).toBeNull();
      expect(cfdService.updateRule).toHaveBeenCalledWith(123, { threshold_minute: 200 });
    });

    it('SHOULD set loading state WHEN update is in progress WHEN condition is met', async () => {
      // given
      cfdService.updateRule.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(createMockCFDRule()), 100)));

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      act(() => {
        result.current.updateRule(123, { threshold_minute: 200 });
      });

      // then
      expect(result.current.isUpdating).toBe(true);

      await waitFor(() => {
        expect(result.current.isUpdating).toBe(false);
      });
    });

    it('SHOULD throw error WHEN update fails WHEN condition is met', async () => {
      // given
      const apiError = new ApiError('Rule not found', 404);
      cfdService.updateRule.mockRejectedValue(apiError);

      const { result } = renderHook(() => useCFDRulesApi());

      // when/then
      await expect(act(async () => {
        await result.current.updateRule(123, { threshold_minute: 200 });
      })).rejects.toThrow();
    });
  });

  describe('toggleStatus', () => {
    it('SHOULD toggle rule status successfully WHEN valid request is made WHEN condition is met', async () => {
      // given
      cfdService.toggleRuleStatus.mockResolvedValue(undefined);

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      await act(async () => {
        await result.current.toggleStatus(123, true);
      });

      // then
      expect(result.current.toggleStatusError).toBeNull();
      expect(cfdService.toggleRuleStatus).toHaveBeenCalledWith(123, true);
    });

    it('SHOULD set loading state WHEN toggle is in progress WHEN condition is met', async () => {
      // given
      cfdService.toggleRuleStatus.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 100)));

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      act(() => {
        result.current.toggleStatus(123, false);
      });

      // then
      expect(result.current.isTogglingStatus).toBe(true);

      await waitFor(() => {
        expect(result.current.isTogglingStatus).toBe(false);
      });
    });

    it('SHOULD throw error WHEN toggle fails WHEN condition is met', async () => {
      // given
      const error = new Error('Toggle failed');
      cfdService.toggleRuleStatus.mockRejectedValue(error);

      const { result } = renderHook(() => useCFDRulesApi());

      // when/then
      await expect(act(async () => {
        await result.current.toggleStatus(123, true);
      })).rejects.toThrow();
    });
  });

  describe('bulkToggleStatus', () => {
    it('SHOULD bulk toggle status successfully WHEN valid request is made WHEN condition is met', async () => {
      // given
      cfdService.bulkToggleStatus.mockResolvedValue({ updated: 5 });

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      let count: number = 0;
      await act(async () => {
        count = await result.current.bulkToggleStatus([1, 2, 3, 4, 5], true);
      });

      // then
      expect(count).toBe(5);
      expect(result.current.bulkToggleError).toBeNull();
      expect(cfdService.bulkToggleStatus).toHaveBeenCalledWith([1, 2, 3, 4, 5], true);
    });

    it('SHOULD set loading state WHEN bulk toggle is in progress WHEN condition is met', async () => {
      // given
      cfdService.bulkToggleStatus.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(3), 100)));

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      act(() => {
        result.current.bulkToggleStatus([1, 2, 3], false);
      });

      // then
      expect(result.current.isBulkToggling).toBe(true);

      await waitFor(() => {
        expect(result.current.isBulkToggling).toBe(false);
      });
    });

    it('SHOULD throw error WHEN bulk toggle fails WHEN condition is met', async () => {
      // given
      const error = new ApiError('Bulk operation failed', 500);
      cfdService.bulkToggleStatus.mockRejectedValue(error);

      const { result } = renderHook(() => useCFDRulesApi());

      // when/then
      await expect(act(async () => {
        await result.current.bulkToggleStatus([1, 2], true);
      })).rejects.toThrow();
    });
  });

  describe('clearErrors', () => {
    it('SHOULD clear all error states WHEN clearErrors is called WHEN condition is met', async () => {
      // given
      cfdService.createRule.mockRejectedValue(new Error('Create error'));
      cfdService.updateRule.mockRejectedValue(new Error('Update error'));

      const { result } = renderHook(() => useCFDRulesApi());

      try {
        await act(async () => {
          await result.current.createRule({});
        });
      } catch (e) {}

      try {
        await act(async () => {
          await result.current.updateRule(1, {});
        });
      } catch (e) {}

      // when
      act(() => {
        result.current.clearErrors();
      });

      // then
      expect(result.current.createError).toBeNull();
      expect(result.current.updateError).toBeNull();
      expect(result.current.toggleStatusError).toBeNull();
      expect(result.current.bulkToggleError).toBeNull();
    });
  });

  describe('concurrent operations', () => {
    it('SHOULD handle multiple create operations independently WHEN called concurrently WHEN condition is met', async () => {
      // given
      const rule1 = createMockCFDRule({ id: 1 });
      const rule2 = createMockCFDRule({ id: 2 });

      cfdService.createRule
        .mockResolvedValueOnce(rule1)
        .mockResolvedValueOnce(rule2);

      const { result } = renderHook(() => useCFDRulesApi());

      // when
      const results = await act(async () => {
        return Promise.all([
          result.current.createRule({ threshold_minute: 100 }),
          result.current.createRule({ threshold_minute: 200 }),
        ]);
      });

      // then
      expect(results[0].id).toBe(1);
      expect(results[1].id).toBe(2);
      expect(cfdService.createRule).toHaveBeenCalledTimes(2);
    });
  });
});
