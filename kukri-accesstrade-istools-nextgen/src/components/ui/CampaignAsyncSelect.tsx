'use client';

import React, { useCallback, useMemo, useState, useEffect, useRef } from 'react';
import AsyncSelect from 'react-select/async';
import { AlertCircle } from 'lucide-react';
import { SelectOption } from '@/types/select';
import { CampaignApiResponse } from '@/types/campaign';
import { useLegacyApi } from '@/hooks/useApi';
import { API_ENDPOINTS } from '@/constants/api';

export interface CampaignAsyncSelectProps {
  value: string | null;
  onChange: (value: string | null) => void;
  countryCode?: string;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  disabled?: boolean;
  className?: string;
}

interface CampaignCache {
  [countryCode: string]: {
    campaigns: SelectOption<string>[];
    timestamp: number;
    loading: boolean;
  };
}

const campaignCache: CampaignCache = {};
const CACHE_DURATION = 5 * 60 * 1000; 

const CampaignAsyncSelect: React.FC<CampaignAsyncSelectProps> = ({
  value,
  onChange,
  countryCode = 'ID',
  placeholder = 'Search and select a campaign...',
  required = false,
  error = false,
  disabled = false,
  className = ''
}) => {
  const [campaignsError, setCampaignsError] = useState<string | null>(null);
  const [initialCampaigns, setInitialCampaigns] = useState<SelectOption<string>[]>([]);
  const [hasLoadedInitial, setHasLoadedInitial] = useState(false);
  const [lastCountryCode, setLastCountryCode] = useState<string>(countryCode);
  const [refreshCounter, setRefreshCounter] = useState(0);
  const [isLoadingInitial, setIsLoadingInitial] = useState(false);
  const loadingRef = useRef<{ [key: string]: boolean }>({});
  const { get } = useLegacyApi();

  const loadInitialCampaigns = useCallback(async (): Promise<SelectOption<string>[]> => {
    const cacheKey = `initial_${countryCode}`;
    if (hasLoadedInitial && initialCampaigns.length > 0 && lastCountryCode === countryCode) {
      return initialCampaigns;
    }
    const cached = campaignCache[countryCode];
    const isValidCache = cached && cached.campaigns.length > 0 && (Date.now() - cached.timestamp) < CACHE_DURATION;
    if (isValidCache) {
      setInitialCampaigns(cached.campaigns);
      setHasLoadedInitial(true);
      return cached.campaigns;
    }
    if (loadingRef.current[cacheKey] || isLoadingInitial) {
      return initialCampaigns;
    }
    loadingRef.current[cacheKey] = true;
    setIsLoadingInitial(true);
    setCampaignsError(null);
    try {
      const params = new URLSearchParams();
      params.append('searchKeyword', '');
      params.append('countryCode', countryCode);
      const url = `${API_ENDPOINTS.CAMPAIGN_NAMES_IDS}?${params.toString()}`;
      const response = await get<CampaignApiResponse>(url);
      const campaignList = Array.isArray(response) ? response : (response.campaigns || response.data || []);
      const options = campaignList.map(campaign => {
        const campaignValue = String(campaign.value || campaign.id);
        return { value: campaignValue, label: `${campaignValue} - ${campaign.name}`, data: campaign };
      });
      campaignCache[countryCode] = { campaigns: options, timestamp: Date.now(), loading: false };
      setInitialCampaigns(options);
      setHasLoadedInitial(true);
      return options;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load initial campaigns';
      setCampaignsError(errorMessage);
      console.error('❌ Initial campaigns load error:', error);
      return [];
    } finally {
      loadingRef.current[cacheKey] = false;
      setIsLoadingInitial(false);
    }
  }, [get, countryCode, hasLoadedInitial, initialCampaigns, lastCountryCode, isLoadingInitial]);

  useEffect(() => {
    if (countryCode !== lastCountryCode) {
      const cached = campaignCache[countryCode];
      const isValidCache = cached && 
        cached.campaigns.length > 0 && 
        (Date.now() - cached.timestamp) < CACHE_DURATION;

      if (isValidCache) {
        setInitialCampaigns(cached.campaigns);
        setHasLoadedInitial(true);
      } else {
        setInitialCampaigns([]);
        setHasLoadedInitial(false);
        loadInitialCampaigns();
      }
      
      setLastCountryCode(countryCode);
      setCampaignsError(null);
      setIsLoadingInitial(false);
      setRefreshCounter(prev => prev + 1);
    }
  }, [countryCode, lastCountryCode, loadInitialCampaigns]);

  useEffect(() => {
   
    if (!hasLoadedInitial && !isLoadingInitial && initialCampaigns.length === 0) {
      loadInitialCampaigns();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on mount 

  


  const searchCampaigns = useCallback(async (inputValue: string, searchCountryCode: string): Promise<SelectOption<string>[]> => {
    const searchKey = `search_${searchCountryCode}_${inputValue}`;
    
    if (loadingRef.current[searchKey]) {
      return [];
    }

    loadingRef.current[searchKey] = true;
    
    try {
      const params = new URLSearchParams();
      params.append('searchKeyword', inputValue);
      params.append('countryCode', searchCountryCode);

      const url = `${API_ENDPOINTS.CAMPAIGN_NAMES_IDS}?${params.toString()}`;
      
      const response = await get<CampaignApiResponse>(url);
      
      const campaignList = Array.isArray(response) ? response : (response.campaigns || response.data || []);
      
      const options = campaignList.map(campaign => {
        const campaignValue = String(campaign.value || campaign.id);
        return {
          value: campaignValue,
          label: `${campaignValue} - ${campaign.name}`,
          data: campaign
        };
      });
      
      setCampaignsError(null);
      return options;
    } catch (error) {
      setCampaignsError(error instanceof Error ? error.message : 'Failed to search campaigns');
      console.error('❌ Campaign search error:', error);
      return [];
    } finally {
      loadingRef.current[searchKey] = false;
    }
  }, [get]);

  const loadOptionsWithCountry = useCallback(
    (inputValue: string): Promise<SelectOption<string>[]> => {
      
      if (!inputValue || inputValue.length < 3) {
        return loadInitialCampaigns();
      }
      
      return searchCampaigns(inputValue, countryCode);
    },
    [loadInitialCampaigns, searchCampaigns, countryCode]
  );



  const selectedValue = useMemo(() => {
    if (!value) return null;
    
    const foundCampaign = initialCampaigns.find(option => option.value === value);
    if (foundCampaign) {
      return foundCampaign;
    }
    
    return {
      value,
      label: `${value} - Campaign`,
      data: { value: parseInt(value) || 0, name: 'Campaign' }
    };
  }, [value, initialCampaigns]);

  const handleChange = (selectedOption: SelectOption<string> | null) => {
    onChange(selectedOption ? selectedOption.value : null);
  };

  const customStyles = {
    control: (provided: Record<string, unknown>, state: { isFocused: boolean }) => ({
      ...provided,
      minHeight: '48px',
      borderColor: error 
        ? '#ef4444' 
        : state.isFocused 
        ? '#45a049' 
        : '#d1d5db',
      boxShadow: state.isFocused 
        ? (error ? '0 0 0 1px #ef4444' : '0 0 0 1px #45a049')
        : 'none',
      '&:hover': {
        borderColor: error ? '#ef4444' : '#9ca3af'
      },
      backgroundColor: disabled ? '#f9fafb' : 'white',
      cursor: disabled ? 'not-allowed' : 'default'
    }),
    option: (provided: Record<string, unknown>, state: { isSelected: boolean; isFocused: boolean }) => ({
      ...provided,
      backgroundColor: state.isSelected 
        ? '#45a049' 
        : state.isFocused 
        ? '#eff6ff' 
        : 'white',
      color: state.isSelected ? 'white' : '#374151',
      '&:hover': {
        backgroundColor: state.isSelected ? '#45a049' : '#eff6ff'
      }
    }),
    placeholder: (provided: Record<string, unknown>) => ({
      ...provided,
      color: '#9ca3af'
    }),
    loadingMessage: (provided: Record<string, unknown>) => ({
      ...provided,
      color: '#6b7280'
    }),
    noOptionsMessage: (provided: Record<string, unknown>) => ({
      ...provided,
      color: '#6b7280'
    }),
    menu: (provided: Record<string, unknown>) => ({
      ...provided,
      zIndex: 9999
    }),
    menuPortal: (provided: Record<string, unknown>) => ({
      ...provided,
      zIndex: 9999
    })
  };

  return (
    <div className={className}>
      <AsyncSelect<SelectOption<string>>
        key={`campaign-select-${countryCode}-${refreshCounter}`}
        value={selectedValue}
        onChange={handleChange}
        loadOptions={loadOptionsWithCountry}
        defaultOptions={initialCampaigns}
        cacheOptions={true}
        placeholder={placeholder}
        noOptionsMessage={({ inputValue }) =>
          !inputValue || inputValue.length < 3
            ? hasLoadedInitial
              ? 'Select a campaign or type to search...'
              : 'Loading campaigns...'
            : `No campaigns found for "${inputValue}"`
        }
        loadingMessage={() => 'Loading campaigns...'}
        styles={customStyles}
        isDisabled={disabled}
        isClearable
        isSearchable
        menuPlacement="bottom"
        classNamePrefix="campaign-select"
        aria-label="Campaign selection"
        aria-required={required}
        aria-invalid={error}
        onMenuOpen={() => {
          if (!hasLoadedInitial) {
            loadInitialCampaigns();
          }
        }}
      />
      
      {/* Error message */}
      {campaignsError && (
        <div className="mt-2 flex items-center text-sm text-red-600">
          <AlertCircle className="h-4 w-4 mr-1" />
          Failed to load campaigns: {campaignsError}
        </div>
      )}
    </div>
  );
};

export default CampaignAsyncSelect;