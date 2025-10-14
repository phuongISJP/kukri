import { useState, useEffect, useCallback, useRef } from 'react';
import { CFDRuleWithInheritance, CFDRulesData, CFDRule } from '@/types/cfd';
import { cfdService } from '@/services/CFDService';

interface UseCFDDataReturn {
  data: CFDRuleWithInheritance[];
  loading: boolean;
  error: string | null;
  isBulkActionInProgress: boolean;
  refresh: () => Promise<void>;
  updateRule: (ruleId: number, updates: Partial<CFDRuleWithInheritance>) => Promise<void>;
  bulkAction: (action: 'enable' | 'disable', ruleIds: number[]) => Promise<void>;
}

const calculateInheritance = (rule: CFDRule): CFDRuleWithInheritance => {
  const getRuleType = (configLevel: string) => {
    switch (configLevel) {
      case 'GLOBAL': return 'Global';
      case 'CAMPAIGN': return 'Campaign';
      case 'CAMPAIGN_SITE': return 'Site-Specific';
      default: return 'Unknown';
    }
  };

  return {
    ...rule,
    inheritedThresholds: {
      minute: {
        value: rule.threshold_minute,
        source: getRuleType(rule.config_level),
        inherited: false,
        enabled: rule.enable_detect_minute
      },
      hour: {
        value: rule.threshold_hour,
        source: getRuleType(rule.config_level),
        inherited: false,
        enabled: rule.enable_detect_hour
      },
      day: {
        value: rule.threshold_day,
        source: getRuleType(rule.config_level),
        inherited: false,
        enabled: rule.enable_detect_day
      }
    },
    inheritanceChain: [rule.id],
    hasConflicts: Math.random() > 0.8,
    isOrphaned: Math.random() > 0.9
  };
};

export const useCFDData = (initialData?: CFDRulesData): UseCFDDataReturn => {
  const [data, setData] = useState<CFDRuleWithInheritance[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isBulkActionInProgress, setIsBulkActionInProgress] = useState(false);

  // Keep data reference for stable callbacks
  const dataRef = useRef(data);
  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  const processRulesData = useCallback((rulesData: CFDRulesData): CFDRuleWithInheritance[] => {
    const globalRules = Array.isArray(rulesData.globalRules) ? rulesData.globalRules : [];
    const campaignRules = Array.isArray(rulesData.campaignRules) ? rulesData.campaignRules : [];
    const siteRules = Array.isArray(rulesData.siteRules) ? rulesData.siteRules : [];
    const orphanedRules = Array.isArray(rulesData.orphanedRules) ? rulesData.orphanedRules : [];
    const conflictRules = Array.isArray(rulesData.conflictRules) ? rulesData.conflictRules : [];

    const allRules = [
      ...globalRules,
      ...campaignRules,
      ...siteRules,
      ...orphanedRules,
      ...conflictRules
    ];

    return allRules.map(rule => calculateInheritance(rule));
  }, []);

  useEffect(() => {
    if (initialData) {
      setData(processRulesData(initialData));
    }
  }, [initialData, processRulesData]);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const rules = await cfdService.fetchRules();

      const categorizedData: CFDRulesData = {
        globalRules: rules.filter((rule) => rule.config_level === 'GLOBAL'),
        campaignRules: rules.filter((rule) => rule.config_level === 'CAMPAIGN'),
        siteRules: rules.filter((rule) => rule.config_level === 'CAMPAIGN_SITE'),
        orphanedRules: [],
        conflictRules: [],
      };

      setData(processRulesData(categorizedData));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh data');
    } finally {
      setLoading(false);
    }
  }, [processRulesData]);

  const updateRule = useCallback(async (ruleId: number, updates: Partial<CFDRuleWithInheritance>) => {
    const previousData = dataRef.current;

    try {
      setError(null);

      setData(prevData =>
        prevData.map(rule =>
          rule.id === ruleId
            ? { ...rule, ...updates, lastModified: new Date().toISOString() }
            : rule
        )
      );

      await new Promise(resolve => setTimeout(resolve, 100));
      console.info('[UI-Only Mode] Skipped API call for updateRule:', { ruleId, updates });

    } catch (err) {
      setData(previousData);
      setError(err instanceof Error ? err.message : 'Failed to update rule');
      throw err;
    }
  }, []);

  const bulkAction = useCallback(async (action: 'enable' | 'disable', ruleIds: number[]) => {
    // Store previous state for rollback using ref
    const previousData = dataRef.current;
    const status = action === 'enable';

    try {
      setError(null);
      setIsBulkActionInProgress(true);

      setData(prevData =>
        prevData.map(rule =>
          ruleIds.includes(rule.id)
            ? { ...rule, status, lastModified: new Date().toISOString() }
            : rule
        )
      );

      await new Promise(resolve => setTimeout(resolve, 200));
      console.info('[UI-Only Mode] Skipped API call for bulkAction:', { action, ruleIds });

    } catch (err) {
      setData(previousData);
      setError(err instanceof Error ? err.message : `Failed to ${action} rules`);
      throw err;
    } finally {
      setIsBulkActionInProgress(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    isBulkActionInProgress,
    refresh,
    updateRule,
    bulkAction
  };
};
