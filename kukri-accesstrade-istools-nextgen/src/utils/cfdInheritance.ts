import { CFDRule, CFDRuleWithInheritance } from '@/types/cfd';

/**
 * Calculate effective thresholds with proper inheritance chain
 */
export const calculateInheritedThresholds = (
  rule: CFDRule,
  parentRule?: CFDRuleWithInheritance,
  grandParentRule?: CFDRuleWithInheritance
): CFDRuleWithInheritance['inheritedThresholds'] => {
  const inheritedThresholds: CFDRuleWithInheritance['inheritedThresholds'] = {
    minute: { value: null, source: 'Global', inherited: false, enabled: false },
    hour: { value: null, source: 'Global', inherited: false, enabled: false },
    day: { value: null, source: 'Global', inherited: false, enabled: false },
  };

  const thresholdMap = {
    minute: { value: rule.threshold_minute, enabled: rule.enable_detect_minute },
    hour: { value: rule.threshold_hour, enabled: rule.enable_detect_hour },
    day: { value: rule.threshold_day, enabled: rule.enable_detect_day },
  } as const;

  const getRuleType = (level: string): 'Global' | 'Campaign' | 'Site-Specific' => {
    if (level === 'GLOBAL') return 'Global';
    if (level === 'CAMPAIGN') return 'Campaign';
    return 'Site-Specific';
  };

  (['minute', 'hour', 'day'] as const).forEach(thresholdType => {
    let effectiveValue = thresholdMap[thresholdType].value;
    let effectiveEnabled = thresholdMap[thresholdType].enabled;
    let source: 'Global' | 'Campaign' | 'Site-Specific' = getRuleType(rule.config_level);
    let inherited = false;

    if (effectiveValue === null && parentRule) {
      const parentThreshold = parentRule.inheritedThresholds[thresholdType];
      effectiveValue = parentThreshold.value;
      effectiveEnabled = parentThreshold.enabled;
      source = parentThreshold.source as 'Global' | 'Campaign' | 'Site-Specific';
      inherited = true;
    }

    if (effectiveValue === null && grandParentRule) {
      const grandParentThreshold = grandParentRule.inheritedThresholds[thresholdType];
      effectiveValue = grandParentThreshold.value;
      effectiveEnabled = grandParentThreshold.enabled;
      source = grandParentThreshold.source as 'Global' | 'Campaign' | 'Site-Specific';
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
export const buildInheritanceChain = (rule: CFDRule): number[] => {
  const chain: number[] = [];

  if (rule.config_level === 'GLOBAL') {
    chain.push(rule.id);
  } else if (rule.config_level === 'CAMPAIGN') {
    // Add global and campaign to chain
    if (rule.campaign_id) chain.push(rule.campaign_id);
    chain.push(rule.id);
  } else if (rule.config_level === 'CAMPAIGN_SITE') {
    // Add global, campaign, and site to chain
    if (rule.campaign_id) chain.push(rule.campaign_id);
    if (rule.site_id && rule.site_id.length > 0) chain.push(...rule.site_id);
    chain.push(rule.id);
  }

  return chain;
};

/**
 * Detect threshold conflicts (minute should be <= hour <= day)
 */
export const detectThresholdConflicts = (
  inheritedThresholds: CFDRuleWithInheritance['inheritedThresholds']
): boolean => {
  const minute = inheritedThresholds.minute.value;
  const hour = inheritedThresholds.hour.value;
  const day = inheritedThresholds.day.value;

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
 * Process a rule with full inheritance logic
 */
export const processRuleWithInheritance = (
  rule: CFDRule,
  parentRule?: CFDRuleWithInheritance,
  grandParentRule?: CFDRuleWithInheritance
): CFDRuleWithInheritance => {
  const inheritedThresholds = calculateInheritedThresholds(rule, parentRule, grandParentRule);
  const inheritanceChain = buildInheritanceChain(rule);
  const hasThresholdConflicts = detectThresholdConflicts(inheritedThresholds);

  return {
    ...rule,
    inheritedThresholds,
    inheritanceChain,
    hasConflicts: hasThresholdConflicts,
    isOrphaned: false, 
  };
};

/**
 * Validate rule configuration and return warnings
 */
export const validateRule = (rule: CFDRuleWithInheritance): string[] => {
  const warnings: string[] = [];

  if (rule.isOrphaned) {
    warnings.push('Missing parent rule in hierarchy');
  }

  if (rule.hasConflicts) {
    const minute = rule.inheritedThresholds.minute.value;
    const hour = rule.inheritedThresholds.hour.value;
    const day = rule.inheritedThresholds.day.value;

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

  const hasAnyThreshold = Object.values(rule.inheritedThresholds).some(t => t.value !== null);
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
 *   - First priority: Inherit from matching CAMPAIGN rule (same campaign_id)
 *   - Second priority: Inherit from GLOBAL rule if no matching campaign rule
 */
export interface InheritedDefaults {
  threshold_minute: string;
  enable_detect_minute: boolean;
  threshold_hour: string;
  enable_detect_hour: boolean;
  threshold_day: string;
  enable_detect_day: boolean;
  email_recipients: string;
  inheritanceSource?: 'GLOBAL' | 'CAMPAIGN' | null;
  inheritedFromRuleId?: number | null;
}

export const getDefaultValuesForLevel = (
  configLevel: 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE',
  campaignId: number | null,
  allRules: CFDRule[]
): InheritedDefaults => {
  // Default empty values
  const emptyDefaults: InheritedDefaults = {
    threshold_minute: '',
    enable_detect_minute: false,
    threshold_hour: '',
    enable_detect_hour: false,
    threshold_day: '',
    enable_detect_day: false,
    email_recipients: '',
    inheritanceSource: null,
    inheritedFromRuleId: null,
  };

  // GLOBAL level - no inheritance
  if (configLevel === 'GLOBAL') {
    return emptyDefaults;
  }

  // Find global rule
  const globalRule = allRules.find(rule => rule.config_level === 'GLOBAL');

  // CAMPAIGN level - inherit from GLOBAL
  if (configLevel === 'CAMPAIGN') {
    if (!globalRule) {
      return emptyDefaults;
    }

    return {
      threshold_minute: globalRule.threshold_minute?.toString() || '',
      enable_detect_minute: globalRule.enable_detect_minute || false,
      threshold_hour: globalRule.threshold_hour?.toString() || '',
      enable_detect_hour: globalRule.enable_detect_hour || false,
      threshold_day: globalRule.threshold_day?.toString() || '',
      enable_detect_day: globalRule.enable_detect_day || false,
      email_recipients: globalRule.email_recipients?.join(', ') || '',
      inheritanceSource: 'GLOBAL',
      inheritedFromRuleId: globalRule.id,
    };
  }

  // CAMPAIGN_SITE level - inherit from CAMPAIGN (if matching campaign_id) or GLOBAL
  if (configLevel === 'CAMPAIGN_SITE') {
    // Try to find matching campaign rule first
    if (campaignId) {
      const campaignRule = allRules.find(
        rule => rule.config_level === 'CAMPAIGN' && rule.campaign_id === campaignId
      );

      if (campaignRule) {
        return {
          threshold_minute: campaignRule.threshold_minute?.toString() || '',
          enable_detect_minute: campaignRule.enable_detect_minute || false,
          threshold_hour: campaignRule.threshold_hour?.toString() || '',
          enable_detect_hour: campaignRule.enable_detect_hour || false,
          threshold_day: campaignRule.threshold_day?.toString() || '',
          enable_detect_day: campaignRule.enable_detect_day || false,
          email_recipients: campaignRule.email_recipients?.join(', ') || '',
          inheritanceSource: 'CAMPAIGN',
          inheritedFromRuleId: campaignRule.id,
        };
      }
    }

    // Fall back to global rule if no matching campaign rule
    if (globalRule) {
      return {
        threshold_minute: globalRule.threshold_minute?.toString() || '',
        enable_detect_minute: globalRule.enable_detect_minute || false,
        threshold_hour: globalRule.threshold_hour?.toString() || '',
        enable_detect_hour: globalRule.enable_detect_hour || false,
        threshold_day: globalRule.threshold_day?.toString() || '',
        enable_detect_day: globalRule.enable_detect_day || false,
        email_recipients: globalRule.email_recipients?.join(', ') || '',
        inheritanceSource: 'GLOBAL',
        inheritedFromRuleId: globalRule.id,
      };
    }

    return emptyDefaults;
  }

  return emptyDefaults;
};
