'use client';

import {useCallback, useMemo, useState} from 'react';
import {BulkAction, CFDConfiguration, CFDConfigurationHierarchy, CFDConfigurationsData, CFDConfigurationWithInheritance, CFDTableState} from '@/types/cfd';
import {processConfigurationWithInheritance} from '@/utils/cfdInheritance';

export const useCFDConfigurations = (initialData: CFDConfigurationsData) => {
  const [tableState, setTableState] = useState<CFDTableState>({
    selectedConfigurations: new Set(),
    expandedConfigurations: new Set(),
    sortBy: 'lastModified',
    sortDirection: 'desc',
    viewMode: 'group',
    filter: {},
  });




  const hierarchy = useMemo(() => {
    const allConfigurations = [
      ...initialData.globalConfigurations,
      ...initialData.campaignConfigurations,
      ...initialData.siteConfigurations,
      ...initialData.orphanedConfigurations,
      ...initialData.conflictConfigurations,
    ];

    const configurationsMap = new Map<number, CFDConfiguration>(allConfigurations.map(c => [c.id, c]));

    const buildHierarchyLevel = (
      configurations: CFDConfiguration[],
      level: number,
      parentConfiguration?: CFDConfigurationWithInheritance,
      grandParentConfiguration?: CFDConfigurationWithInheritance
    ): CFDConfigurationHierarchy[] => {
      return configurations.map(configuration => {
        const processedConfiguration = processConfigurationWithInheritance(configuration, parentConfiguration, grandParentConfiguration);

        const children = (configuration.children || [])
          .map((childId: number) => configurationsMap.get(childId))
          .filter((c): c is CFDConfiguration => !!c);

        return {
          configuration: processedConfiguration,
          children: buildHierarchyLevel(children, level + 1, processedConfiguration, parentConfiguration),
          isExpanded: tableState.expandedConfigurations.has(configuration.id),
          level,
        };
      });
    };

    return buildHierarchyLevel(initialData.globalConfigurations, 0);
  }, [initialData, tableState.expandedConfigurations]);


  const toggleExpand = useCallback((configurationId: number) => {
    setTableState(prev => {
      const newExpanded = new Set(prev.expandedConfigurations);
      if (newExpanded.has(configurationId)) {
        newExpanded.delete(configurationId);
      } else {
        newExpanded.add(configurationId);
      }
      return { ...prev, expandedConfigurations: newExpanded };
    });
  }, []);


  const toggleSelect = useCallback((configurationId: number, isSelected: boolean) => {
    setTableState(prev => {
      const newSelected = new Set(prev.selectedConfigurations);
      if (isSelected) {
        newSelected.add(configurationId);
      } else {
        newSelected.delete(configurationId);
      }
      return { ...prev, selectedConfigurations: newSelected };
    });
  }, []);


  const toggleSelectAll = useCallback((isSelected: boolean) => {
    const getAllVisibleConfigurationIds = (items: CFDConfigurationHierarchy[]): number[] => {
      return items.flatMap(item => [
        item.configuration.id,
        ...(item.isExpanded ? getAllVisibleConfigurationIds(item.children) : [])
      ]);
    };

    setTableState(prev => ({
      ...prev,
      selectedConfigurations: isSelected ? new Set(getAllVisibleConfigurationIds(hierarchy)) : new Set()
    }));
  }, [hierarchy]);

  const handleStatusChange = useCallback((configurationId: number, newStatus: boolean) => {
    if (typeof window !== 'undefined') {
      const win = window as Window & { testConsoleMessages?: string[] };
      if (win.testConsoleMessages) {
        win.testConsoleMessages = win.testConsoleMessages || [];
        win.testConsoleMessages.push(
          `Configuration ${configurationId} status changed to: ${newStatus ? 'enabled' : 'disabled'}`
        );
      }
    }
  }, []);


  const handleBulkAction = useCallback(() => {
  
    setTableState(prev => ({ ...prev, selectedConfigurations: new Set() }));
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
