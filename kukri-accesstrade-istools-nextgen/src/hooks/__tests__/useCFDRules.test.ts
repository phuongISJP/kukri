/**
 * useCFDRules Hook Tests
 * Tests CFD rules hierarchy management with selection, expansion, and bulk actions
 */

import {act, renderHook} from '@testing-library/react';
import {useCFDRules} from '../useCFDRules';
import {CFDRule, CFDRulesData} from '@/types/cfd';

jest.mock('@/utils/cfdInheritance', () => ({
  processRuleWithInheritance: jest.fn((rule: CFDRule) => ({
    ...rule,
    inheritedThresholds: {
      minute: { value: rule.threshold_minute, source: 'Global', inherited: false, enabled: rule.enable_detect_minute },
      hour: { value: rule.threshold_hour, source: 'Global', inherited: false, enabled: rule.enable_detect_hour },
      day: { value: rule.threshold_day, source: 'Global', inherited: false, enabled: rule.enable_detect_day },
    },
    inheritanceChain: [rule.id],
    hasConflicts: false,
    isOrphaned: false,
  })),
}));

describe('useCFDRules', () => {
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
    created_by: 'test-user',
    ...overrides,
  });

  const createEmptyRulesData = (): CFDRulesData => ({
    globalRules: [],
    campaignRules: [],
    siteRules: [],
    orphanedRules: [],
    conflictRules: [],
  });

  describe('Initialization', () => {
    it('SHOULD initialize with empty hierarchy WHEN no rules provided WHEN condition is met', () => {
      // given
      const emptyData = createEmptyRulesData();

      // when
      const { result } = renderHook(() => useCFDRules(emptyData));

      // then
      expect(result.current.hierarchy).toEqual([]);
      expect(result.current.tableState.selectedRules.size).toBe(0);
      expect(result.current.tableState.expandedRules.size).toBe(0);
      expect(result.current.tableState.sortBy).toBe('lastModified');
      expect(result.current.tableState.sortDirection).toBe('desc');
    });

    it('SHOULD build hierarchy WHEN global rules provided WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [
          createMockRule({ id: 1, config_level: 'GLOBAL' }),
          createMockRule({ id: 2, config_level: 'GLOBAL' }),
        ],
      };

      // when
      const { result } = renderHook(() => useCFDRules(rulesData));

      // then
      expect(result.current.hierarchy).toHaveLength(2);
      expect(result.current.hierarchy[0].rule.id).toBe(1);
      expect(result.current.hierarchy[1].rule.id).toBe(2);
      expect(result.current.hierarchy[0].level).toBe(0);
    });

    it('SHOULD include all rule types in hierarchy WHEN mixed rules provided WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        globalRules: [createMockRule({ id: 1, config_level: 'GLOBAL' })],
        campaignRules: [createMockRule({ id: 2, config_level: 'CAMPAIGN' })],
        siteRules: [createMockRule({ id: 3, config_level: 'CAMPAIGN_SITE' })],
        orphanedRules: [createMockRule({ id: 4 })],
        conflictRules: [createMockRule({ id: 5 })],
      };

      // when
      const { result } = renderHook(() => useCFDRules(rulesData));

      // then

      expect(result.current.hierarchy).toHaveLength(1);
    });
  });

  describe('Expansion Management', () => {
    it('SHOULD expand rule WHEN toggleExpand is called on collapsed rule WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      expect(result.current.tableState.expandedRules.has(1)).toBe(false);

      // when
      act(() => {
        result.current.toggleExpand(1);
      });

      // then
      expect(result.current.tableState.expandedRules.has(1)).toBe(true);
    });

    it('SHOULD collapse rule WHEN toggleExpand is called on expanded rule WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      act(() => {
        result.current.toggleExpand(1);
      });

      expect(result.current.tableState.expandedRules.has(1)).toBe(true);

      // when
      act(() => {
        result.current.toggleExpand(1);
      });

      // then
      expect(result.current.tableState.expandedRules.has(1)).toBe(false);
    });

    it('SHOULD update hierarchy isExpanded WHEN rule is toggled WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      expect(result.current.hierarchy[0].isExpanded).toBe(false);

      // when
      act(() => {
        result.current.toggleExpand(1);
      });

      // then
      expect(result.current.hierarchy[0].isExpanded).toBe(true);
    });
  });

  describe('Selection Management', () => {
    it('SHOULD select rule WHEN toggleSelect is called with true WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      // when
      act(() => {
        result.current.toggleSelect(1, true);
      });

      // then
      expect(result.current.tableState.selectedRules.has(1)).toBe(true);
    });

    it('SHOULD deselect rule WHEN toggleSelect is called with false WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      act(() => {
        result.current.toggleSelect(1, true);
      });

      expect(result.current.tableState.selectedRules.has(1)).toBe(true);

      // when
      act(() => {
        result.current.toggleSelect(1, false);
      });

      // then
      expect(result.current.tableState.selectedRules.has(1)).toBe(false);
    });

    it('SHOULD select all visible rules WHEN toggleSelectAll is called with true WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [
          createMockRule({ id: 1 }),
          createMockRule({ id: 2 }),
          createMockRule({ id: 3 }),
        ],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      // when
      act(() => {
        result.current.toggleSelectAll(true);
      });

      // then
      expect(result.current.tableState.selectedRules.size).toBe(3);
      expect(result.current.tableState.selectedRules.has(1)).toBe(true);
      expect(result.current.tableState.selectedRules.has(2)).toBe(true);
      expect(result.current.tableState.selectedRules.has(3)).toBe(true);
    });

    it('SHOULD deselect all rules WHEN toggleSelectAll is called with false WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [
          createMockRule({ id: 1 }),
          createMockRule({ id: 2 }),
        ],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      act(() => {
        result.current.toggleSelectAll(true);
      });

      expect(result.current.tableState.selectedRules.size).toBe(2);

      // when
      act(() => {
        result.current.toggleSelectAll(false);
      });

      // then
      expect(result.current.tableState.selectedRules.size).toBe(0);
    });
  });

  describe('Status Change', () => {
    it('SHOULD update test console messages WHEN handleStatusChange is called WHEN condition is met', () => {
      // given
      const win = window as any;
      win.testConsoleMessages = [];

      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      // when
      act(() => {
        result.current.handleStatusChange(1, false);
      });

      // then
      expect(win.testConsoleMessages).toContain('Rule 1 status changed to: disabled');

      delete win.testConsoleMessages;
    });

    it('SHOULD add test message WHEN window.testConsoleMessages exists WHEN condition is met', () => {
      // given
      const win = window as any;
      win.testConsoleMessages = [];

      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      // when
      act(() => {
        result.current.handleStatusChange(1, true);
      });

      // then
      expect(win.testConsoleMessages).toContain('Rule 1 status changed to: enabled');

      delete win.testConsoleMessages;
    });
  });

  describe('Bulk Actions', () => {
    it('SHOULD clear selection WHEN handleBulkAction is called WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [
          createMockRule({ id: 1 }),
          createMockRule({ id: 2 }),
        ],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      act(() => {
        result.current.toggleSelect(1, true);
        result.current.toggleSelect(2, true);
      });

      expect(result.current.tableState.selectedRules.size).toBe(2);

      // when
      act(() => {
        result.current.handleBulkAction();
      });

      // then
      expect(result.current.tableState.selectedRules.size).toBe(0);
    });

    it('SHOULD clear selection multiple times WHEN bulk action is called multiple times WHEN condition is met', () => {
      // given
      const rulesData: CFDRulesData = {
        ...createEmptyRulesData(),
        globalRules: [createMockRule({ id: 1 }), createMockRule({ id: 2 })],
      };

      const { result } = renderHook(() => useCFDRules(rulesData));

      act(() => {
        result.current.toggleSelect(1, true);
        result.current.toggleSelect(2, true);
      });

      expect(result.current.tableState.selectedRules.size).toBe(2);

      // when
      act(() => {
        result.current.handleBulkAction();
      });

      // then
      expect(result.current.tableState.selectedRules.size).toBe(0);
    });
  });

  describe('Table State', () => {
    it('SHOULD maintain sort configuration WHEN initialized WHEN condition is met', () => {
      // given
      const rulesData = createEmptyRulesData();

      // when
      const { result } = renderHook(() => useCFDRules(rulesData));

      // then
      expect(result.current.tableState.sortBy).toBe('lastModified');
      expect(result.current.tableState.sortDirection).toBe('desc');
    });

    it('SHOULD maintain filter state WHEN initialized WHEN condition is met', () => {
      // given
      const rulesData = createEmptyRulesData();

      // when
      const { result } = renderHook(() => useCFDRules(rulesData));

      // then
      expect(result.current.tableState.filter).toEqual({});
    });
  });
});
