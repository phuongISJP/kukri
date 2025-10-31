/**
 * CFD Inheritance Logic Tests
 * Tests the complex 3-level hierarchy inheritance system (Global → Campaign → Site-Specific)
 */

import {
    buildInheritanceChain,
    calculateInheritedThresholds,
    detectThresholdConflicts,
    getDefaultValuesForLevel,
    processConfigurationWithInheritance,
    validateRule,
} from '../cfdInheritance';
import {CFDConfiguration, CFDConfigurationWithInheritance} from '@/types/cfd';
import {createMockCFDRule, mockCampaignCFDRule, mockGlobalCFDRule, mockSiteCFDRule} from '@/__tests__/mocks/mock-data';

describe('cfdInheritance', () => {
  describe('calculateInheritedThresholds', () => {
    it('SHOULD use rule own thresholds WHEN all are defined WHEN condition is met', () => {
      // given
      const rule: CFDConfiguration = {
        ...createMockCFDRule(),
        minuteThreshold: 50,
        hourThreshold: 200,
        dayThreshold: 1000,
        enableDetectMinute: true,
        enableDetectHour: true,
        enableDetectDay: true,
      };

      // when
      const result = calculateInheritedThresholds(rule);

      // then
      expect(result.minuteThreshold).toEqual({
        value: 50,
        source: 'Global',
        inherited: false,
        enabled: true,
      });
      expect(result.hourThreshold).toEqual({
        value: 200,
        source: 'Global',
        inherited: false,
        enabled: true,
      });
      expect(result.dayThreshold).toEqual({
        value: 1000,
        source: 'Global',
        inherited: false,
        enabled: true,
      });
    });

    it('SHOULD inherit from parent WHEN thresholds are null WHEN condition is met', () => {
      // given
      const globalRule: CFDConfigurationWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minuteThreshold: { value: 100, source: 'Global', inherited: false, enabled: true },
          hourThreshold: { value: 500, source: 'Global', inherited: false, enabled: true },
          dayThreshold: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      const campaignRule: CFDConfiguration = {
        ...mockCampaignCFDRule,
        minuteThreshold: 50,
        hourThreshold: 0,
        dayThreshold: 0,
      };

      // when
      const result = calculateInheritedThresholds(campaignRule, globalRule);

      // then
      expect(result.minuteThreshold).toEqual({
        value: 50,
        source: 'Campaign',
        inherited: false,
        enabled: true,
      });
      expect(result.hourThreshold).toEqual({
        value: 500,
        source: 'Global',
        inherited: true,
        enabled: true,
      });
      expect(result.dayThreshold).toEqual({
        value: 2000,
        source: 'Global',
        inherited: true,
        enabled: true,
      });
    });

    it('SHOULD inherit from grandparent WHEN parent and rule thresholds are null WHEN condition is met', () => {
      // given
      const globalRule: CFDConfigurationWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minuteThreshold: { value: 100, source: 'Global', inherited: false, enabled: true },
          hourThreshold: { value: 500, source: 'Global', inherited: false, enabled: true },
          dayThreshold: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      const campaignRule: CFDConfigurationWithInheritance = {
        ...mockCampaignCFDRule,
        minuteThreshold: 0,
        hourThreshold: 300,
        dayThreshold: 0,
        inheritedThresholds: {
          minuteThreshold: { value: 100, source: 'Global', inherited: true, enabled: true },
          hourThreshold: { value: 300, source: 'Campaign', inherited: false, enabled: true },
          dayThreshold: { value: 2000, source: 'Global', inherited: true, enabled: true },
        },
        inheritanceChain: [100, 2],
        hasConflicts: false,
        isOrphaned: false,
      };

      const siteRule: CFDConfiguration = {
        ...mockSiteCFDRule,
        minuteThreshold: 0,
        enableDetectMinute: false,
        hourThreshold: 0,
        enableDetectHour: false,
        dayThreshold: 800,
        enableDetectDay: true,
      };

      // when
      const result = calculateInheritedThresholds(siteRule, campaignRule, globalRule);

      // then
      expect(result.minuteThreshold).toEqual({
        value: 100,
        source: 'Global',
        inherited: true,
        enabled: true,
      });
      expect(result.hourThreshold).toEqual({
        value: 300,
        source: 'Campaign',
        inherited: true,
        enabled: true,
      });
      expect(result.dayThreshold).toEqual({
        value: 800,
        source: 'Site-Specific',
        inherited: false,
        enabled: true,
      });
    });

    it('SHOULD respect enable flags from original rule WHEN calculating thresholds WHEN condition is met', () => {
      // given
      const rule: CFDConfiguration = {
        ...createMockCFDRule(),
        minuteThreshold: 50,
        hourThreshold: 200,
        dayThreshold: 1000,
        enableDetectMinute: true,
        enableDetectHour: false,
        enableDetectDay: true,
      };

      // when
      const result = calculateInheritedThresholds(rule);

      // then
      expect(result.minuteThreshold.enabled).toBe(true);
      expect(result.hourThreshold.enabled).toBe(false);
      expect(result.dayThreshold.enabled).toBe(true);
    });
  });

  describe('buildInheritanceChain', () => {
    it('SHOULD build single-level chain for GLOBAL rules WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDConfiguration = {
        ...mockGlobalCFDRule,
        id: 1,
        configLevel: 'GLOBAL',
      };

      // when
      const chain = buildInheritanceChain(rule);

      // then
      expect(chain).toEqual([1]);
    });

    it('SHOULD build two-level chain for CAMPAIGN rules WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDConfiguration = {
        ...mockCampaignCFDRule,
        id: 2,
        campaignId: 100,
        configLevel: 'CAMPAIGN',
      };

      // when
      const chain = buildInheritanceChain(rule);

      // then
      expect(chain).toEqual([100, 2]);
    });

    it('SHOULD build three-level chain for CAMPAIGN_SITE rules with single site WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDConfiguration = {
        ...mockSiteCFDRule,
        id: 3,
        campaignId: 100,
        siteIds: [200],
        configLevel: 'CAMPAIGN_SITE',
      };

      // when
      const chain = buildInheritanceChain(rule);

      // then
      expect(chain).toEqual([100, 200, 3]);
    });

    it('SHOULD handle multiple site IDs in chain WHEN buildInheritanceChain is called WHEN condition is met', () => {
      // given
      const rule: CFDConfiguration = {
        ...mockSiteCFDRule,
        id: 3,
        campaignId: 100,
        siteIds: [200, 201, 202],
        configLevel: 'CAMPAIGN_SITE',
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
      const thresholds: CFDConfigurationWithInheritance['inheritedThresholds'] = {
        minuteThreshold: { value: 50, source: 'Global', inherited: false, enabled: true },
        hourThreshold: { value: 200, source: 'Global', inherited: false, enabled: true },
        dayThreshold: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(false);
    });

    it('SHOULD detect conflict WHEN minute > hour WHEN condition is met', () => {
      // given
      const thresholds: CFDConfigurationWithInheritance['inheritedThresholds'] = {
        minuteThreshold: { value: 300, source: 'Site-Specific', inherited: false, enabled: true },
        hourThreshold: { value: 200, source: 'Campaign', inherited: false, enabled: true },
        dayThreshold: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(true);
    });

    it('SHOULD detect conflict WHEN hour > day WHEN condition is met', () => {
      // given
      const thresholds: CFDConfigurationWithInheritance['inheritedThresholds'] = {
        minuteThreshold: { value: 50, source: 'Global', inherited: false, enabled: true },
        hourThreshold: { value: 1200, source: 'Campaign', inherited: false, enabled: true },
        dayThreshold: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(true);
    });

    it('SHOULD detect conflict WHEN minute > day WHEN condition is met', () => {
      // given
      const thresholds: CFDConfigurationWithInheritance['inheritedThresholds'] = {
        minuteThreshold: { value: 1500, source: 'Site-Specific', inherited: false, enabled: true },
        hourThreshold: { value: null, source: 'Global', inherited: false, enabled: false },
        dayThreshold: { value: 1000, source: 'Global', inherited: false, enabled: true },
      };

      // when
      const hasConflicts = detectThresholdConflicts(thresholds);

      // then
      expect(hasConflicts).toBe(true);
    });

    it('SHOULD not detect conflicts WHEN thresholds are null WHEN condition is met', () => {
      // given
      const thresholds: CFDConfigurationWithInheritance['inheritedThresholds'] = {
        minuteThreshold: { value: null, source: 'Global', inherited: false, enabled: false },
        hourThreshold: { value: null, source: 'Global', inherited: false, enabled: false },
        dayThreshold: { value: 1000, source: 'Global', inherited: false, enabled: true },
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
      const globalRule: CFDConfigurationWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minuteThreshold: { value: 100, source: 'Global', inherited: false, enabled: true },
          hourThreshold: { value: 500, source: 'Global', inherited: false, enabled: true },
          dayThreshold: { value: 2000, source: 'Global', inherited: false, enabled: true },
        },
        inheritanceChain: [1],
        hasConflicts: false,
        isOrphaned: false,
      };

      const campaignRule: CFDConfiguration = {
        ...mockCampaignCFDRule,
        id: 2,
        campaignId: 100,
        minuteThreshold: 50,
        hourThreshold: 0,
        dayThreshold: 0,
      };

      // when
      const result = processConfigurationWithInheritance(campaignRule, globalRule);

      // then
      expect(result.inheritedThresholds.minuteThreshold.value).toBe(50);
      expect(result.inheritedThresholds.hourThreshold.value).toBe(500);
      expect(result.inheritedThresholds.dayThreshold.value).toBe(2000);
      expect(result.inheritanceChain).toEqual([100, 2]);
      expect(result.hasConflicts).toBe(false);
      expect(result.isOrphaned).toBe(false);
    });

    it('SHOULD detect conflicts in processed rule WHEN processRuleWithInheritance is called WHEN condition is met', () => {
      // given
      const rule: CFDConfiguration = {
        ...createMockCFDRule(),
        minuteThreshold: 600,
        hourThreshold: 200,
        dayThreshold: 1000,
        enableDetectMinute: true,
        enableDetectHour: true,
        enableDetectDay: true,
      };

      // when
      const result = processConfigurationWithInheritance(rule);

      // then
      expect(result.hasConflicts).toBe(true);
    });
  });

  describe('validateRule', () => {
    it('SHOULD return no warnings for valid rule WHEN validateRule is called WHEN condition is met', () => {
      // given
      const rule: CFDConfigurationWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minuteThreshold: { value: 100, source: 'Global', inherited: false, enabled: true },
          hourThreshold: { value: 500, source: 'Global', inherited: false, enabled: true },
          dayThreshold: { value: 2000, source: 'Global', inherited: false, enabled: true },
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
      const rule: CFDConfigurationWithInheritance = {
        ...mockCampaignCFDRule,
        inheritedThresholds: {
          minuteThreshold: { value: 100, source: 'Global', inherited: false, enabled: true },
          hourThreshold: { value: 500, source: 'Global', inherited: false, enabled: true },
          dayThreshold: { value: 2000, source: 'Global', inherited: false, enabled: true },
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
      const rule: CFDConfigurationWithInheritance = {
        ...mockGlobalCFDRule,
        inheritedThresholds: {
          minuteThreshold: { value: 600, source: 'Global', inherited: false, enabled: true },
          hourThreshold: { value: 200, source: 'Global', inherited: false, enabled: true },
          dayThreshold: { value: 1000, source: 'Global', inherited: false, enabled: true },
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
      const rule: CFDConfigurationWithInheritance = {
        ...createMockCFDRule(),
        inheritedThresholds: {
          minuteThreshold: { value: null, source: 'Global', inherited: false, enabled: false },
          hourThreshold: { value: null, source: 'Global', inherited: false, enabled: false },
          dayThreshold: { value: null, source: 'Global', inherited: false, enabled: false },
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
      const rule: CFDConfigurationWithInheritance = {
        ...createMockCFDRule(),
        inheritedThresholds: {
          minuteThreshold: { value: 600, source: 'Global', inherited: false, enabled: true },
          hourThreshold: { value: 200, source: 'Global', inherited: false, enabled: true },
          dayThreshold: { value: 100, source: 'Global', inherited: false, enabled: true },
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
    const allRules: CFDConfiguration[] = [mockGlobalCFDRule, mockCampaignCFDRule, mockSiteCFDRule];

    it('SHOULD return empty defaults for GLOBAL level WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('GLOBAL', null, allRules);

      // then
      expect(defaults.minuteThreshold).toBe('');
      expect(defaults.hourThreshold).toBe('');
      expect(defaults.dayThreshold).toBe('');
      expect(defaults.emailRecipients).toBe('');
      expect(defaults.inheritanceSource).toBeNull();
      expect(defaults.inheritedFromRuleId).toBeNull();
    });

    it('SHOULD inherit from GLOBAL for CAMPAIGN level WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN', null, allRules);

      // then
      expect(defaults.minuteThreshold).toBe('100');
      expect(defaults.hourThreshold).toBe('500');
      expect(defaults.dayThreshold).toBe('2000');
      expect(defaults.enableDetectMinute).toBe(true);
      expect(defaults.inheritanceSource).toBe('GLOBAL');
      expect(defaults.inheritedFromRuleId).toBe(1);
    });

    it('SHOULD inherit from matching CAMPAIGN for CAMPAIGN_SITE level WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN_SITE', 100, allRules);

      // then

      expect(defaults.minuteThreshold).toBe('50');
      expect(defaults.inheritanceSource).toBe('CAMPAIGN');
      expect(defaults.inheritedFromRuleId).toBe(2);
    });

    it('SHOULD fall back to GLOBAL for CAMPAIGN_SITE if no matching campaign WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN_SITE', 999, allRules);

      // then
      expect(defaults.minuteThreshold).toBe('100');
      expect(defaults.inheritanceSource).toBe('GLOBAL');
      expect(defaults.inheritedFromRuleId).toBe(1);
    });

    it('SHOULD return empty defaults if no global rule exists WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // given
      const emptyRules: CFDConfiguration[] = [];

      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN', null, emptyRules);

      // then
      expect(defaults.minuteThreshold).toBe('');
      expect(defaults.inheritanceSource).toBeNull();
      expect(defaults.inheritedFromRuleId).toBeNull();
    });

    it('SHOULD handle emailRecipients array correctly WHEN getDefaultValuesForLevel is called WHEN condition is met', () => {
      // when
      const defaults = getDefaultValuesForLevel('CAMPAIGN', null, allRules);

      // then
      expect(defaults.emailRecipients).toBe('admin@accesstrade.com');
    });
  });
});
