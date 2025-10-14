/**
 * useCFDData Hook Tests
 * Tests CFD rules data management with inheritance calculation
 */

import {act, renderHook, waitFor} from '@testing-library/react';
import {useCFDData} from '../useCFDData';
import {cfdService} from '@/services/CFDService';
import {CFDRule, CFDRulesData} from '@/types/cfd';

jest.mock('@/services/CFDService', () => ({
  cfdService: {
    fetchRules: jest.fn(),
    updateRule: jest.fn(),
    bulkToggleStatus: jest.fn(),
  },
}));

describe('useCFDData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const createMockRule = (overrides?: Partial<CFDRule>): CFDRule => ({
    id: 1,
    config_level: 'GLOBAL',
    campaign_id: null,
    site_id: [],
    threshold_minute: 10,
    enable_detect_minute: true,
    threshold_hour: 100,
    enable_detect_hour: true,
    threshold_day: 1000,
    enable_detect_day: true,
    email_recipients: ['test@example.com'],
    status: true,
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
    ...overrides,
  });

  describe('Initialization', () => {
    it('SHOULD initialize with empty data WHEN no initial data is provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useCFDData());

      // then
      expect(result.current.data).toEqual([]);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(result.current.refresh).toBeInstanceOf(Function);
      expect(result.current.updateRule).toBeInstanceOf(Function);
      expect(result.current.bulkAction).toBeInstanceOf(Function);
    });

    it('SHOULD process initial data WHEN initialData is provided WHEN condition is met', () => {
      // given
      const globalRule = createMockRule({ id: 1, config_level: 'GLOBAL' });
      const campaignRule = createMockRule({ id: 2, config_level: 'CAMPAIGN', campaign_id: 100 });
      const initialData: CFDRulesData = {
        globalRules: [globalRule],
        campaignRules: [campaignRule],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      expect(result.current.data).toHaveLength(2);
      expect(result.current.data[0]).toMatchObject({
        id: 1,
        config_level: 'GLOBAL',
        inheritedThresholds: expect.any(Object),
      });
      expect(result.current.data[1]).toMatchObject({
        id: 2,
        config_level: 'CAMPAIGN',
        inheritedThresholds: expect.any(Object),
      });
    });

    it('SHOULD handle empty arrays in initial data WHEN arrays are undefined WHEN condition is met', () => {
      // given
      const initialData: CFDRulesData = {
        globalRules: undefined as any,
        campaignRules: undefined as any,
        siteRules: undefined as any,
        orphanedRules: undefined as any,
        conflictRules: undefined as any,
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      expect(result.current.data).toEqual([]);
    });
  });

  describe('Inheritance Calculation', () => {
    it('SHOULD calculate inheritance for GLOBAL rules WHEN processing rules WHEN condition is met', () => {
      // given
      const globalRule = createMockRule({ id: 1, config_level: 'GLOBAL' });
      const initialData: CFDRulesData = {
        globalRules: [globalRule],
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      const processedRule = result.current.data[0];
      expect(processedRule.inheritedThresholds.minute.source).toBe('Global');
      expect(processedRule.inheritedThresholds.hour.source).toBe('Global');
      expect(processedRule.inheritedThresholds.day.source).toBe('Global');
    });

    it('SHOULD calculate inheritance for CAMPAIGN rules WHEN processing rules WHEN condition is met', () => {
      // given
      const campaignRule = createMockRule({ id: 2, config_level: 'CAMPAIGN', campaign_id: 100 });
      const initialData: CFDRulesData = {
        globalRules: [],
        campaignRules: [campaignRule],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      const processedRule = result.current.data[0];
      expect(processedRule.inheritedThresholds.minute.source).toBe('Campaign');
      expect(processedRule.inheritedThresholds.hour.source).toBe('Campaign');
      expect(processedRule.inheritedThresholds.day.source).toBe('Campaign');
    });

    it('SHOULD calculate inheritance for CAMPAIGN_SITE rules WHEN processing rules WHEN condition is met', () => {
      // given
      const siteRule = createMockRule({ id: 3, config_level: 'CAMPAIGN_SITE', campaign_id: 100, site_id: [1, 2] });
      const initialData: CFDRulesData = {
        globalRules: [],
        campaignRules: [],
        siteRules: [siteRule],
        orphanedRules: [],
        conflictRules: [],
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      const processedRule = result.current.data[0];
      expect(processedRule.inheritedThresholds.minute.source).toBe('Site-Specific');
      expect(processedRule.inheritedThresholds.hour.source).toBe('Site-Specific');
      expect(processedRule.inheritedThresholds.day.source).toBe('Site-Specific');
    });

    it('SHOULD include threshold values WHEN processing rules WHEN condition is met', () => {
      // given
      const rule = createMockRule({
        threshold_minute: 15,
        threshold_hour: 150,
        threshold_day: 1500,
        enable_detect_minute: true,
        enable_detect_hour: false,
        enable_detect_day: true,
      });
      const initialData: CFDRulesData = {
        globalRules: [rule],
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      const processedRule = result.current.data[0];
      expect(processedRule.inheritedThresholds.minute.value).toBe(15);
      expect(processedRule.inheritedThresholds.minute.enabled).toBe(true);
      expect(processedRule.inheritedThresholds.hour.value).toBe(150);
      expect(processedRule.inheritedThresholds.hour.enabled).toBe(false);
      expect(processedRule.inheritedThresholds.day.value).toBe(1500);
      expect(processedRule.inheritedThresholds.day.enabled).toBe(true);
    });

    it('SHOULD include inheritance chain WHEN processing rules WHEN condition is met', () => {
      // given
      const rule = createMockRule({ id: 42 });
      const initialData: CFDRulesData = {
        globalRules: [rule],
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      const processedRule = result.current.data[0];
      expect(processedRule.inheritanceChain).toEqual([42]);
    });
  });

  describe('Refresh', () => {
    it('SHOULD fetch rules from service WHEN refresh is called WHEN condition is met', async () => {
      // given
      const mockRules = [
        createMockRule({ id: 1, config_level: 'GLOBAL' }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN', campaign_id: 100 }),
      ];
      (cfdService.fetchRules as jest.Mock).mockResolvedValue(mockRules);

      const { result } = renderHook(() => useCFDData());

      // when
      await act(async () => {
        await result.current.refresh();
      });

      // then
      expect(cfdService.fetchRules).toHaveBeenCalledTimes(1);
      expect(result.current.data).toHaveLength(2);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('SHOULD categorize rules by config level WHEN refresh is called WHEN condition is met', async () => {
      // given
      const mockRules = [
        createMockRule({ id: 1, config_level: 'GLOBAL' }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN', campaign_id: 100 }),
        createMockRule({ id: 3, config_level: 'CAMPAIGN_SITE', campaign_id: 100, site_id: [1] }),
      ];
      (cfdService.fetchRules as jest.Mock).mockResolvedValue(mockRules);

      const { result } = renderHook(() => useCFDData());

      // when
      await act(async () => {
        await result.current.refresh();
      });

      // then
      expect(result.current.data).toHaveLength(3);
      expect(result.current.data.find(r => r.config_level === 'GLOBAL')).toBeDefined();
      expect(result.current.data.find(r => r.config_level === 'CAMPAIGN')).toBeDefined();
      expect(result.current.data.find(r => r.config_level === 'CAMPAIGN_SITE')).toBeDefined();
    });

    it('SHOULD set loading state WHEN refresh is in progress WHEN condition is met', async () => {
      // given
      (cfdService.fetchRules as jest.Mock).mockImplementation(
        () => new Promise(resolve => setTimeout(() => resolve([]), 100))
      );

      const { result } = renderHook(() => useCFDData());

      // when
      act(() => {
        result.current.refresh();
      });

      // then
      expect(result.current.loading).toBe(true);

      await waitFor(() => expect(result.current.loading).toBe(false));
    });

    it('SHOULD handle errors WHEN refresh fails WHEN condition is met', async () => {
      // given
      const errorMessage = 'Failed to fetch rules';
      (cfdService.fetchRules as jest.Mock).mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => useCFDData());

      // when
      await act(async () => {
        await result.current.refresh();
      });

      // then
      expect(result.current.error).toBe(errorMessage);
      expect(result.current.loading).toBe(false);
    });
  });

  describe('Update Rule', () => {
    it('SHOULD update local state WHEN updateRule is called WHEN condition is met', async () => {
      // given
      const initialRule = createMockRule({ id: 1, threshold_minute: 10 });
      const initialData: CFDRulesData = {
        globalRules: [initialRule],
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      // when
      await act(async () => {
        await result.current.updateRule(1, { threshold_minute: 20 });
      });

      // then - verify local state was updated
      const updatedRule = result.current.data.find(r => r.id === 1);
      expect(updatedRule?.threshold_minute).toBe(20);
    });

    it('SHOULD update multiple fields WHEN updateRule is called with multiple changes WHEN condition is met', async () => {
      // given
      const initialRule = createMockRule({ id: 1, threshold_minute: 10, status: true });
      const initialData: CFDRulesData = {
        globalRules: [initialRule],
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      // when
      await act(async () => {
        await result.current.updateRule(1, { threshold_minute: 20, status: false });
      });

      // then
      const updatedRule = result.current.data.find(r => r.id === 1);
      expect(updatedRule?.threshold_minute).toBe(20);
      expect(updatedRule?.status).toBe(false);
    });

    it('SHOULD update lastModified timestamp WHEN updateRule is called WHEN condition is met', async () => {
      // given
      const initialRule = createMockRule({ id: 1 });
      const initialData: CFDRulesData = {
        globalRules: [initialRule],
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      const beforeUpdate = result.current.data[0].lastModified;

      // when
      await act(async () => {
        await result.current.updateRule(1, { threshold_minute: 20 });
      });

      // then
      const afterUpdate = result.current.data[0].lastModified;
      expect(afterUpdate).not.toBe(beforeUpdate);
    });

    it('SHOULD handle non-existent rule ID gracefully WHEN updateRule is called WHEN condition is met', async () => {
      // given
      const initialRule = createMockRule({ id: 1 });
      const initialData: CFDRulesData = {
        globalRules: [initialRule],
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      // when
      await act(async () => {
        await result.current.updateRule(999, { threshold_minute: 20 });
      });

      // then - original data should remain unchanged
      const originalRule = result.current.data.find(r => r.id === 1);
      expect(originalRule?.threshold_minute).toBe(10);
      expect(result.current.data).toHaveLength(1);
    });
  });

  describe('Bulk Action', () => {
    it('SHOULD update local state to enable multiple rules WHEN bulkAction is called with enable WHEN condition is met', async () => {
      // given
      const rules = [
        createMockRule({ id: 1, status: false }),
        createMockRule({ id: 2, status: false }),
      ];
      const initialData: CFDRulesData = {
        globalRules: rules,
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      // when
      await act(async () => {
        await result.current.bulkAction('enable', [1, 2]);
      });

      // then - verify local state was updated
      expect(result.current.data.find(r => r.id === 1)?.status).toBe(true);
      expect(result.current.data.find(r => r.id === 2)?.status).toBe(true);
    });

    it('SHOULD update local state to disable multiple rules WHEN bulkAction is called with disable WHEN condition is met', async () => {
      // given
      const rules = [
        createMockRule({ id: 1, status: true }),
        createMockRule({ id: 2, status: true }),
      ];
      const initialData: CFDRulesData = {
        globalRules: rules,
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      // when
      await act(async () => {
        await result.current.bulkAction('disable', [1, 2]);
      });

      // then - verify local state was updated
      expect(result.current.data.find(r => r.id === 1)?.status).toBe(false);
      expect(result.current.data.find(r => r.id === 2)?.status).toBe(false);
    });

    it('SHOULD only update specified rules WHEN bulkAction is called WHEN condition is met', async () => {
      // given
      const rules = [
        createMockRule({ id: 1, status: false }),
        createMockRule({ id: 2, status: false }),
        createMockRule({ id: 3, status: false }),
      ];
      const initialData: CFDRulesData = {
        globalRules: rules,
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      // when
      await act(async () => {
        await result.current.bulkAction('enable', [1, 2]);
      });

      // then
      expect(result.current.data.find(r => r.id === 1)?.status).toBe(true);
      expect(result.current.data.find(r => r.id === 2)?.status).toBe(true);
      expect(result.current.data.find(r => r.id === 3)?.status).toBe(false);
    });

    it('SHOULD set isBulkActionInProgress flag WHEN bulkAction is running WHEN condition is met', async () => {
      // given
      const rules = [createMockRule({ id: 1, status: false })];
      const initialData: CFDRulesData = {
        globalRules: rules,
        campaignRules: [],
        siteRules: [],
        orphanedRules: [],
        conflictRules: [],
      };

      const { result } = renderHook(() => useCFDData(initialData));

      expect(result.current.isBulkActionInProgress).toBe(false);

      // when
      act(() => {
        result.current.bulkAction('enable', [1]);
      });

      // then - flag should be set during execution
      expect(result.current.isBulkActionInProgress).toBe(true);


      await waitFor(() => expect(result.current.isBulkActionInProgress).toBe(false));
    });
  });

  describe('Data Processing', () => {
    it('SHOULD process all rule types WHEN multiple types are provided WHEN condition is met', () => {
      // given
      const initialData: CFDRulesData = {
        globalRules: [createMockRule({ id: 1, config_level: 'GLOBAL' })],
        campaignRules: [createMockRule({ id: 2, config_level: 'CAMPAIGN' })],
        siteRules: [createMockRule({ id: 3, config_level: 'CAMPAIGN_SITE' })],
        orphanedRules: [createMockRule({ id: 4, config_level: 'GLOBAL' })],
        conflictRules: [createMockRule({ id: 5, config_level: 'CAMPAIGN' })],
      };

      // when
      const { result } = renderHook(() => useCFDData(initialData));

      // then
      expect(result.current.data).toHaveLength(5);
      expect(result.current.data.map(r => r.id).sort()).toEqual([1, 2, 3, 4, 5]);
    });
  });
});
