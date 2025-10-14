'use client';

import React, {useState} from 'react';
import {CFDRule, CFDRulesData, CFDRuleWithInheritance} from '@/types/cfd';
import CFDFilterPanel from './CFDFilterPanel';
import CFDRuleFormModal from './CFDRuleFormModal';
import {useCFDData} from '@/hooks/useCFDData';
import {useCFDRuleSearch} from '@/hooks/useCFDRuleSearch';
import {useCFDRulesApi} from '@/hooks/useCFDRulesApi';
import {useAlert} from '@/hooks/useAlert';
import AlertDialog from '@/components/ui/AlertDialog';
import { ClickFloodDetectionDataTable } from '.';
import { toast } from 'sonner';

interface ClickFloodDetectionClientProps {
    rulesData: CFDRulesData;
}

const ClickFloodDetectionClient: React.FC<ClickFloodDetectionClientProps> = ({
                                                                                 rulesData
                                                                             }) => {
    const cfdData = useCFDData(rulesData);
    const searchHook = useCFDRuleSearch(cfdData.data);
    const {createRule, updateRule} = useCFDRulesApi();
    const {alertState, hideAlert, showSuccess, showError} = useAlert();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [selectedRule, setSelectedRule] = useState<CFDRule | null>(null);



    const displayData = searchHook.hasSearched ? searchHook.data : cfdData.data;

    const allRulesForInheritance: CFDRule[] = cfdData.data.map(rule => ({
        id: rule.id,
        config_level: rule.config_level,
        campaign_id: rule.campaign_id,
        site_id: rule.site_id,
        threshold_minute: rule.threshold_minute,
        enable_detect_minute: rule.enable_detect_minute,
        threshold_hour: rule.threshold_hour,
        enable_detect_hour: rule.enable_detect_hour,
        threshold_day: rule.threshold_day,
        enable_detect_day: rule.enable_detect_day,
        status: rule.status,
        email_recipients: rule.email_recipients,
        created_at: rule.created_at,
        created_by: rule.created_by,
    }));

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
                await createRule(ruleData);

                setTimeout(() => {
                    showSuccess('Success', 'Rule created successfully!');
                }, 300);
            } else {
                if (!ruleData.id) {
                    throw new Error('Rule ID is required for update');
                }
                await updateRule(ruleData.id, ruleData);

                setTimeout(() => {
                    showSuccess('Success', 'Rule updated successfully!');
                }, 300);
            }

            await cfdData.refresh();
        } catch (error) {
            console.error('Failed to submit rule:', error);

            const errorMessage = error instanceof Error
                ? error.message
                : 'Failed to submit configuration. Please try again.';

            showError('Error', errorMessage);
            throw error;
        }
    };

    const handleRuleUpdate = async (ruleId: number, updates: Partial<CFDRule>) => {
    if (cfdData.isBulkActionInProgress) {
      return;
    }

    try {
      await cfdData.updateRule(ruleId, updates);

      const message = 'Rule updated successfully!';

      toast.success(message, {
        duration: 2000,
      });
    } catch (error) {
      const errorMessage = error instanceof Error
        ? error.message
        : 'Failed to update rule';

      toast.error(errorMessage, {
        duration: 3000,
      });
    }
  };

  const handleBulkAction = async (action: 'enable' | 'disable', ruleIds: number[]) => {
    try {
      await cfdData.bulkAction(action, ruleIds);

      const actionText = action === 'enable' ? 'enabled' : 'disabled';
      const message = `${ruleIds.length} rule(s) ${actionText} successfully!`;

      toast.success(message, {
        duration: 2500,
      });
    } catch (error) {
      const errorMessage = error instanceof Error
        ? error.message
        : `Failed to ${action} rules`;

      toast.error(errorMessage, {
        duration: 3000,
      });
    }
  };return (
        <div className="space-y-6">
            {/* Filter Panel */}
            <CFDFilterPanel searchHook={searchHook}/>

      {/* Data Table */}
      <div className="min-h-[600px]">
        <ClickFloodDetectionDataTable
          initialData={displayData}
          onAddRule={handleAddRule}
          onEditRule={handleEditRule}
          hasSearched={searchHook.hasSearched}
          searchLoading={searchHook.loading}
        />
      </div>

            <CFDRuleFormModal
                open={isModalOpen}
                onClose={handleCloseModal}
                mode={modalMode}
                rule={selectedRule}
                onSubmit={handleSubmitRule}
                allRules={allRulesForInheritance}
            />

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
