'use client';

import { useCallback, useEffect, useRef, useState, useMemo } from 'react';
import { CFDFilters, CFDConfigurationWithInheritance } from '@/types/cfd';
import {
  CFD_CONFIG_LEVELS,
  CFD_STATUS_FILTERS,
} from '@/constants/cfd';

interface UseCFDConfigurationSearchReturn {
  data: CFDConfigurationWithInheritance[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
  hasActiveFilters: boolean;
  search: () => Promise<void>;
  setFilters: (filters: CFDFilters) => void;
  clearResults: () => void;
}

const DEFAULT_FILTERS: CFDFilters = {
  configLevel: CFD_STATUS_FILTERS.ALL,
  campaignId: null,
  siteIds: '',
  status: CFD_STATUS_FILTERS.ALL,
};

export const useCFDConfigurationSearch = (initialData: CFDConfigurationWithInheritance[] = []): UseCFDConfigurationSearchReturn => {
  const [data, setData] = useState<CFDConfigurationWithInheritance[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFiltersState] = useState<CFDFilters>(DEFAULT_FILTERS);

  // Use ref to track initialData to avoid infinite loops
  const initialDataRef = useRef(initialData);
  const previousDataSignatureRef = useRef<string>('');

  const search = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);

      await new Promise(resolve => setTimeout(resolve, 500));

      // Always use the latest initialData from ref
      // Clone items to ensure state has distinct references from initialData, allowing changed detection
      let filtered = initialDataRef.current.map(item => ({ ...item }));

      if (filters.configLevel && filters.configLevel !== CFD_STATUS_FILTERS.ALL) {
        filtered = filtered.filter(configuration => configuration.configLevel === filters.configLevel);
      }

      if (filters.campaignId) {
        const campaignId = parseInt(filters.campaignId, 10);
        filtered = filtered.filter(configuration => configuration.campaignId === campaignId);
      }

      if (filters.siteIds) {
        const siteIds = filters.siteIds.split(',').map(id => parseInt(id.trim(), 10));
        filtered = filtered.filter(configuration =>
          configuration.siteIds !== null && configuration.siteIds.some(id => siteIds.includes(id))
        );
      }

      if (filters.status && filters.status !== CFD_STATUS_FILTERS.ALL) {
        const isEnabled = filters.status === CFD_STATUS_FILTERS.ENABLE;
        filtered = filtered.filter(configuration => configuration.status === isEnabled);
      }

      filtered.sort((a, b) => {
        if (a.configLevel === CFD_CONFIG_LEVELS.GLOBAL && b.configLevel !== CFD_CONFIG_LEVELS.GLOBAL) {
          return -1;
        }
        if (a.configLevel !== CFD_CONFIG_LEVELS.GLOBAL && b.configLevel === CFD_CONFIG_LEVELS.GLOBAL) {
          return 1;
        }
        return b.id - a.id;
      });

      setData(filtered);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search configurations');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const setFilters = useCallback((newFilters: CFDFilters) => {
    setFiltersState(newFilters);
  }, []);

  const clearResults = useCallback(() => {
    setData([]);
    setError(null);
    setHasSearched(false);
    setFiltersState(DEFAULT_FILTERS);
  }, []);

  const hasActiveFilters = useMemo(() => {
    return (
      (filters.configLevel !== CFD_STATUS_FILTERS.ALL && filters.configLevel !== undefined) ||
      (filters.campaignId !== null && filters.campaignId !== '') ||
      (filters.siteIds !== '' && filters.siteIds !== null) ||
      (filters.status !== CFD_STATUS_FILTERS.ALL && filters.status !== undefined)
    );
  }, [filters]);

  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    search();
  }, [filters]);

  useEffect(() => {
    initialDataRef.current = initialData;
  }, [initialData]);

  useEffect(() => {
    if (!hasSearched) return;

    setData(prevData => {
      const existingIds = new Set(prevData.map(item => item.id));

      const newItems = initialData.filter(item => !existingIds.has(item.id));

      const updatedData = prevData.map(searchResult => {
        const freshData = initialData.find(d => d.id === searchResult.id);

        if (freshData && (
          freshData.status !== searchResult.status ||
          freshData.configLevel !== searchResult.configLevel ||
          freshData.siteIds?.length !== searchResult.siteIds?.length ||
          freshData.updatedOn !== searchResult.updatedOn
        )) {
          return { ...searchResult, ...freshData };
        }
        return searchResult;
      });

      const filteredNewItems = initialData.filter(d => {
        const exists = prevData.find(p => p.id === d.id);
        if (exists) return false;

        if (filters.configLevel && filters.configLevel !== CFD_STATUS_FILTERS.ALL && d.configLevel !== filters.configLevel) return false;

        if (filters.campaignId) {
          const matchesCampaign = d.campaignId === parseInt(filters.campaignId, 10);
          if (!matchesCampaign) return false;
        }

        if (filters.siteIds && filters.siteIds.length > 0) {
          const siteIds = filters.siteIds.split(',').map(id => parseInt(id.trim(), 10));
          const hasSite = d.siteIds !== null && d.siteIds.some(s => siteIds.includes(s));
          if (!hasSite) return false;
        }
        if (filters.status && filters.status !== CFD_STATUS_FILTERS.ALL) {
          const isActive = d.status === true;
          if (filters.status === CFD_STATUS_FILTERS.ENABLE && !isActive) return false;
          if (filters.status === CFD_STATUS_FILTERS.DISABLE && isActive) return false;
        }
        return true;
      });

      const finalData = [...updatedData, ...filteredNewItems];

      finalData.sort((a, b) => {
        if (a.configLevel === CFD_CONFIG_LEVELS.GLOBAL && b.configLevel !== CFD_CONFIG_LEVELS.GLOBAL) {
          return -1;
        }
        if (a.configLevel !== CFD_CONFIG_LEVELS.GLOBAL && b.configLevel === CFD_CONFIG_LEVELS.GLOBAL) {
          return 1;
        }
        return b.id - a.id;
      });

      const hasChanges = finalData.length !== prevData.length ||
        finalData.some((item, idx) => item !== prevData[idx]);

      return hasChanges ? finalData : prevData;
    });
  }, [initialData, hasSearched, filters]);

  return {
    data,
    loading,
    error,
    hasSearched,
    hasActiveFilters,
    search,
    setFilters,
    clearResults,
  };
};
