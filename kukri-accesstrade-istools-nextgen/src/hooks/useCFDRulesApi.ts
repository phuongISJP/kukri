'use client';

import { useState, useCallback } from 'react';
import { cfdService } from '@/services/CFDService';
import { CFDRule } from '@/types/cfd';
import { ApiError } from '@/lib/api-error';

interface UseCFDRulesApiReturn {
  createRule: (data: Partial<CFDRule>) => Promise<CFDRule>;
  isCreating: boolean;
  createError: string | null;

  updateRule: (id: number, data: Partial<CFDRule>) => Promise<CFDRule>;
  isUpdating: boolean;
  updateError: string | null;

  toggleStatus: (id: number, status: boolean) => Promise<void>;
  isTogglingStatus: boolean;
  toggleStatusError: string | null;

  bulkToggleStatus: (ruleIds: number[], status: boolean) => Promise<number>;
  isBulkToggling: boolean;
  bulkToggleError: string | null;

  clearErrors: () => void;
}

export const useCFDRulesApi = (): UseCFDRulesApiReturn => {

  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);

  const [isTogglingStatus, setIsTogglingStatus] = useState(false);
  const [toggleStatusError, setToggleStatusError] = useState<string | null>(null);

  const [isBulkToggling, setIsBulkToggling] = useState(false);
  const [bulkToggleError, setBulkToggleError] = useState<string | null>(null);

  const createRule = useCallback(async (data: Partial<CFDRule>): Promise<CFDRule> => {
    setIsCreating(true);
    setCreateError(null);

    try {
      const newRule = await cfdService.createRule(data);
      return newRule;
    } catch (error) {
      const errorMessage = error instanceof ApiError
        ? error.message
        : error instanceof Error
        ? error.message
        : 'Failed to create rule';

      setCreateError(errorMessage);
      throw error;
    } finally {
      setIsCreating(false);
    }
  }, []);

  const updateRule = useCallback(async (id: number, data: Partial<CFDRule>): Promise<CFDRule> => {
    setIsUpdating(true);
    setUpdateError(null);

    try {
      const updatedRule = await cfdService.updateRule(id, data);
      return updatedRule;
    } catch (error) {
      const errorMessage = error instanceof ApiError
        ? error.message
        : error instanceof Error
        ? error.message
        : 'Failed to update rule';

      setUpdateError(errorMessage);
      throw error;
    } finally {
      setIsUpdating(false);
    }
  }, []);

  const toggleStatus = useCallback(async (id: number, status: boolean): Promise<void> => {
    setIsTogglingStatus(true);
    setToggleStatusError(null);

    try {
      await cfdService.toggleRuleStatus(id, status);
    } catch (error) {
      const errorMessage = error instanceof ApiError
        ? error.message
        : error instanceof Error
        ? error.message
        : 'Failed to toggle rule status';

      setToggleStatusError(errorMessage);
      throw error;
    } finally {
      setIsTogglingStatus(false);
    }
  }, []);

  const bulkToggleStatus = useCallback(async (ruleIds: number[], status: boolean): Promise<number> => {
    setIsBulkToggling(true);
    setBulkToggleError(null);

    try {
      const updatedCount = await cfdService.bulkToggleStatus(ruleIds, status);
      return updatedCount.updated;
    } catch (error) {
      const errorMessage = error instanceof ApiError
        ? error.message
        : error instanceof Error
        ? error.message
        : 'Failed to bulk toggle status';

      setBulkToggleError(errorMessage);
      throw error;
    } finally {
      setIsBulkToggling(false);
    }
  }, []);

  const clearErrors = useCallback(() => {
    setCreateError(null);
    setUpdateError(null);
    setToggleStatusError(null);
    setBulkToggleError(null);
  }, []);

  return {
    createRule,
    isCreating,
    createError,

    updateRule,
    isUpdating,
    updateError,

    toggleStatus,
    isTogglingStatus,
    toggleStatusError,

    bulkToggleStatus,
    isBulkToggling,
    bulkToggleError,

    clearErrors,
  };
};
