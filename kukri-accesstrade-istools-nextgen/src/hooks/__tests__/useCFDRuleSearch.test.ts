/**
 * useCFDRuleSearch Hook Tests
 * Tests CFD rule search functionality with filtering
 */

import {act, renderHook, waitFor} from '@testing-library/react';
import {useCFDRuleSearch} from '../useCFDRuleSearch';
import {CFDRuleWithInheritance} from '@/types/cfd';

describe('useCFDRuleSearch', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const createMockRule = (overrides?: Partial<CFDRuleWithInheritance>): CFDRuleWithInheritance => ({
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
    inheritedThresholds: {
      minute: { value: 10, source: 'Global', inherited: false, enabled: true },
      hour: { value: 100, source: 'Global', inherited: false, enabled: true },
      day: { value: 1000, source: 'Global', inherited: false, enabled: true },
    },
    inheritanceChain: [1],
    hasConflicts: false,
    isOrphaned: false,
    ...overrides,
  });

  describe('Initialization', () => {
    it('SHOULD initialize with empty state WHEN no initial data provided WHEN condition is met', () => {
      // when
      const { result } = renderHook(() => useCFDRuleSearch());

      // then
      expect(result.current.data).toEqual([]);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
      expect(result.current.hasSearched).toBe(false);
      expect(result.current.search).toBeInstanceOf(Function);
      expect(result.current.clearResults).toBeInstanceOf(Function);
    });

    it('SHOULD accept initial data WHEN provided WHEN condition is met', () => {
      // given
      const initialRules = [createMockRule({ id: 1 }), createMockRule({ id: 2 })];

      // when
      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // then - Initial data is stored but not displayed until search
      expect(result.current.data).toEqual([]);
      expect(result.current.hasSearched).toBe(false);
    });
  });

  describe('Search Functionality', () => {
    it('SHOULD filter by config level WHEN configLevel filter is provided WHEN condition is met', async () => {
      // given
      const initialRules = [
        createMockRule({ id: 1, config_level: 'GLOBAL' }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
        createMockRule({ id: 3, config_level: 'CAMPAIGN_SITE' }),
      ];

      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // when
      await act(async () => {
        const searchPromise = result.current.search({ configLevel: 'CAMPAIGN' });
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.data).toHaveLength(1);
      expect(result.current.data[0].config_level).toBe('CAMPAIGN');
      expect(result.current.hasSearched).toBe(true);
    });

    it('SHOULD show all rules WHEN configLevel is ALL WHEN condition is met', async () => {
      // given
      const initialRules = [
        createMockRule({ id: 1, config_level: 'GLOBAL' }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN' }),
      ];

      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // when
      await act(async () => {
        const searchPromise = result.current.search({ configLevel: 'ALL' });
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.data).toHaveLength(2);
    });

    it('SHOULD filter by campaign ID WHEN campaignId filter is provided WHEN condition is met', async () => {
      // given
      const initialRules = [
        createMockRule({ id: 1, campaign_id: 100 }),
        createMockRule({ id: 2, campaign_id: 200 }),
        createMockRule({ id: 3, campaign_id: null }),
      ];

      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // when
      await act(async () => {
        const searchPromise = result.current.search({ campaignId: '100' });
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.data).toHaveLength(1);
      expect(result.current.data[0].campaign_id).toBe(100);
    });

    it('SHOULD filter by site IDs WHEN siteIds filter is provided WHEN condition is met', async () => {
      // given
      const initialRules = [
        createMockRule({ id: 1, site_id: [1, 2] }),
        createMockRule({ id: 2, site_id: [3, 4] }),
        createMockRule({ id: 3, site_id: [] }),
      ];

      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // when
      await act(async () => {
        const searchPromise = result.current.search({ siteIds: '1, 2' });
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.data).toHaveLength(1);
      expect(result.current.data[0].site_id).toContain(1);
    });

    it('SHOULD filter by status WHEN status filter is ENABLE WHEN condition is met', async () => {
      // given
      const initialRules = [
        createMockRule({ id: 1, status: true }),
        createMockRule({ id: 2, status: false }),
      ];

      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // when
      await act(async () => {
        const searchPromise = result.current.search({ status: 'ENABLE' });
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.data).toHaveLength(1);
      expect(result.current.data[0].status).toBe(true);
    });

    it('SHOULD filter by status WHEN status filter is DISABLE WHEN condition is met', async () => {
      // given
      const initialRules = [
        createMockRule({ id: 1, status: true }),
        createMockRule({ id: 2, status: false }),
      ];

      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // when
      await act(async () => {
        const searchPromise = result.current.search({ status: 'DISABLE' });
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.data).toHaveLength(1);
      expect(result.current.data[0].status).toBe(false);
    });

    it('SHOULD apply multiple filters WHEN multiple filters provided WHEN condition is met', async () => {
      // given
      const initialRules = [
        createMockRule({ id: 1, config_level: 'CAMPAIGN', campaign_id: 100, status: true }),
        createMockRule({ id: 2, config_level: 'CAMPAIGN', campaign_id: 200, status: true }),
        createMockRule({ id: 3, config_level: 'GLOBAL', status: true }),
      ];

      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      // when
      await act(async () => {
        const searchPromise = result.current.search({
          configLevel: 'CAMPAIGN',
          campaignId: '100',
          status: 'ENABLE',
        });
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.data).toHaveLength(1);
      expect(result.current.data[0].id).toBe(1);
    });
  });

  describe('Loading States', () => {
    it('SHOULD set loading to true during search WHEN search is in progress WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => useCFDRuleSearch([]));

      // when
      act(() => {
        result.current.search({});
      });

      // then
      expect(result.current.loading).toBe(true);

      act(() => {
        jest.advanceTimersByTime(500);
      });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });
    });

    it('SHOULD set hasSearched to true WHEN search is performed WHEN condition is met', async () => {
      // given
      const { result } = renderHook(() => useCFDRuleSearch([]));

      // when
      await act(async () => {
        const searchPromise = result.current.search({});
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      // then
      expect(result.current.hasSearched).toBe(true);
    });
  });

  describe('Clear Results', () => {
    it('SHOULD clear search results WHEN clearResults is called WHEN condition is met', async () => {
      // given
      const initialRules = [createMockRule({ id: 1 })];
      const { result } = renderHook(() => useCFDRuleSearch(initialRules));

      await act(async () => {
        const searchPromise = result.current.search({});
        jest.advanceTimersByTime(500);
        await searchPromise;
      });

      expect(result.current.data).toHaveLength(1);
      expect(result.current.hasSearched).toBe(true);

      // when
      act(() => {
        result.current.clearResults();
      });

      // then
      expect(result.current.data).toEqual([]);
      expect(result.current.error).toBeNull();
      expect(result.current.hasSearched).toBe(false);
    });
  });
});
