import { CFD_CONFIG_LEVELS, CFD_DISPLAY_LABELS, CFD_THRESHOLD_FIELDS, CFDConfigLevel, CFDDisplayLabel } from '@/constants/cfd';
import {CFDConfiguration, CFDConfigurationWithInheritance} from '@/types/cfd';

/**
 * Calculate effective thresholds with proper inheritance chain
 */
export const calculateInheritedThresholds = (
  rule: CFDConfiguration,
  parentRule?: CFDConfigurationWithInheritance,
  grandParentRule?: CFDConfigurationWithInheritance
): CFDConfigurationWithInheritance['inheritedThresholds'] => {
  const inheritedThresholds: CFDConfigurationWithInheritance['inheritedThresholds'] = {
    minuteThreshold: { value: null, source: CFD_DISPLAY_LABELS.GLOBAL, inherited: false, enabled: false },
    hourThreshold: { value: null, source: CFD_DISPLAY_LABELS.GLOBAL, inherited: false, enabled: false },
    dayThreshold: { value: null, source: CFD_DISPLAY_LABELS.GLOBAL, inherited: false, enabled: false },
  };

  const thresholdMap = {
    minuteThreshold: { value: rule.minuteThreshold, enabled: rule.enableDetectMinute },
    hourThreshold: { value: rule.hourThreshold, enabled: rule.enableDetectHour },
    dayThreshold: { value: rule.dayThreshold, enabled: rule.enableDetectDay },
  } as const;

  const getRuleType = (level: string): CFDDisplayLabel => {
    if (level === CFD_CONFIG_LEVELS.GLOBAL) return CFD_DISPLAY_LABELS.GLOBAL;
    if (level === CFD_CONFIG_LEVELS.CAMPAIGN) return CFD_DISPLAY_LABELS.CAMPAIGN;
    return CFD_DISPLAY_LABELS.SITE_SPECIFIC;
  };

  ([CFD_THRESHOLD_FIELDS.MINUTE, CFD_THRESHOLD_FIELDS.HOUR, CFD_THRESHOLD_FIELDS.DAY] as const).forEach(thresholdType => {
    let effectiveValue: number | null = thresholdMap[thresholdType].value;
    let effectiveEnabled = thresholdMap[thresholdType].enabled;
    let source: CFDDisplayLabel = getRuleType(rule.configLevel);
    let inherited = false;

    // Inherit if value is null OR if value is 0 and detection is disabled
    const shouldInherit = effectiveValue === null || (effectiveValue === 0 && !effectiveEnabled);

    if (shouldInherit && parentRule) {
      const parentThreshold = parentRule.inheritedThresholds[thresholdType];
      effectiveValue = parentThreshold.value;
      effectiveEnabled = parentThreshold.enabled;
      source = parentThreshold.source as CFDDisplayLabel;
      inherited = true;
    }

    if (shouldInherit && !inherited && grandParentRule) {
      const grandParentThreshold = grandParentRule.inheritedThresholds[thresholdType];
      effectiveValue = grandParentThreshold.value;
      effectiveEnabled = grandParentThreshold.enabled;
      source = grandParentThreshold.source as CFDDisplayLabel;
      inherited = true;
    }

    inheritedThresholds[thresholdType] = {
      value: effectiveValue,
      source,
      inherited,
      enabled: effectiveEnabled,
    };
  });

  return inheritedThresholds;
};

/**
 * Build inheritance chain for display
 */
export const buildInheritanceChain = (rule: CFDConfiguration): number[] => {
  const chain: number[] = [];

  if (rule.configLevel === CFD_CONFIG_LEVELS.GLOBAL) {
    chain.push(rule.id);
  } else if (rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN) {

    if (rule.campaignId) chain.push(rule.campaignId);
    chain.push(rule.id);
  } else if (rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE) {

    if (rule.campaignId) chain.push(rule.campaignId);
    if (rule.siteIds && rule.siteIds.length > 0) chain.push(...rule.siteIds);
    chain.push(rule.id);
  }

  return chain;
};

/**
 * Detect threshold conflicts (minute should be <= hour <= day)
 */
export const detectThresholdConflicts = (
  inheritedThresholds: CFDConfigurationWithInheritance['inheritedThresholds']
): boolean => {
  const minute = inheritedThresholds.minuteThreshold.value;
  const hour = inheritedThresholds.hourThreshold.value;
  const day = inheritedThresholds.dayThreshold.value;

  if (minute !== null && hour !== null && minute > hour) {
    return true;
  }

  if (hour !== null && day !== null && hour > day) {
    return true;
  }

  if (minute !== null && day !== null && minute > day) {
    return true;
  }

  return false;
};

/**
 * Process a configuration with full inheritance logic
 */
export const processConfigurationWithInheritance = (
  configuration: CFDConfiguration,
  parentConfiguration?: CFDConfigurationWithInheritance,
  grandParentConfiguration?: CFDConfigurationWithInheritance
): CFDConfigurationWithInheritance => {
  const inheritedThresholds = calculateInheritedThresholds(configuration, parentConfiguration, grandParentConfiguration);
  const inheritanceChain = buildInheritanceChain(configuration);
  const hasThresholdConflicts = detectThresholdConflicts(inheritedThresholds);

  return {
    ...configuration,
    inheritedThresholds,
    inheritanceChain,
    hasConflicts: hasThresholdConflicts,
    isOrphaned: false, 
  };
};

/**
 * Validate rule configuration and return warnings
 */
export const validateRule = (configuration: CFDConfigurationWithInheritance): string[] => {
  const warnings: string[] = [];

  if (configuration.isOrphaned) {
    warnings.push('Missing parent rule in hierarchy');
  }

  if (configuration.hasConflicts) {
    const minute = configuration.inheritedThresholds.minuteThreshold.value;
    const hour = configuration.inheritedThresholds.hourThreshold.value;
    const day = configuration.inheritedThresholds.dayThreshold.value;

    if (minute !== null && hour !== null && minute > hour) {
      warnings.push('Minute threshold exceeds hour threshold');
    }
    if (hour !== null && day !== null && hour > day) {
      warnings.push('Hour threshold exceeds day threshold');
    }
    if (minute !== null && day !== null && minute > day) {
      warnings.push('Minute threshold exceeds day threshold');
    }
  }

  const hasAnyThreshold = Object.values(configuration.inheritedThresholds).some(t => t.value !== null);
  if (!hasAnyThreshold) {
    warnings.push('No thresholds defined for this rule');
  }

  return warnings;
};

/**
 * Get default values for a new rule based on inheritance
 *
 * Inheritance Rules:
 * - GLOBAL: No inheritance (returns empty defaults)
 * - CAMPAIGN: Inherits from GLOBAL rule if exists
 * - CAMPAIGN_SITE:
 *   - First priority: Inherit from matching CAMPAIGN rule (same campaignId)
 *   - Second priority: Inherit from GLOBAL rule if no matching campaign rule
 */
export interface InheritedDefaults {
  minuteThreshold: string;
  enableDetectMinute: boolean;
  hourThreshold: string;
  enableDetectHour: boolean;
  dayThreshold: string;
  enableDetectDay: boolean;
  emailRecipients: string;
  inheritanceSource?: 'GLOBAL' | 'CAMPAIGN' | null;
  inheritedFromRuleId?: number | null;
}

export const getDefaultValuesForLevel = (
  configLevel: CFDConfigLevel,
  campaignId: number | null,
  allRules: CFDConfiguration[]
): InheritedDefaults => {

  const emptyDefaults: InheritedDefaults = {
    minuteThreshold: '',
    enableDetectMinute: false,
    hourThreshold: '',
    enableDetectHour: false,
    dayThreshold: '',
    enableDetectDay: false,
    emailRecipients: '',
    inheritanceSource: null,
    inheritedFromRuleId: null,
  };


  if (configLevel === CFD_CONFIG_LEVELS.GLOBAL) {
    return emptyDefaults;
  }


  const globalConfiguration = allRules.find(configuration => configuration.configLevel === CFD_CONFIG_LEVELS.GLOBAL);


  if (configLevel === CFD_CONFIG_LEVELS.CAMPAIGN) {
    if (!globalConfiguration) {
      return emptyDefaults;
    }

    return {
      minuteThreshold: globalConfiguration.minuteThreshold?.toString() || '',
      enableDetectMinute: globalConfiguration.enableDetectMinute || false,
      hourThreshold: globalConfiguration.hourThreshold?.toString() || '',
      enableDetectHour: globalConfiguration.enableDetectHour || false,
      dayThreshold: globalConfiguration.dayThreshold?.toString() || '',
      enableDetectDay: globalConfiguration.enableDetectDay || false,
      emailRecipients: globalConfiguration.emailRecipients?.join(', ') || '',
      inheritanceSource: CFD_CONFIG_LEVELS.GLOBAL,
      inheritedFromRuleId: globalConfiguration.id,
    };
  }


  if (configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE) {

    if (campaignId) {
      const campaignRule = allRules.find(
        rule => rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN && rule.campaignId === campaignId
      );

      if (campaignRule) {
        return {
          minuteThreshold: campaignRule.minuteThreshold?.toString() || '',
          enableDetectMinute: campaignRule.enableDetectMinute || false,
          hourThreshold: campaignRule.hourThreshold?.toString() || '',
          enableDetectHour: campaignRule.enableDetectHour || false,
          dayThreshold: campaignRule.dayThreshold?.toString() || '',
          enableDetectDay: campaignRule.enableDetectDay || false,
          emailRecipients: campaignRule.emailRecipients?.join(', ') || '',
          inheritanceSource: CFD_CONFIG_LEVELS.CAMPAIGN,
          inheritedFromRuleId: campaignRule.id,
        };
      }
    }


    if (globalConfiguration) {
      return {
        minuteThreshold: globalConfiguration.minuteThreshold?.toString() || '',
        enableDetectMinute: globalConfiguration.enableDetectMinute || false,
        hourThreshold: globalConfiguration.hourThreshold?.toString() || '',
        enableDetectHour: globalConfiguration.enableDetectHour || false,
        dayThreshold: globalConfiguration.dayThreshold?.toString() || '',
        enableDetectDay: globalConfiguration.enableDetectDay || false,
        emailRecipients: globalConfiguration.emailRecipients?.join(', ') || '',
        inheritanceSource: CFD_CONFIG_LEVELS.GLOBAL,
        inheritedFromRuleId: globalConfiguration.id,
      };
    }

    return emptyDefaults;
  }

  return emptyDefaults;
};
