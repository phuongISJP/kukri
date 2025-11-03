'use client';

import {useCallback, useEffect, useRef, useState, useMemo} from 'react';
import {CFDFilters, CFDConfigurationWithInheritance} from '@/types/cfd';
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
      let filtered = [...initialDataRef.current];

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

  // Check if any non-default filters are active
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

  // Update ref when initialData changes
  useEffect(() => {
    initialDataRef.current = initialData;
  }, [initialData]);

  // Sync ALL changes from cache to search results (including new items)
  useEffect(() => {
    if (!hasSearched) return;

    setData(prevData => {
      if (prevData.length === 0) return prevData;

      // Get existing item IDs in search results
      const existingIds = new Set(prevData.map(item => item.id));
      
      // Find new items that match current filters
      const newItems = initialData.filter(item => !existingIds.has(item.id));
      
      // Update existing items with fresh data
      const updatedData = prevData.map(searchResult => {
        const freshData = initialData.find(d => d.id === searchResult.id);
        if (freshData && (
          freshData.status !== searchResult.status || 
          freshData.updatedOn !== searchResult.updatedOn
        )) {
          return { ...searchResult, ...freshData };
        }
        return searchResult;
      });

      // Add new items if they match filters
      let filteredNewItems = newItems;
      
      if (filters.configLevel && filters.configLevel !== CFD_STATUS_FILTERS.ALL) {
        filteredNewItems = filteredNewItems.filter(item => item.configLevel === filters.configLevel);
      }
      if (filters.campaignId) {
        const campaignId = parseInt(filters.campaignId, 10);
        filteredNewItems = filteredNewItems.filter(item => item.campaignId === campaignId);
      }
      if (filters.siteIds) {
        const siteIds = filters.siteIds.split(',').map(id => parseInt(id.trim(), 10));
        filteredNewItems = filteredNewItems.filter(item =>
          item.siteIds !== null && item.siteIds.some(id => siteIds.includes(id))
        );
      }
      if (filters.status && filters.status !== CFD_STATUS_FILTERS.ALL) {
        const isEnabled = filters.status === CFD_STATUS_FILTERS.ENABLE;
        filteredNewItems = filteredNewItems.filter(item => item.status === isEnabled);
      }

      const finalData = [...updatedData, ...filteredNewItems];
      
      // Sort by config level and ID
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
                        finalData.some((item, idx) => item.id !== prevData[idx]?.id);
      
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
