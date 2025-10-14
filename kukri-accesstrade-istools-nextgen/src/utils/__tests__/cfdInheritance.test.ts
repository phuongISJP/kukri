/**
 * CFD Inheritance Logic Tests
 * Tests the complex 3-level hierarchy inheritance system (Global → Campaign → Site-Specific)
 */

import {
    buildInheritanceChain,
    calculateInheritedThresholds,
    detectThresholdConflicts,
    getDefaultValuesForLevel,
    processRuleWithInheritance,
    validateRule,
} from '../cfdInheritance';
import {CFDRule, CFDRuleWithInheritance} from '@/types/cfd';
import {createMockCFDRule, mockCampaignCFDRule, mockGlobalCFDRule, mockSiteCFDRule} from '@/__tests__/mocks/mock-data';

describe('cfdInheritance', () => {
  describe('calculateInheritedThresholds', () => {
    it('SHOULD use rule own thresholds WHEN all are defined WHEN condition is met', () => {
      // given
      const rule: CFDRule = {
        ...createMockCFDRule(),
        threshold_minute: 50,
        threshold_hour: 200,
        threshold_day: 1000,
        enable_detect_minute: true,
        enable_detect_hour: true,
        enable_detect_day: true,
      };

      // when
      const result = calculateInheritedThresholds(rule);

      // then
      expect(result.minute).toEqual({
        value: 50,
        source: 'Global',
        inherited: false,
        enabled: true,
      });
      expect(result.hour).toEqual({
        value: 200,
        source: 'Global',
        inherited: false,
        enabled: true,
      });
      expect(result.day).toEqual({
        value: 1000,
        source: 'Global',
        inherited: false,
        enabled: true,
      });
    });

    it('SHOULD inherit from parent WHEN thresholds are null WHEN condition is met', () => {
      // given
      const globalRule: CFDRuleWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minute: { value: 100, source: 'Global', inherited: false, enabled: true },
          hour: { value: 500, source: 'Global', inherited: false, enabled: true },
          day: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      const campaignRule: CFDRule = {
        ...mockCampaignCFDRule,
        threshold_minute: 50,
        threshold_hour: null,
        threshold_day: null,
      };

      // when
      const result = calculateInheritedThresholds(campaignRule, globalRule);

      // then
      expect(result.minute).toEqual({
        value: 50,
        source: 'Campaign',
        inherited: false,
        enabled: true,
      });
      expect(result.hour).toEqual({
        value: 500,
        source: 'Global',
        inherited: true,
        enabled: true,
      });
      expect(result.day).toEqual({
        value: 2000,
        source: 'Global',
        inherited: true,
        enabled: true,
      });
    });

    it('SHOULD inherit from grandparent WHEN parent and rule thresholds are null WHEN condition is met', () => {
      // given
      const globalRule: CFDRuleWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minute: { value: 100, source: 'Global', inherited: false, enabled: true },
          hour: { value: 500, source: 'Global', inherited: false, enabled: true },
          day: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      const campaignRule: CFDRuleWithInheritance = {
        ...mockCampaignCFDRule,
        threshold_minute: null,
        threshold_hour: 300,
        threshold_day: null,
        inheritedThresholds: {
          minute: { value: 100, source: 'Global', inherited: true, enabled: true },
          hour: { value: 300, source: 'Campaign', inherited: false, enabled: true },
          day: { value: 2000, source: 'Global', inherited: true, enabled: true },
        },
        inheritanceChain: [100, 2],
        hasConflicts: false,
        isOrphaned: false,
      };

      const siteRule: CFDRule = {
        ...mockSiteCFDRule,
        threshold_minute: null,
        threshold_hour: null,
        threshold_day: 800,
      };

      // when
      const result = calculateInheritedThresholds(siteRule, campaignRule, globalRule);

      // then
      expect(result.minute).toEqual({
        value: 100,
        source: 'Global',
        inherited: true,
        enabled: true,
      });
      expect(result.hour).toEqual({
        value: 300,
        source: 'Campaign',
        inherited: true,
        enabled: true,
      });
      expect(result.day).toEqual({
        value: 800,
        source: 'Site-Specific',
        inherited: false,
        enabled: false,
      });
    });

    it('SHOULD respect enable flags from original rule WHEN calculating thresholds WHEN condition is met', () => {
      // given
      const rule: CFDRule = {
        ...createMockCFDRule(),
        threshold_minute: 50,
        threshold_hour: 200,
        threshold_day: 1000,
        enable_detect_minute: true,
        enable_detect_hour: false,
        enable_detect_day: true,
      };

      // when
      const result = calculateInheritedThresholds(rule);

      // then
      expect(result.minute.enabled).toBe(true);
      expect(result.hour.enabled).toBe(false);
      expect(result.day.enabled).toBe(true);
    });
  });

  describe('buildInheritanceChain', () => {
    it('SHOULD build single-level chain for GLOBAL rules WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDRule = {
        ...mockGlobalCFDRule,
        id: 1,
        config_level: 'GLOBAL',
      };

      // when
      const chain = buildInheritanceChain(rule);

      // then
      expect(chain).toEqual([1]);
    });

    it('SHOULD build two-level chain for CAMPAIGN rules WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDRule = {
        ...mockCampaignCFDRule,
        id: 2,
        campaign_id: 100,
        config_level: 'CAMPAIGN',
      };

      // when
      const chain = buildInheritanceChain(rule);

      // then
      expect(chain).toEqual([100, 2]);
    });

    it('SHOULD build three-level chain for CAMPAIGN_SITE rules with single site WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDRule = {
        ...mockSiteCFDRule,
        id: 3,
        campaign_id: 100,
        site_id: [200],
        config_level: 'CAMPAIGN_SITE',
      };

      // when
      const chain = buildInheritanceChain(rule);

      // then
      expect(chain).toEqual([100, 200, 3]);
    });

    it('SHOULD handle multiple site IDs in chain WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDRule = {
        ...mockSiteCFDRule,
        id: 3,
        campaign_id: 100,
        site_id: [200, 201, 202],
        config_level: 'CAMPAIGN_SITE',
      };

      // when
      const chain = buildInheritanceChain(rule);

      // then
      expect(chain).toEqual([100, 200, 201, 202, 3]);
    });
  });

  describe('detectThresholdConflicts', () => {
    it('SHOULD detect no conflicts WHEN minute <= hour <= day WHEN condition is met', () => {
      // given
      const thresholds: CFDRuleWithInheritance['inheritedThresholds'] = {
        minute: { value: 50, source: 'Global', inherited: false, enabled: true },
        hour: { value: 200, source: 'Global', inherited: false, enabled: true },
        day: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(false);
    });

    it('SHOULD detect conflict WHEN minute > hour WHEN condition is met', () => {
      // given
      const thresholds: CFDRuleWithInheritance['inheritedThresholds'] = {
        minute: { value: 300, source: 'Site-Specific', inherited: false, enabled: true },
        hour: { value: 200, source: 'Campaign', inherited: false, enabled: true },
        day: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(true);
    });

    it('SHOULD detect conflict WHEN hour > day WHEN condition is met', () => {
      // given
      const thresholds: CFDRuleWithInheritance['inheritedThresholds'] = {
        minute: { value: 50, source: 'Global', inherited: false, enabled: true },
        hour: { value: 1200, source: 'Campaign', inherited: false, enabled: true },
        day: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(true);
    });

    it('SHOULD detect conflict WHEN minute > day WHEN condition is met', () => {
      // given
      const thresholds: CFDRuleWithInheritance['inheritedThresholds'] = {
        minute: { value: 1500, source: 'Site-Specific', inherited: false, enabled: true },
        hour: { value: null, source: 'Global', inherited: false, enabled: false },
        day: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(true);
    });

    it('SHOULD not detect conflicts WHEN thresholds are null WHEN condition is met', () => {
      // given
      const thresholds: CFDRuleWithInheritance['inheritedThresholds'] = {
        minute: { value: null, source: 'Global', inherited: false, enabled: false },
        hour: { value: null, source: 'Global', inherited: false, enabled: false },
        day: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(false);
    });
  });

  describe('processRuleWithInheritance', () => {
    it('SHOULD process rule with complete inheritance information WHEN processRuleWithInheritance is called WHEN condition is met', () => {
      // given
      const globalRule: CFDRuleWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minute: { value: 100, source: 'Global', inherited: false, enabled: true },
          hour: { value: 500, source: 'Global', inherited: false, enabled: true },
          day: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      const campaignRule: CFDRule = {
        ...mockCampaignCFDRule,
        id: 2,
        campaign_id: 100,
        threshold_minute: 50,
        threshold_hour: null,
        threshold_day: null,
      };

      // when
      const result = processRuleWithInheritance(campaignRule, globalRule);

      // then
      expect(result.inheritedThresholds.minute.value).toBe(50);
      expect(result.inheritedThresholds.hour.value).toBe(500);
      expect(result.inheritedThresholds.day.value).toBe(2000);
      expect(result.inheritanceChain).toEqual([100, 2]);
      expect(result.hasConflicts).toBe(false);
      expect(result.isOrphaned).toBe(false);
    });

    it('SHOULD detect conflicts in processed rule WHEN processRuleWithInheritance is called WHEN condition is met', () => {
      // given
      const rule: CFDRule = {
        ...createMockCFDRule(),
        threshold_minute: 600,
        threshold_hour: 200,
        threshold_day: 1000,
        enable_detect_minute: true,
        enable_detect_hour: true,
        enable_detect_day: true,
      };

      // when
      const result = processRuleWithInheritance(rule);

      // then
      expect(result.hasConflicts).toBe(true);
    });
  });

  describe('validateRule', () => {
    it('SHOULD return no warnings for valid rule WHEN validateRule is called WHEN condition is met', () => {
      // given
      const rule: CFDRuleWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minute: { value: 100, source: 'Global', inherited: false, enabled: true },
          hour: { value: 500, source: 'Global', inherited: false, enabled: true },
          day: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      // when
      const warnings = validateRule(rule);

      // then
      expect(warnings).toEqual([]);
    });

    it('SHOULD warn about orphaned rule WHEN validateRule is called WHEN condition is met', () => {
      // given
      const rule: CFDRuleWithInheritance = {
        ...mockCampaignCFDRule,
        inheritedThresholds: {
          minute: { value: 100, source: 'Global', inherited: false, enabled: true },
          hour: { value: 500, source: 'Global', inherited: false, enabled: true },
          day: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [100, 2],
        hasConflicts: false,
        isOrphaned: true,
      };

      // when
      const warnings = validateRule(rule);

      // then
      expect(warnings).toContain('Missing parent rule in hierarchy');
    });

    it('SHOULD warn about threshold conflicts WHEN validateRule is called WHEN condition is met', () => {
      // given
      const rule: CFDRuleWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minute: { value: 600, source: 'Global', inherited: false, enabled: true },
          hour: { value: 200, source: 'Global', inherited: false, enabled: true },
          day: { value: 1000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: true,
        isOrphaned: false,
      };

      // when
      const warnings = validateRule(rule);

      // then
      expect(warnings).toContain('Minute threshold exceeds hour threshold');
    });

    it('SHOULD warn WHEN no thresholds are defined WHEN condition is met', () => {
      // given
      const rule: CFDRuleWithInheritance = {
        ...createMockCFDRule(),
        inheritedThresholds: {
          minute: { value: null, source: 'Global', inherited: false, enabled: false },
          hour: { value: null, source: 'Global', inherited: false, enabled: false },
          day: { value: null, source: 'Global', inherited: false, enabled: false },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      // when
      const warnings = validateRule(rule);

      // then
      expect(warnings).toContain('No thresholds defined for this rule');
    });

    it('SHOULD return multiple warnings WHEN multiple issues exist WHEN condition is met', () => {
      // given
      const rule: CFDRuleWithInheritance = {
        ...createMockCFDRule(),
        inheritedThresholds: {
          minute: { value: 600, source: 'Global', inherited: false, enabled: true },
          hour: { value: 200, source: 'Global', inherited: false, enabled: true },
          day: { value: 100, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: true,
        isOrphaned: true,
      };

      // when
      const warnings = validateRule(rule);

      // then
      expect(warnings.length).toBeGreaterThan(1);
      expect(warnings).toContain('Missing parent rule in hierarchy');
      expect(warnings).toContain('Minute threshold exceeds hour threshold');
      expect(warnings).toContain('Hour threshold exceeds day threshold');
    });
  });

  describe('getDefaultValuesForLevel', () => {
    const allRules: CFDRule[] = [mockGlobalCFDRule, mockCampaignCFDRule, mockSiteCFDRule];

    it('SHOULD return empty defaults for GLOBAL level WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('GLOBAL', null, allRules);

      // then
      expect(defaults.threshold_minute).toBe('');
      expect(defaults.threshold_hour).toBe('');
      expect(defaults.threshold_day).toBe('');
      expect(defaults.email_recipients).toBe('');
      expect(defaults.inheritanceSource).toBeNull();
      expect(defaults.inheritedFromRuleId).toBeNull();
    });

    it('SHOULD inherit from GLOBAL for CAMPAIGN level WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN', null, allRules);

      // then
      expect(defaults.threshold_minute).toBe('100');
      expect(defaults.threshold_hour).toBe('500');
      expect(defaults.threshold_day).toBe('2000');
      expect(defaults.enable_detect_minute).toBe(true);
      expect(defaults.inheritanceSource).toBe('GLOBAL');
      expect(defaults.inheritedFromRuleId).toBe(1);
    });

    it('SHOULD inherit from matching CAMPAIGN for CAMPAIGN_SITE level WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN_SITE', 100, allRules);

      // then

      expect(defaults.threshold_minute).toBe('50');
      expect(defaults.inheritanceSource).toBe('CAMPAIGN');
      expect(defaults.inheritedFromRuleId).toBe(2);
    });

    it('SHOULD fall back to GLOBAL for CAMPAIGN_SITE if no matching campaign WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN_SITE', 999, allRules);

      // then
      expect(defaults.threshold_minute).toBe('100');
      expect(defaults.inheritanceSource).toBe('GLOBAL');
      expect(defaults.inheritedFromRuleId).toBe(1);
    });

    it('SHOULD return empty defaults if no global rule exists WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // given
      const emptyRules: CFDRule[] = [];

      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN', null, emptyRules);

      // then
      expect(defaults.threshold_minute).toBe('');
      expect(defaults.inheritanceSource).toBeNull();
      expect(defaults.inheritedFromRuleId).toBeNull();
    });

    it('SHOULD handle email_recipients array correctly WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN', null, allRules);

      // then
      expect(defaults.email_recipients).toBe('admin@accesstrade.com');
    });
  });
});
