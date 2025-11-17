'use client';
import React, { useState, useCallback, useRef, useMemo } from 'react';
import { CFDConfiguration, CFDConfigurationWithInheritance } from '@/types/cfd';
import CFDFilterPanel from './CFDFilterPanel';
import { useAlert } from '@/hooks/useAlert';
import AlertDialog from '@/components/ui/AlertDialog';
import { ClickFloodDetectionDataTable } from '.';
import { toast } from 'sonner';
import { CFD_FORM_MODES, CFD_VIEW_MODES, CFDViewMode, CFD_CONFIG_LEVELS } from '@/constants/cfd';
import { useCFDConfigurationSearch } from '@/hooks/useCFDConfigurationSearch';
import { errorHandlerService } from '@/services/ErrorHandlerService';
import {
  useGetConfigurationsQuery,
  useCreateConfigurationMutation,
  useUpdateConfigurationMutation,
  useToggleStatusMutation,
} from '@/store/features/cfd/cfdApi';
import CFDConfigurationFormModal from './CFDConfigurationFormModal';
import { LoadingSpinner } from '@/components/ui/tailwind';

interface ClickFloodDetectionClientProps {
  hasWritePermission: boolean;
}

const ClickFloodDetectionClient: React.FC<ClickFloodDetectionClientProps> = ({ hasWritePermission }) => {
  const [viewMode, setViewMode] = useState<CFDViewMode>(CFD_VIEW_MODES.GROUP);
  const { 
    data: configurations = [], 
    isLoading, 
    isUninitialized,
    error: queryError, 
    refetch,
    isFetching 
  } = useGetConfigurationsQuery(undefined, {
    refetchOnMountOrArgChange: false,
    refetchOnFocus: false,
    refetchOnReconnect: false,
    pollingInterval: 0,
    skip: false,
  });


  const [createConfig, { isLoading: isCreating }] = useCreateConfigurationMutation();
  const [updateConfig, { isLoading: isUpdating }] = useUpdateConfigurationMutation();
  const [toggleStatus, { isLoading: isToggling }] = useToggleStatusMutation();
  const processedData = useMemo(() => {

    const processed = configurations.map(config => ({
      ...config,
      inheritedThresholds: {
        minuteThreshold: {
          value: config.minuteThreshold,
          source: config.configLevel === CFD_CONFIG_LEVELS.GLOBAL ? 'Global' : 
                  config.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN ? 'Campaign' : 'Site',
          inherited: false,
          enabled: config.enableDetectMinute
        },
        hourThreshold: {
          value: config.hourThreshold,
          source: config.configLevel === CFD_CONFIG_LEVELS.GLOBAL ? 'Global' : 
                  config.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN ? 'Campaign' : 'Site',
          inherited: false,
          enabled: config.enableDetectHour
        },
        dayThreshold: {
          value: config.dayThreshold,
          source: config.configLevel === CFD_CONFIG_LEVELS.GLOBAL ? 'Global' : 
                  config.configLevel === CFD_CONFIG_LEVELS.CAMPAIGN ? 'Campaign' : 'Site',
          inherited: false,
          enabled: config.enableDetectDay
        }
      },
      inheritanceChain: [config.id],
      hasConflicts: false,
      isOrphaned: false
    })) as CFDConfigurationWithInheritance[];
    
    return processed;
  }, [configurations]);
  const searchHook = useCFDConfigurationSearch(processedData);
  const { alertState, hideAlert, showSuccess, showError } = useAlert();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedConfiguration, setSelectedConfiguration] = useState<CFDConfiguration | null>(null);
  const isRequestInFlight = useRef(false);
  const statusToggleInFlight = useRef<Set<number>>(new Set());
  const displayData = useMemo(() => {
    if (searchHook.hasActiveFilters) {
      return searchHook.data;
    }
    return processedData;
  }, [searchHook.hasActiveFilters, searchHook.data, processedData]);

  const allConfigurationsForInheritance: CFDConfiguration[] = processedData.map(configuration => ({
    id: configuration.id,
    configLevel: configuration.configLevel,
    campaignId: configuration.campaignId,
    siteIds: configuration.siteIds,
    minuteThreshold: configuration.minuteThreshold,
    enableDetectMinute: configuration.enableDetectMinute,
    hourThreshold: configuration.hourThreshold,
    enableDetectHour: configuration.enableDetectHour,
    dayThreshold: configuration.dayThreshold,
    enableDetectDay: configuration.enableDetectDay,
    enableNotification: configuration.enableNotification,
    status: configuration.status,
    emailRecipients: configuration.emailRecipients,
    updatedOn: configuration.updatedOn,
    createdBy: configuration.createdBy,
  }));
  const handleAddConfiguration = () => {
    setModalMode(CFD_FORM_MODES.CREATE);
    setSelectedConfiguration(null);
    setIsModalOpen(true);
  };
  const handleEditConfiguration = (configuration: CFDConfigurationWithInheritance) => {
    setModalMode(CFD_FORM_MODES.EDIT);
    setSelectedConfiguration(configuration);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedConfiguration(null);
  };
  const handleViewModeChange = (mode: CFDViewMode) => {
    setViewMode(mode);
  };
  const handleSubmitConfiguration = async (configurationData: Partial<CFDConfiguration>) => {
    try {
      if (modalMode === CFD_FORM_MODES.CREATE) {
        await createConfig(configurationData).unwrap();
        setTimeout(() => {
          showSuccess('Success', 'Configuration created successfully!');
        }, 300);
      } else if (modalMode === CFD_FORM_MODES.EDIT && selectedConfiguration) {
        await updateConfig({ 
          id: selectedConfiguration.id, 
          data: configurationData 
        }).unwrap();
        setTimeout(() => {
          showSuccess('Success', 'Configuration updated successfully!');
        }, 300);
      }
      handleCloseModal();
    } catch (error) {
      const errorMessage = errorHandlerService.getUserMessage(error);
      showError('Error', errorMessage);
    }
  };
  const handleConfigurationUpdate = useCallback(async (configurationId: number, updates: Partial<CFDConfiguration>) => {
    if ('status' in updates && Object.keys(updates).length === 1) {
      if (statusToggleInFlight.current.has(configurationId)) {
        return;
      }
      statusToggleInFlight.current.add(configurationId);
    }
    try {
      if ('status' in updates && Object.keys(updates).length === 1) {
        await toggleStatus({
          configurationIds: [configurationId],
          status: updates.status!
        }).unwrap();
        const message = `Configuration ${updates.status ? 'enabled' : 'disabled'} successfully!`;
        toast.success(message, { duration: 2000 });
      } else {
        await updateConfig({
          id: configurationId,
          data: updates
        }).unwrap();
        toast.success('Configuration updated successfully!', { duration: 2000 });
      }
    } catch (error) {
      const errorMessage = errorHandlerService.getUserMessage(error);
      toast.error(errorMessage, { duration: 3000 });
      throw error;
    } finally {
      if ('status' in updates && Object.keys(updates).length === 1) {
        statusToggleInFlight.current.delete(configurationId);
      }
    }
  }, [toggleStatus, updateConfig]);
  const handleBulkAction = useCallback(async (action: 'enable' | 'disable', configurationIds: number[]) => {
    if (isRequestInFlight.current) {
      return;
    }
    isRequestInFlight.current = true;
    try {
      const status = action === 'enable';
      await toggleStatus({ 
        configurationIds, 
        status 
      }).unwrap();
      const actionText = action === 'enable' ? 'enabled' : 'disabled';
      const message = `${configurationIds.length} configuration(s) ${actionText} successfully!`;
      toast.success(message, {
        duration: 2500,
      });
    } catch (error) {
      let errorMessage = `Failed to ${action} configurations`;
      if (error && typeof error === 'object') {
        if ('userMessage' in error && typeof error.userMessage === 'string') {
          errorMessage = error.userMessage;
        }
        else if ('message' in error && typeof error.message === 'string') {
          errorMessage = error.message;
        }
      }
      toast.error(errorMessage, {
        duration: 3000,
      });
      throw error;
    } finally {
      isRequestInFlight.current = false;
    }
  }, [toggleStatus]);
  const errorMessage = queryError && typeof queryError === 'object' && 'message' in queryError 
    ? String(queryError.message) 
    : queryError ? 'Failed to load configurations' : undefined;
  return (
    <div className="space-y-6">
      <CFDFilterPanel searchHook={searchHook} />
      <div className="min-h-[600px]">
        <ClickFloodDetectionDataTable
          data={displayData}
          onConfigurationUpdate={handleConfigurationUpdate}
          onAddConfiguration={handleAddConfiguration}
          onEditConfiguration={handleEditConfiguration}
          onBulkAction={handleBulkAction}
          onViewModeChange={handleViewModeChange}
          hasSearched={searchHook.hasSearched}
          loading={searchHook.loading || isLoading}
          isInitialLoad={isUninitialized || isLoading}
          error={errorMessage}
          onRetry={refetch}
          isBulkActionInProgress={isToggling}
          hasWritePermission={hasWritePermission}
        />
      </div>
      <CFDConfigurationFormModal
        open={isModalOpen}
        onClose={handleCloseModal}
        mode={modalMode}
        configuration={selectedConfiguration}
        onSubmit={handleSubmitConfiguration}
        allConfigurations={allConfigurationsForInheritance}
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
