'use client';

import React, {useEffect, useState} from 'react';
import {AlertCircle, Filter, Info, RotateCcw, Search} from 'lucide-react';
import {Button, Form, FormErrorText, FormGroup, Input, MonthRangePicker,} from '@/components/ui/tailwind';

import {type MonthRange} from '@/components/ui/tailwind/MonthRangePicker';
import dayjs from 'dayjs';
import {countryOptions} from '@/constants/filterOptions';
import CampaignAsyncSelect from '@/components/ui/CampaignAsyncSelect';
import CountrySelect from '@/components/ui/CountrySelect';
import {usePublisherRankSearch} from '@/hooks/usePublisherRankSearch';
import {PublisherRankFilters} from '@/types/publisher-rank';
import {currentEnv} from '@/lib/environment';
import {getTestId} from '@/utils/testId';

interface RankHistoryFilterPanelProps {
  searchHook?: ReturnType<typeof usePublisherRankSearch> | {
    data: unknown;
    loading: boolean;
    error: string | null;
    search: (filters: PublisherRankFilters) => Promise<void>;
    clearResults: () => void;
    onPageChange?: (page: number, pageSize: number) => Promise<void>;
  };
}

export default function RankHistoryFilterPanel({ searchHook }: RankHistoryFilterPanelProps = {}) {
  const [dateRange, setDateRange] = useState<MonthRange | null>([
    dayjs().subtract(30, 'day'),
    dayjs(),
  ]);
  
  const [campaignId, setCampaignId] = useState<string | null>(null);
  const [publisherIds, setPublisherIds] = useState('');
  const [siteIds, setSiteIds] = useState('');
  const [country, setCountry] = useState<string | null>(currentEnv.defaultSelectedCountryCode);
  const [rank, setRank] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const localHook = usePublisherRankSearch();
  const activeHook = searchHook || localHook;
  const {  loading: searchLoading, error: searchError, search, clearResults } = activeHook;

  const campaignsLoading = false;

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

  const validateRank = (value: string) => {
    if (!value) return '';
    const ranks = value.split(',').map(r => r.trim());

    if (ranks.length > 10) {
      return 'Maximum of 10 rank values allowed.';
    }

    for (const r of ranks) {
      if (!/^\d+$/.test(r)) {
        return 'Rank values must be comma-separated integers.';
      }

      const rankValue = parseInt(r, 10);
      if (rankValue < 0 || rankValue > 999) {
        return 'Each rank value must be between 0 and 999.';
      }
    }
    return '';
  };

  const handleReset = () => {
    setDateRange([dayjs().subtract(30, 'day'), dayjs()]);
    setCampaignId(null);
    setPublisherIds('');
    setSiteIds('');
    setCountry(currentEnv.defaultSelectedCountryCode);
    setRank('');
    setErrors({});
    setHasAttemptedSubmit(false);
    clearResults();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);

    if (!campaignId || !country || !dateRange) {
      console.error('❌ Missing required fields:', { campaignId, country, dateRange });
      return;
    }

    const filters: PublisherRankFilters = {
      campaignId,
      publisherIds: publisherIds.trim(),
      siteIds: siteIds.trim(),
      countryCode: country,
      ranks: rank.trim(),
      startMonth: dateRange[0]?.format('YYYY-MM') || null,
      endMonth: dateRange[1]?.format('YYYY-MM') || null,
      page: 1,
      pageSize: 10
    };


    try {
      await search(filters);
    } catch (error) {
      console.error('❌ Search failed:', error);
    }
  };

  useEffect(() => {
    if (country) {
      setCampaignId(null);
    }
  }, [country]);

  useEffect(() => {
    const newErrors: { [key: string]: string } = {};
    newErrors.publisherIds = validateCommaSeparatedIds(publisherIds, 100, 'Publisher IDs');
    newErrors.siteIds = validateCommaSeparatedIds(siteIds, 100, 'Site IDs');
    newErrors.rank = validateRank(rank);
    setErrors(newErrors);
  }, [publisherIds, siteIds, rank]);

  const isSearchDisabled = !campaignId || Object.values(errors).some(Boolean) || campaignsLoading || searchLoading;

  return (
    <div {...getTestId('rank-history-filter-panel')} className="bg-white shadow-sm border border-gray-200 rounded-lg overflow-visible">
      {/* Header */}
      <div className="px-4 py-4 sm:px-6 sm:py-5 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <Filter className="h-5 w-5 text-gray-500 flex-shrink-0" />
          <h3 className="text-base font-semibold text-gray-900">Search Criteria</h3>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-4 py-6 sm:px-6 relative">
        <Form onSubmit={handleSubmit} className="space-y-6">
          {/* Mobile-first responsive grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">

            {/* Column 1 - Primary Filters */}
            <div className="space-y-6">
              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date Range
                </label>
                <MonthRangePicker
                  value={dateRange}
                  onChange={setDateRange}
                  placeholder="Select date range..."
                  {...getTestId('rank-history-date-range-range-picker')}
                />
              </div>
              {/* Campaign - Required Field */}
              <FormGroup>
                <label htmlFor="campaignId" className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign <span className="text-red-500 ml-1">*</span>
                </label>
                <CampaignAsyncSelect
                  value={campaignId}
                  onChange={(v) => setCampaignId(v as string | null)}
                  countryCode={country || currentEnv.defaultSelectedCountryCode}
                  placeholder="Search and select a campaign..."
                  required
                  error={hasAttemptedSubmit && !campaignId}
                  disabled={false}
                  className=""
                />
                {hasAttemptedSubmit && !campaignId && (
                  <FormErrorText>Campaign selection is required</FormErrorText>
                )}
              </FormGroup>

              {/* Country */}
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                  Country 
                </label>
                <CountrySelect
                  value={country}
                  onChange={(v) => setCountry(v as string | null)}
                  options={countryOptions}
                  placeholder={countryOptions.length === 1 ? countryOptions[0].label : "Select a country..."}
                  required={false}
                  error={false}
                  disabled={countryOptions.length === 1}
                  className={countryOptions.length === 1 ? "opacity-60" : ""}
                />
              </div>
            </div>

            {/* Column 2 - Secondary Filters */}
            <div className="space-y-6">
              {/* Publisher ID(s) */}
              <FormGroup>
                <label htmlFor="publisherIds" className="block text-sm font-medium text-gray-700 mb-2">
                  Publisher ID(s)
                </label>
                <Input
                  type="text"
                  id="publisherIds"
                  value={publisherIds}
                  onChange={(e) => setPublisherIds(e.target.value)}
                  placeholder="e.g., 1001, 1002, ..."
                  error={!!errors.publisherIds}
                  inputSize="lg"
                />
                {errors.publisherIds && (
                  <FormErrorText>{errors.publisherIds}</FormErrorText>
                )}
              </FormGroup>

              {/* Site ID(s) */}
              <FormGroup>
                <label htmlFor="siteIds" className="block text-sm font-medium text-gray-700 mb-2">
                  Site ID(s)
                </label>
                <Input
                  type="text"
                  id="siteIds"
                  value={siteIds}
                  onChange={(e) => setSiteIds(e.target.value)}
                  placeholder="e.g., 2001, 2002, ..."
                  error={!!errors.siteIds}
                  inputSize="lg"
                />
                {errors.siteIds && (
                  <FormErrorText>{errors.siteIds}</FormErrorText>
                )}
              </FormGroup>

              {/* Rank */}
              <FormGroup>
                <label htmlFor="rank" className="block text-sm font-medium text-gray-700 mb-2">
                  Rank
                </label>
                <Input
                  type="text"
                  id="rank"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  placeholder="e.g., 100, 500, ... (range 0-999, max 10)"
                  error={!!errors.rank}
                  inputSize="lg"
                />
                {errors.rank && (
                  <FormErrorText>{errors.rank}</FormErrorText>
                )}
              </FormGroup>
            </div>
          </div>

          {/* Action Buttons and Info */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            {/* Validation Message - Only show for campaign issues when not loading */}
            {(!campaignId || campaignsLoading) && !searchLoading && (
              <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start">
                  <Info className="h-5 w-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div className="text-sm text-amber-800">
                    {campaignsLoading ? (
                      <>
                        <p className="font-medium">Loading campaigns</p>
                        <p className="mt-1">Please wait while we load the campaign list.</p>
                      </>
                    ) : (
                      <>
                        <p className="font-medium">Campaign selection required</p>
                        <p className="mt-1">Please select a campaign before searching.</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons - Mobile-first responsive */}
            <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:justify-end sm:space-x-6">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleReset}
                className="sm:w-auto"
              >
                <RotateCcw className="h-5 w-5 mr-2 sm:h-4 sm:w-4" />
                Reset
              </Button>
              <Button
                type="submit"
                size="md"
                appearance={!isSearchDisabled ? 'primary' : 'default'}
                disabled={isSearchDisabled}
                className="sm:w-auto"
                {...getTestId('rank-history-search-button')}
              >
                <Search className="h-5 w-5 mr-2 sm:h-4 sm:w-4" />
                {searchLoading ? 'Searching...' : 'Search'}
              </Button>
            </div>
          </div>

          {/* Search Error Display */}
          {searchError && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 mr-3 flex-shrink-0" />
                <div className="text-sm text-red-800">
                  <p className="font-medium">Search Error</p>
                  <p className="mt-1">{searchError}</p>
                </div>
              </div>
            </div>
          )}
        </Form>
      </div>
    </div>
  );
}
