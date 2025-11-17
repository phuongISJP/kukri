import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { CFDConfiguration, CFDConfigurationWithInheritance } from '@/types/cfd';
import LevelPanel from './LevelPanel';
import { CFD_CONFIG_LEVELS } from '@/constants/cfd';
import { TooltipProvider } from '@/components/ui/tooltip';

interface GroupedCFDTableProps {
  data: CFDConfigurationWithInheritance[];
  selectedConfigurations: Set<number>;
  updatingRules: Set<number>;
  bulkUpdatingRules: Set<number>;
  onSelectRule: (ruleId: number, selected: boolean) => void;
  onStatusToggle: (ruleId: number, status: boolean) => Promise<void>;
  onEditConfiguration?: (configuration: CFDConfigurationWithInheritance) => void;
  hasWritePermission?: boolean;
  className?: string;
}

const GroupedCFDTable: React.FC<GroupedCFDTableProps> = ({
  data,
  selectedConfigurations,
  updatingRules,
  bulkUpdatingRules,
  onSelectRule,
  onStatusToggle,
  onEditConfiguration,
  hasWritePermission = false,
  className
}) => {
  const groupedData = useMemo(() => {
    return {
      global: data.filter(rule => rule.configLevel === CFD_CONFIG_LEVELS.GLOBAL),
      campaign: data.filter(rule => rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN),
      site: data.filter(rule => rule.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN_SITE)
    };
  }, [data]);

  return (
    <TooltipProvider delayDuration={0}>
      <div className={cn('space-y-4', className)}>
        {/* Global Level Panel */}
        <LevelPanel
          level={CFD_CONFIG_LEVELS.GLOBAL}
          data={groupedData.global}
          selectedConfigurations={selectedConfigurations}
          updatingRules={updatingRules}
          bulkUpdatingRules={bulkUpdatingRules}
          onSelectRule={onSelectRule}
          onStatusToggle={onStatusToggle}
          onEditConfiguration={onEditConfiguration}
          hasWritePermission={hasWritePermission}
        />

        {/* Campaign Level Panel */}
        <LevelPanel
          level={CFD_CONFIG_LEVELS.CAMPAIGN}
          data={groupedData.campaign}
          selectedConfigurations={selectedConfigurations}
          updatingRules={updatingRules}
          bulkUpdatingRules={bulkUpdatingRules}
          onSelectRule={onSelectRule}
          onStatusToggle={onStatusToggle}
          onEditConfiguration={onEditConfiguration}
          hasWritePermission={hasWritePermission}
        />

        {/* Campaign Site Level Panel */}
        <LevelPanel
          level={CFD_CONFIG_LEVELS.CAMPAIGN_SITE}
          data={groupedData.site}
          selectedConfigurations={selectedConfigurations}
          updatingRules={updatingRules}
          bulkUpdatingRules={bulkUpdatingRules}
          onSelectRule={onSelectRule}
          onStatusToggle={onStatusToggle}
          onEditConfiguration={onEditConfiguration}
          hasWritePermission={hasWritePermission}
        />
      </div>
    </TooltipProvider>
  );
};

export default GroupedCFDTable;
