'use client';

import {useCallback, useMemo, useState} from 'react';
import {BulkAction, CFDRule, CFDRuleHierarchy, CFDRulesData, CFDRuleWithInheritance, CFDTableState} from '@/types/cfd';
import {processRuleWithInheritance} from '@/utils/cfdInheritance';

export const useCFDRules = (initialData: CFDRulesData) => {
  const [tableState, setTableState] = useState<CFDTableState>({
    selectedRules: new Set(),
    expandedRules: new Set(),
    sortBy: 'lastModified',
    sortDirection: 'desc',
    viewMode: 'group',
    filter: {},
  });




  const hierarchy = useMemo(() => {
    const allRules = [
      ...initialData.globalRules,
      ...initialData.campaignRules,
      ...initialData.siteRules,
      ...initialData.orphanedRules,
      ...initialData.conflictRules,
    ];

    const rulesMap = new Map<number, CFDRule>(allRules.map(r => [r.id, r]));

    const buildHierarchyLevel = (
      rules: CFDRule[],
      level: number,
      parentRule?: CFDRuleWithInheritance,
      grandParentRule?: CFDRuleWithInheritance
    ): CFDRuleHierarchy[] => {
      return rules.map(rule => {
        const processedRule = processRuleWithInheritance(rule, parentRule, grandParentRule);
        
        const children = (rule.children || [])
          .map((childId: number) => rulesMap.get(childId))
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
  }, [initialData, tableState.expandedRules]);


  const toggleExpand = useCallback((ruleId: number) => {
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


  const toggleSelect = useCallback((ruleId: number, isSelected: boolean) => {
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


  const toggleSelectAll = useCallback((isSelected: boolean) => {
    const getAllVisibleRuleIds = (items: CFDRuleHierarchy[]): number[] => {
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

  const handleStatusChange = useCallback((ruleId: number, newStatus: boolean) => {
    if (typeof window !== 'undefined') {
      const win = window as Window & { testConsoleMessages?: string[] };
      if (win.testConsoleMessages) {
        win.testConsoleMessages = win.testConsoleMessages || [];
        win.testConsoleMessages.push(
          `Rule ${ruleId} status changed to: ${newStatus ? 'enabled' : 'disabled'}`
        );
      }
    }
  }, []);


  const handleBulkAction = useCallback(() => {
  
    setTableState(prev => ({ ...prev, selectedRules: new Set() }));
  }, []);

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
