'use client';

import { useState, useMemo, useCallback } from 'react';
import { CFDRulesData, CFDRule, CFDRuleHierarchy, CFDRuleWithInheritance, CFDTableState, BulkAction, ThresholdSource } from '@/types/cfd';
import { processRuleWithInheritance } from '@/utils/cfdInheritance';

export const useCFDRules = (initialData: CFDRulesData) => {
  const [tableState, setTableState] = useState<CFDTableState>({
    selectedRules: new Set(),
    expandedRules: new Set(),
    sortBy: 'lastModified',
    sortDirection: 'desc',
    filter: {},
  });

  // Use the utility function for processing rules with inheritance

  // Build the complete hierarchy with inheritance
  const hierarchy = useMemo(() => {
    const allRules = [
      ...initialData.globalRules,
      ...initialData.campaignRules,
      ...initialData.siteRules,
      ...initialData.orphanedRules,
      ...initialData.conflictRules,
    ];

    const rulesMap = new Map<string, CFDRule>(allRules.map(r => [r.id, r]));

    const buildHierarchyLevel = (
      rules: CFDRule[],
      level: number,
      parentRule?: CFDRuleWithInheritance,
      grandParentRule?: CFDRuleWithInheritance
    ): CFDRuleHierarchy[] => {
      return rules.map(rule => {
        const processedRule = processRuleWithInheritance(rule, parentRule, grandParentRule);
        
        const children = (rule.children || [])
          .map(childId => rulesMap.get(childId))
          .filter((r): r is CFDRule => !!r);

        return {
          rule: processedRule,
          children: buildHierarchyLevel(children, level + 1, processedRule, parentRule),
          isExpanded: tableState.expandedRules.has(rule.id),
          level,
        };
      });
    };

    return buildHierarchyLevel(initialData.globalRules, 0);
  }, [initialData, tableState.expandedRules, processRuleWithInheritance]);

  // Toggle expansion state
  const toggleExpand = useCallback((ruleId: string) => {
    setTableState(prev => {
      const newExpanded = new Set(prev.expandedRules);
      if (newExpanded.has(ruleId)) {
        newExpanded.delete(ruleId);
      } else {
        newExpanded.add(ruleId);
      }
      return { ...prev, expandedRules: newExpanded };
    });
  }, []);

  // Toggle selection state
  const toggleSelect = useCallback((ruleId: string, isSelected: boolean) => {
    setTableState(prev => {
      const newSelected = new Set(prev.selectedRules);
      if (isSelected) {
        newSelected.add(ruleId);
      } else {
        newSelected.delete(ruleId);
      }
      return { ...prev, selectedRules: newSelected };
    });
  }, []);

  // Select all visible rules
  const toggleSelectAll = useCallback((isSelected: boolean) => {
    const getAllVisibleRuleIds = (items: CFDRuleHierarchy[]): string[] => {
      return items.flatMap(item => [
        item.rule.id,
        ...(item.isExpanded ? getAllVisibleRuleIds(item.children) : [])
      ]);
    };

    setTableState(prev => ({
      ...prev,
      selectedRules: isSelected ? new Set(getAllVisibleRuleIds(hierarchy)) : new Set()
    }));
  }, [hierarchy]);

  // Handle status changes
  const handleStatusChange = useCallback((ruleId: string, newStatus: boolean) => {
    // In a real implementation, this would make an API call
    console.log(`Changing rule ${ruleId} status to: ${newStatus ? 'enabled' : 'disabled'}`);

    // For now, we'll just log the change as the BDD scenarios expect
    if (typeof window !== 'undefined' && (window as any).testConsoleMessages) {
      (window as any).testConsoleMessages = (window as any).testConsoleMessages || [];
      (window as any).testConsoleMessages.push(
        `Rule ${ruleId} status changed to: ${newStatus ? 'enabled' : 'disabled'}`
      );
    }
  }, []);

  // Handle bulk actions
  const handleBulkAction = useCallback((action: BulkAction) => {
    const selectedIds = Array.from(tableState.selectedRules);

    // In a real implementation, this would make API calls
    console.log(`Performing ${action.type} on rules:`, selectedIds);

    // Clear selection after action
    setTableState(prev => ({ ...prev, selectedRules: new Set() }));
  }, [tableState.selectedRules]);

  return {
    hierarchy,
    tableState,
    toggleExpand,
    toggleSelect,
    toggleSelectAll,
    handleBulkAction,
    handleStatusChange,
  };
};
