import { useState, useEffect, useCallback } from 'react';
import { CFDRuleWithInheritance, CFDRulesData } from '@/types/cfd';

interface UseCFDDataReturn {
  data: CFDRuleWithInheritance[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  updateRule: (ruleId: number, updates: any) => Promise<void>;
  bulkAction: (action: 'enable' | 'disable', ruleIds: number[]) => Promise<void>;
}

// Mock function to simulate inheritance calculation
const calculateInheritance = (rule: any): CFDRuleWithInheritance => {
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
    hasConflicts: Math.random() > 0.8, // Mock conflict detection
    isOrphaned: Math.random() > 0.9 // Mock orphan detection
  };
};

export const useCFDData = (initialData?: CFDRulesData): UseCFDDataReturn => {
  const [data, setData] = useState<CFDRuleWithInheritance[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Convert CFDRulesData to flat array with inheritance
  const processRulesData = useCallback((rulesData: CFDRulesData): CFDRuleWithInheritance[] => {
    // Ensure all arrays exist and are iterable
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

  // Initialize data
  useEffect(() => {
    if (initialData) {
      setData(processRulesData(initialData));
    }
  }, [initialData, processRulesData]);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // In a real implementation, this would fetch from an API
      // const response = await fetch('/api/cfd/rules');
      // const rulesData = await response.json();
      // setData(processRulesData(rulesData));

      // For now, simulate a refresh with the existing data
      await new Promise(resolve => setTimeout(resolve, 1000));

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh data');
    } finally {
      setLoading(false);
    }
  }, [processRulesData]);

  const updateRule = useCallback(async (ruleId: number, updates: any) => {
    try {
      setLoading(true);
      setError(null);

      // In a real implementation, this would call an API
      // await fetch(`/api/cfd/rules/${ruleId}`, {
      //   method: 'PATCH',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(updates)
      // });

      // Update local state
      setData(prevData =>
        prevData.map(rule =>
          rule.id === ruleId
            ? { ...rule, ...updates, lastModified: new Date().toISOString() }
            : rule
        )
      );

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update rule');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);



  const bulkAction = useCallback(async (action: 'enable' | 'disable', ruleIds: number[]) => {
    try {
      setLoading(true);
      setError(null);

      // In a real implementation, this would call an API
      // await fetch('/api/cfd/rules/bulk', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ action, ruleIds })
      // });

        const status = action === 'enable';
        setData(prevData =>
          prevData.map(rule =>
            ruleIds.includes(rule.id)
              ? { ...rule, status, lastModified: new Date().toISOString() }
              : rule
          )
        );

    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to ${action} rules`);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    refresh,
    updateRule,
    bulkAction
  };
};
