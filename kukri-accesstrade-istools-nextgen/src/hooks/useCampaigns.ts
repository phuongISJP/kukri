'use client';

import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { useLegacyApi } from '@/hooks/useApi';
import { API_ENDPOINTS } from '@/constants/api';
import { SelectOption } from '@/types/select';
import { Campaign, CampaignApiResponse, CampaignFilters } from '@/types/campaign';
import { debounce } from 'lodash';

export interface AsyncSearchOptions {
  inputValue: string;
  countryCode?: string;
}

interface UseCampaignsOptions {
  immediate?: boolean;
  searchKeyword?: string;
  countryCode?: string;
}

interface UseCampaignsReturn {
  campaigns: Campaign[];
  campaignOptions: SelectOption<string>[];
  loading: boolean;
  error: string | null;
  refetch: (filters?: CampaignFilters) => Promise<void>;
  loadOptions: (inputValue: string, countryCode?: string) => Promise<SelectOption<string>[]>;
  searchCampaigns: (options: AsyncSearchOptions) => Promise<SelectOption<string>[]>;
  loadInitialCampaigns: (countryCode?: string) => Promise<SelectOption<string>[]>;
}

export function useCampaigns(options: UseCampaignsOptions = {}): UseCampaignsReturn {
  const immediate = options.immediate ?? false;
  const searchKeyword = options.searchKeyword ?? '';
  const countryCode = options.countryCode ?? 'ID';


  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hasInitializedRef = useRef(false);
  const lastParamsRef = useRef<string | null>(null);
  const isLoadingRef = useRef(false);

  const { get } = useLegacyApi();

  const fetchCampaigns = useCallback(async (filters?: CampaignFilters, forceRefresh = false) => {
    const keyword = filters?.searchKeyword || '';
    const country = filters?.countryCode || 'ID';

    const currentParams = `${keyword}|${country}`;

    if (isLoadingRef.current) {
      return;
    }

    if (!forceRefresh && currentParams === lastParamsRef.current && campaigns.length > 0) {
      return;
    }


    lastParamsRef.current = currentParams;
    isLoadingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      params.append('searchKeyword', keyword);
      params.append('countryCode', country);

      const response = await get<CampaignApiResponse>(`${API_ENDPOINTS.CAMPAIGN_NAMES_IDS}?${params.toString()}`);
      const campaignList = Array.isArray(response) ? response : (response.campaigns || response.data || []);
      setCampaigns(campaignList);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to fetch campaigns';
      setError(errorMsg);
      setCampaigns([]);
    } finally {
      isLoadingRef.current = false;
      setLoading(false);
    }
  }, [get, campaigns.length]);

  useEffect(() => {
    if (immediate && !hasInitializedRef.current) {
      hasInitializedRef.current = true;
      fetchCampaigns({ searchKeyword, countryCode });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on mount, dependencies managed via ref

  const campaignOptions: SelectOption<string>[] = useMemo(() => {
    return campaigns.map(campaign => {
      const campaignValue = String(campaign.value ?? campaign.id ?? '');
      return {
        value: campaignValue,
        label: `${campaignValue} - ${campaign.name}`,
        data: campaign
      };
    }).filter(option => option.value !== '');
  }, [campaigns]);

  const refetch = useCallback(async (filters?: CampaignFilters) => {
    lastParamsRef.current = null;
    await fetchCampaigns(filters, true);
  }, [fetchCampaigns]);

  const loadInitialCampaigns = useCallback(async (countryCode: string = 'ID'): Promise<SelectOption<string>[]> => {

    try {
      const params = new URLSearchParams();
      params.append('searchKeyword', '');
      params.append('countryCode', countryCode);

      const response = await get<CampaignApiResponse>(`${API_ENDPOINTS.CAMPAIGN_NAMES_IDS}?${params.toString()}`);
      const campaignList = Array.isArray(response) ? response : (response.campaigns || response.data || []);

      const options = campaignList.map(campaign => {
        const campaignValue = String(campaign.value ?? campaign.id ?? '');
        return {
          value: campaignValue,
          label: `${campaignValue} - ${campaign.name}`,
          data: campaign
        };
      }).filter(option => option.value !== '');

      return options;
    } catch (error) {
      console.error('❌ Initial campaigns load error:', error);
      return [];
    }
  }, [get]);

  const searchCampaigns = useCallback(async (options: AsyncSearchOptions): Promise<SelectOption<string>[]> => {
    const { inputValue, countryCode: searchCountryCode } = options;
    const country = searchCountryCode || 'ID';

    if (!inputValue || inputValue.length < 3) {
      return loadInitialCampaigns(country);
    }


    try {
      const params = new URLSearchParams();
      params.append('searchKeyword', inputValue);
      params.append('countryCode', country);

      const response = await get<CampaignApiResponse>(`${API_ENDPOINTS.CAMPAIGN_NAMES_IDS}?${params.toString()}`);
      const campaignList = Array.isArray(response) ? response : (response.campaigns || response.data || []);

      const options = campaignList.map(campaign => {
        const campaignValue = String(campaign.value ?? campaign.id ?? '');
        return {
          value: campaignValue,
          label: `${campaignValue} - ${campaign.name}`,
          data: campaign
        };
      }).filter(option => option.value !== '');

      return options;
    } catch (error) {
      console.error('❌ Async search error:', error);
      return [];
    }
  }, [get, loadInitialCampaigns]);

  const debouncedSearchCampaigns = useMemo(
    () => debounce(async (inputValue: string, countryCode?: string): Promise<SelectOption<string>[]> => {
      return searchCampaigns({ inputValue, countryCode });
    }, 500),
    [searchCampaigns]
  );

  const loadOptions = useCallback(
    (inputValue: string, countryCode?: string): Promise<SelectOption<string>[]> => {
      const result = debouncedSearchCampaigns(inputValue, countryCode);
      return result || Promise.resolve([]);
    },
    [debouncedSearchCampaigns]
  );

  return {
    campaigns,
    campaignOptions,
    loading,
    error,
    refetch,
    loadOptions,
    searchCampaigns,
    loadInitialCampaigns
  };
}

export default useCampaigns;