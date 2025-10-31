import { useState, useMemo, useCallback } from 'react';
import { CFD_SORT_FIELDS, type CFDSortField } from '@/constants/cfd';
import type { CFDConfigurationWithInheritance } from '@/types/cfd';

export interface UseCFDSortOptions {
  initialSortBy?: CFDSortField;
  initialSortDirection?: 'asc' | 'desc';
  onSortChange?: (sortBy: CFDSortField, sortDirection: 'asc' | 'desc') => void;
}

export interface UseCFDSortReturn {
  sortedData: CFDConfigurationWithInheritance[];
  sortBy: CFDSortField;
  sortDirection: 'asc' | 'desc';
  handleSort: (column: CFDSortField) => void;
}

export function sortCFDConfigurations(
  data: CFDConfigurationWithInheritance[],
  sortBy: CFDSortField,
  sortDirection: 'asc' | 'desc'
): CFDConfigurationWithInheritance[] {
  return [...data].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case CFD_SORT_FIELDS.ID:
        comparison = a.id - b.id;
        break;

      case CFD_SORT_FIELDS.CAMPAIGN_ID:
        const aCampaign = a.campaignId || 0;
        const bCampaign = b.campaignId || 0;
        comparison = aCampaign - bCampaign;
        break;

      case CFD_SORT_FIELDS.SITE_IDS:
        const aSite = a.siteIds && a.siteIds.length > 0 ? a.siteIds[0] : 0;
        const bSite = b.siteIds && b.siteIds.length > 0 ? b.siteIds[0] : 0;
        comparison = aSite - bSite;
        break;

      case CFD_SORT_FIELDS.STATUS:
        comparison = Number(b.status) - Number(a.status);
        break;

      case CFD_SORT_FIELDS.LAST_MODIFIED:
      case CFD_SORT_FIELDS.UPDATED_ON:
      default:
        comparison = new Date(b.updatedOn).getTime() - new Date(a.updatedOn).getTime();
        break;
    }

    if (comparison !== 0) {
      return sortDirection === 'asc' ? comparison : -comparison;
    }

    return b.id - a.id;
  });
}

export function useCFDSort(
  data: CFDConfigurationWithInheritance[],
  options: UseCFDSortOptions = {}
): UseCFDSortReturn {
  const {
    initialSortBy = CFD_SORT_FIELDS.ID,
    initialSortDirection = 'desc',
    onSortChange
  } = options;

  const [sortBy, setSortBy] = useState<CFDSortField>(initialSortBy);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(initialSortDirection);

  const sortedData = useMemo(() => {
    return sortCFDConfigurations(data, sortBy, sortDirection);
  }, [data, sortBy, sortDirection]);

  const handleSort = useCallback((column: CFDSortField) => {
    let newDirection: 'asc' | 'desc';

    if (sortBy === column) {
      newDirection = sortDirection === 'asc' ? 'desc' : 'asc';
      setSortDirection(newDirection);
    } else {
      newDirection = 'asc';
      setSortBy(column);
      setSortDirection(newDirection);
    }

    onSortChange?.(column, newDirection);
  }, [sortBy, sortDirection, onSortChange]);

  return {
    sortedData,
    sortBy,
    sortDirection,
    handleSort
  };
}
