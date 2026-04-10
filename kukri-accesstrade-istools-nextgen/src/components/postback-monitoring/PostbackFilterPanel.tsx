'use client';

import React, { useEffect, useState } from 'react';
import { PostbackFiltersState } from '@/types/postback';
import { Filter, Search } from 'lucide-react';
import { Button, Form, FormGroup, Input, DateRangePicker, FormErrorText } from '@/components/ui/tailwind';
import { type DateRange } from '@/components/ui/tailwind/DateRangePicker';
import dayjs from 'dayjs';

interface PostbackFilterPanelProps {
  filters: PostbackFiltersState;
  onFilterChange: (filters: Partial<PostbackFiltersState>) => void;
  onSearch?: () => void;
  isLoading?: boolean;
}

const PostbackFilterPanel: React.FC<PostbackFilterPanelProps> = ({
  filters,
  onFilterChange,
  onSearch,
  isLoading = false,
}) => {
  const [siteIdsError, setSiteIdsError] = useState<string>('');

  const validateCommaSeparatedIds = (value: string, maxCount: number, fieldName: string) => {
    if (!value) return '';
    const ids = value.split(',').map(id => id.trim());

    if (ids.length > maxCount) {
      return `Maximum of ${maxCount} ${fieldName} allowed.`;
    }

    for (const id of ids) {
      if (!/^\d+$/.test(id)) {
        return `${fieldName} must be comma-separated positive integers.`;
      }

      const idValue = parseInt(id, 10);
      if (idValue < 1 || idValue > 9999999) {
        return `${fieldName} must be between 1 and 9999999.`;
      }
    }
    return '';
  };
  const dateRange: DateRange | null = 
    filters.reportDateFrom && filters.reportDateTo
      ? [dayjs(filters.reportDateFrom), dayjs(filters.reportDateTo)]
      : null;

  const handleDateRangeChange = (value: DateRange | null) => {
    if (value) {
      onFilterChange({
        reportDateFrom: value[0].format('YYYY-MM-DD'),
        reportDateTo: value[1].format('YYYY-MM-DD'),
      });
    } else {
      onFilterChange({
        reportDateFrom: null,
        reportDateTo: null,
      });
    }
  };

  const handleSiteIdChange = (value: string) => {
    onFilterChange({ siteIds: value || null });
  };

  // Validate Site IDs whenever they change
  useEffect(() => {
    const error = validateCommaSeparatedIds(filters.siteIds || '', 100, 'Site IDs');
    setSiteIdsError(error);
  }, [filters.siteIds]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Don't submit if there are validation errors
    if (siteIdsError) {
      return;
    }
    onSearch?.();
  };

  const isSearchDisabled = isLoading || Boolean(siteIdsError);

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-visible shadow-sm">
      {/* Header */}
      <div className="px-4 py-4 sm:px-6 sm:py-5 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Filter className="h-5 w-5 text-gray-500 flex-shrink-0" />
          <h3 className="text-base font-semibold text-gray-900">Search Criteria</h3>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-4 py-6 sm:px-6">
        <Form onSubmit={handleSubmit} className="space-y-6">
          {/* Mobile-first responsive grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Date Range */}
            <FormGroup>
              <label htmlFor="dateRange" className="block text-sm font-medium text-gray-700 mb-2">
                Date Range
              </label>
              <DateRangePicker
                value={dateRange}
                onChange={handleDateRangeChange}
                placeholder="Select date range..."
              />
            </FormGroup>

            {/* Site ID(s) */}
            <FormGroup>
              <label htmlFor="siteIds" className="block text-sm font-medium text-gray-700 mb-2">
                Site ID(s)
              </label>
              <Input
                type="text"
                id="siteIds"
                placeholder="e.g., 101, 102, 103"
                value={filters.siteIds || ''}
                onChange={(e) => handleSiteIdChange(e.target.value)}
                disabled={isLoading}
                inputSize="lg"
                error={Boolean(siteIdsError)}
              />
              {siteIdsError && (
                <FormErrorText>{siteIdsError}</FormErrorText>
              )}
            </FormGroup>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end pt-4 border-t border-gray-200 mt-8">
            <Button
              type="submit"
              appearance="primary"
              size="md"
              disabled={isSearchDisabled}
              className="sm:w-auto"
            >
              <Search className="h-4 w-4 mr-2" />
              {isLoading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default PostbackFilterPanel;
