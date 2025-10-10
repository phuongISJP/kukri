'use client';

import React from 'react';
import { CFDRulesData } from '@/types/cfd';
import ClickFloodDetectionDataTable from './ClickFloodDetectionDataTable';
import { useCFDData } from '@/hooks/useCFDData';

interface ClickFloodDetectionClientProps {
  rulesData: CFDRulesData;
}

const ClickFloodDetectionClient: React.FC<ClickFloodDetectionClientProps> = ({
  rulesData
}) => {
  const cfdData = useCFDData(rulesData);

  return (
    <div className="space-y-6">
      {/* Data Table */}
      <div className="min-h-[600px]">
        <ClickFloodDetectionDataTable
          initialData={cfdData.data}
          onDataChange={(data) => {
            /* Handle change */
          }}
        />
      </div>


    </div>
  );
};

export default ClickFloodDetectionClient;
