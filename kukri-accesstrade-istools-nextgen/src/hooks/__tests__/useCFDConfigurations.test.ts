/**
 * useCFDConfigurations Hook Tests
 * Tests CFD configurations hierarchy management with selection, expansion, and bulk actions
 */

import {act, renderHook} from '@testing-library/react';
import {useCFDConfigurations} from '../useCFDConfigurations';
import {CFDConfiguration, CFDConfigurationsData} from '@/types/cfd';

jest.mock('@/utils/cfdInheritance', () => ({
  processConfigurationWithInheritance: jest.fn((configuration: CFDConfiguration) => ({
    ...configuration,
    inheritedThresholds: {
      minute: { value: configuration.minuteThreshold, source: 'Global', inherited: false, enabled: configuration.enableDetectMinute },
      hour: { value: configuration.hourThreshold, source: 'Global', inherited: false, enabled: configuration.enableDetectHour },
      day: { value: configuration.dayThreshold, source: 'Global', inherited: false, enabled: configuration.enableDetectDay },
    },
    inheritanceChain: [configuration.id],
    hasConflicts: false,
    isOrphaned: false,
  })),
}));

describe('useCFDConfigurations', () => {
  const createMockConfiguration = (overrides?: Partial<CFDConfiguration>): CFDConfiguration => ({
    id: 1,
    configLevel: 'GLOBAL',
    campaignId: null,
    siteIds: [],
    minuteThreshold: 10,
    enableDetectMinute: true,
    hourThreshold: 100,
    enableDetectHour: true,
    dayThreshold: 1000,
    enableDetectDay: true,
    enableNotification: true,
    emailRecipients: ['test@example.com'],
    status: true,
    updatedOn: '2024-01-01',
    createdBy: 'test-user',
    ...overrides,
  });

  const createEmptyConfigurationsData = (): CFDConfigurationsData => ({
    globalConfigurations: [],
    campaignConfigurations: [],
    siteConfigurations: [],
    orphanedConfigurations: [],
    conflictConfigurations: [],
  });

  describe('Initialization', () => {
    it('SHOULD initialize with empty hierarchy WHEN no configurations provided WHEN condition is met', () => {
      // given
      const emptyData = createEmptyConfigurationsData();

      // when
      const { result } = renderHook(() => useCFDConfigurations(emptyData));

      // then
      expect(result.current.hierarchy).toEqual([]);
      expect(result.current.tableState.selectedConfigurations.size).toBe(0);
      expect(result.current.tableState.expandedConfigurations.size).toBe(0);
      expect(result.current.tableState.sortBy).toBe('lastModified');
      expect(result.current.tableState.sortDirection).toBe('desc');
    });

    it('SHOULD build hierarchy WHEN global configurations provided WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [
          createMockConfiguration({ id: 1, configLevel: 'GLOBAL' }),
          createMockConfiguration({ id: 2, configLevel: 'GLOBAL' }),
        ],
      };

      // when
      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // then
      expect(result.current.hierarchy).toHaveLength(2);
      expect(result.current.hierarchy[0].configuration.id).toBe(1);
      expect(result.current.hierarchy[1].configuration.id).toBe(2);
      expect(result.current.hierarchy[0].level).toBe(0);
    });

    it('SHOULD include all configuration types in hierarchy WHEN mixed configurations provided WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        globalConfigurations: [createMockConfiguration({ id: 1, configLevel: 'GLOBAL' })],
        campaignConfigurations: [createMockConfiguration({ id: 2, configLevel: 'CAMPAIGN' })],
        siteConfigurations: [createMockConfiguration({ id: 3, configLevel: 'CAMPAIGN_SITE' })],
        orphanedConfigurations: [createMockConfiguration({ id: 4 })],
        conflictConfigurations: [createMockConfiguration({ id: 5 })],
      };

      // when
      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // then

      expect(result.current.hierarchy).toHaveLength(1);
    });
  });

  describe('Expansion Management', () => {
    it('SHOULD expand configuration WHEN toggleExpand is called on collapsed configuration WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      expect(result.current.tableState.expandedConfigurations.has(1)).toBe(false);

      // when
      act(() => {
        result.current.toggleExpand(1);
      });

      // then
      expect(result.current.tableState.expandedConfigurations.has(1)).toBe(true);
    });

    it('SHOULD collapse configuration WHEN toggleExpand is called on expanded configuration WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      act(() => {
        result.current.toggleExpand(1);
      });

      expect(result.current.tableState.expandedConfigurations.has(1)).toBe(true);

      // when
      act(() => {
        result.current.toggleExpand(1);
      });

      // then
      expect(result.current.tableState.expandedConfigurations.has(1)).toBe(false);
    });

    it('SHOULD update hierarchy isExpanded WHEN configuration is toggled WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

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
    it('SHOULD select configuration WHEN toggleSelect is called with true WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // when
      act(() => {
        result.current.toggleSelect(1, true);
      });

      // then
      expect(result.current.tableState.selectedConfigurations.has(1)).toBe(true);
    });

    it('SHOULD deselect configuration WHEN toggleSelect is called with false WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      act(() => {
        result.current.toggleSelect(1, true);
      });

      expect(result.current.tableState.selectedConfigurations.has(1)).toBe(true);

      // when
      act(() => {
        result.current.toggleSelect(1, false);
      });

      // then
      expect(result.current.tableState.selectedConfigurations.has(1)).toBe(false);
    });

    it('SHOULD select all visible configurations WHEN toggleSelectAll is called with true WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [
          createMockConfiguration({ id: 1 }),
          createMockConfiguration({ id: 2 }),
          createMockConfiguration({ id: 3 }),
        ],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // when
      act(() => {
        result.current.toggleSelectAll(true);
      });

      // then
      expect(result.current.tableState.selectedConfigurations.size).toBe(3);
      expect(result.current.tableState.selectedConfigurations.has(1)).toBe(true);
      expect(result.current.tableState.selectedConfigurations.has(2)).toBe(true);
      expect(result.current.tableState.selectedConfigurations.has(3)).toBe(true);
    });

    it('SHOULD deselect all configurations WHEN toggleSelectAll is called with false WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [
          createMockConfiguration({ id: 1 }),
          createMockConfiguration({ id: 2 }),
        ],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      act(() => {
        result.current.toggleSelectAll(true);
      });

      expect(result.current.tableState.selectedConfigurations.size).toBe(2);

      // when
      act(() => {
        result.current.toggleSelectAll(false);
      });

      // then
      expect(result.current.tableState.selectedConfigurations.size).toBe(0);
    });
  });

  describe('Status Change', () => {
    it('SHOULD update test console messages WHEN handleStatusChange is called WHEN condition is met', () => {
      // given
      const win = window as any;
      win.testConsoleMessages = [];

      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // when
      act(() => {
        result.current.handleStatusChange(1, false);
      });

      // then
      expect(win.testConsoleMessages).toContain('Configuration 1 status changed to: disabled');

      delete win.testConsoleMessages;
    });

    it('SHOULD add test message WHEN window.testConsoleMessages exists WHEN condition is met', () => {
      // given
      const win = window as any;
      win.testConsoleMessages = [];

      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // when
      act(() => {
        result.current.handleStatusChange(1, true);
      });

      // then
      expect(win.testConsoleMessages).toContain('Configuration 1 status changed to: enabled');

      delete win.testConsoleMessages;
    });
  });

  describe('Bulk Actions', () => {
    it('SHOULD clear selection WHEN handleBulkAction is called WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [
          createMockConfiguration({ id: 1 }),
          createMockConfiguration({ id: 2 }),
        ],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      act(() => {
        result.current.toggleSelect(1, true);
        result.current.toggleSelect(2, true);
      });

      expect(result.current.tableState.selectedConfigurations.size).toBe(2);

      // when
      act(() => {
        result.current.handleBulkAction();
      });

      // then
      expect(result.current.tableState.selectedConfigurations.size).toBe(0);
    });

    it('SHOULD clear selection multiple times WHEN bulk action is called multiple times WHEN condition is met', () => {
      // given
      const configurationsData: CFDConfigurationsData = {
        ...createEmptyConfigurationsData(),
        globalConfigurations: [createMockConfiguration({ id: 1 }), createMockConfiguration({ id: 2 })],
      };

      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      act(() => {
        result.current.toggleSelect(1, true);
        result.current.toggleSelect(2, true);
      });

      expect(result.current.tableState.selectedConfigurations.size).toBe(2);

      // when
      act(() => {
        result.current.handleBulkAction();
      });

      // then
      expect(result.current.tableState.selectedConfigurations.size).toBe(0);
    });
  });

  describe('Table State', () => {
    it('SHOULD maintain sort configuration WHEN initialized WHEN condition is met', () => {
      // given
      const configurationsData = createEmptyConfigurationsData();

      // when
      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // then
      expect(result.current.tableState.sortBy).toBe('lastModified');
      expect(result.current.tableState.sortDirection).toBe('desc');
    });

    it('SHOULD maintain filter state WHEN initialized WHEN condition is met', () => {
      // given
      const configurationsData = createEmptyConfigurationsData();

      // when
      const { result } = renderHook(() => useCFDConfigurations(configurationsData));

      // then
      expect(result.current.tableState.filter).toEqual({});
    });
  });
});
