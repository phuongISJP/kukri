'use client';

import React from 'react';
import { CFDRulesData } from '@/types/cfd';
import ClickFloodDetectionDataTable from './ClickFloodDetectionDataTable';
import CFDFilterPanel from './CFDFilterPanel';
import { useCFDData } from '@/hooks/useCFDData';
import { useCFDRuleSearch } from '@/hooks/useCFDRuleSearch';

interface ClickFloodDetectionClientProps {
  rulesData: CFDRulesData;
}

const ClickFloodDetectionClient: React.FC<ClickFloodDetectionClientProps> = ({
  rulesData
}) => {
  const cfdData = useCFDData(rulesData);
  const searchHook = useCFDRuleSearch(cfdData.data);

  // Use filtered data if available, otherwise show all data
  const displayData = searchHook.data.length > 0 ? searchHook.data : cfdData.data;

  return (
    <div className="space-y-6">
      {/* Filter Panel */}
      <CFDFilterPanel searchHook={searchHook} />

      {/* Data Table */}
      <div className="min-h-[600px]">
        <ClickFloodDetectionDataTable
          initialData={displayData}
          onDataChange={() => {
            /* Handle change */
          }}
        />
      </div>
    </div>
  );
};

export default ClickFloodDetectionClient;
