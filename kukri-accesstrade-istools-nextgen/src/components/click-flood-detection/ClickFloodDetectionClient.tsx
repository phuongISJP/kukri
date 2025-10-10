'use client';

import React, { useState } from 'react';
import { CFDRulesData, CFDRule, CFDRuleWithInheritance } from '@/types/cfd';
import ClickFloodDetectionDataTable from './ClickFloodDetectionDataTable';
import CFDFilterPanel from './CFDFilterPanel';
import CFDRuleFormModal from './CFDRuleFormModal';
import { useCFDData } from '@/hooks/useCFDData';
import { useCFDRuleSearch } from '@/hooks/useCFDRuleSearch';
import { useAlert } from '@/hooks/useAlert';
import AlertDialog from '@/components/ui/AlertDialog';

interface ClickFloodDetectionClientProps {
  rulesData: CFDRulesData;
}

const ClickFloodDetectionClient: React.FC<ClickFloodDetectionClientProps> = ({
  rulesData
}) => {
  const cfdData = useCFDData(rulesData);
  const searchHook = useCFDRuleSearch(cfdData.data);
  const { alertState, hideAlert, showSuccess, showError } = useAlert();

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedRule, setSelectedRule] = useState<CFDRule | null>(null);

  // Use filtered data if available, otherwise show all data
  const displayData = searchHook.data.length > 0 ? searchHook.data : cfdData.data;

  const handleAddRule = () => {
    setModalMode('create');
    setSelectedRule(null);
    setIsModalOpen(true);
  };

  const handleEditRule = (rule: CFDRuleWithInheritance) => {
    setModalMode('edit');
    setSelectedRule(rule);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRule(null);
  };

  const handleSubmitRule = async (ruleData: Partial<CFDRule>) => {
    try {
      if (modalMode === 'create') {
        // Mock create rule API call
        console.log('Creating new rule:', ruleData);
        // In real implementation:
        // await apiService.post('/cfd/rules', ruleData);

        // Show success alert after modal closes
        setTimeout(() => {
          showSuccess('Success', 'Rule created successfully!');
        }, 300);
      } else {
        // Mock update rule API call
        console.log('Updating rule:', ruleData);
        // In real implementation:
        // await apiService.put(`/cfd/rules/${ruleData.id}`, ruleData);

        // Show success alert after modal closes
        setTimeout(() => {
          showSuccess('Success', 'Rule updated successfully!');
        }, 300);
      }

      // Refresh data
      await cfdData.refresh();
    } catch (error) {
      console.error('Failed to submit rule:', error);
      showError('Error', 'Failed to submit configuration. Please try again.');
      throw error;
    }
  };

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
          onAddRule={handleAddRule}
          onEditRule={handleEditRule}
        />
      </div>

      {/* Add/Edit Rule Modal */}
      <CFDRuleFormModal
        open={isModalOpen}
        onClose={handleCloseModal}
        mode={modalMode}
        rule={selectedRule}
        onSubmit={handleSubmitRule}
      />

      {/* Alert Dialog */}
      <AlertDialog
        open={alertState.open}
        onClose={hideAlert}
        title={alertState.title}
        message={alertState.message}
        type={alertState.type}
        confirmText={alertState.confirmText}
        showCancelButton={alertState.showCancelButton}
        cancelText={alertState.cancelText}
        onConfirm={alertState.onConfirm}
        onCancel={alertState.onCancel}
      />
    </div>
  );
};

export default ClickFloodDetectionClient;
