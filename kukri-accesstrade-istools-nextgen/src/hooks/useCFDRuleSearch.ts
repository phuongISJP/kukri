'use client';

import { useState, useCallback } from 'react';
import { CFDRuleWithInheritance, CFDFilters } from '@/types/cfd';

interface UseCFDRuleSearchReturn {
  data: CFDRuleWithInheritance[];
  loading: boolean;
  error: string | null;
  hasSearched: boolean;
  search: (filters: CFDFilters) => Promise<void>;
  clearResults: () => void;
}

export const useCFDRuleSearch = (initialData: CFDRuleWithInheritance[] = []): UseCFDRuleSearchReturn => {
  const [data, setData] = useState<CFDRuleWithInheritance[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (filters: CFDFilters) => {
    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Filter logic
      let filtered = [...initialData];

      // Filter by config level
      if (filters.configLevel && filters.configLevel !== 'ALL') {
        filtered = filtered.filter(rule => rule.config_level === filters.configLevel);
      }

      // Filter by campaign ID
      if (filters.campaignId) {
        const campaignId = parseInt(filters.campaignId, 10);
        filtered = filtered.filter(rule => rule.campaign_id === campaignId);
      }

      // Filter by site IDs
      if (filters.siteIds) {
        const siteIds = filters.siteIds.split(',').map(id => parseInt(id.trim(), 10));
        filtered = filtered.filter(rule =>
          rule.site_id !== null && rule.site_id.some(id => siteIds.includes(id))
        );
      }

      // Filter by status
      if (filters.status && filters.status !== 'ALL') {
        const isEnabled = filters.status === 'ENABLE';
        filtered = filtered.filter(rule => rule.status === isEnabled);
      }

      setData(filtered);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search rules');
      console.error('❌ CFD Rule search failed:', err);
    } finally {
      setLoading(false);
    }
  }, [initialData]);

  const clearResults = useCallback(() => {
    setData([]);
    setError(null);
    setHasSearched(false);
  }, []);

  return {
    data,
    loading,
    error,
    hasSearched,
    search,
    clearResults,
  };
};
