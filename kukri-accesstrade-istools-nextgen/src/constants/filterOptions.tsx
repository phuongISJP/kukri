import { SelectOption } from '@/types/select';
import { currentEnv } from '@/lib/environment';
import { PublisherStatus } from '@/types/publisher';

export const dateRangeOptions: SelectOption<string>[] = [
  { value: 'thismonth', label: 'This Month' },
  { value: 'lastmonth', label: 'Last Month' },
  { value: 'last3months', label: 'Last 3 Months' },
  { value: 'last6months', label: 'Last 6 Months' },
  { value: 'custom', label: 'Custom Range' },
];

const allCountryOptions: SelectOption<string>[] = [
  { value: 'VN', label: 'Vietnam' },
  { value: 'TH', label: 'Thailand' },
  { value: 'ID', label: 'Indonesia' },
  { value: 'MY', label: 'Malaysia' },
  { value: 'SG', label: 'Singapore' },
];

/**
 * Get country options based on the current environment's COUNTRY_CODE
 * COUNTRY_CODE=ID => Indonesia, Malaysia, Singapore
 * COUNTRY_CODE=TH => Thailand only
 * COUNTRY_CODE=VN => Vietnam only
 */
function getCountryOptionsByEnvironment(): SelectOption<string>[] {
  const countryCode = currentEnv.countryCode;
  
  switch (countryCode) {
    case 'ID':
      return [
        { value: 'ID', label: 'Indonesia' },
        { value: 'MY', label: 'Malaysia' },
        { value: 'SG', label: 'Singapore' },
      ];
    case 'TH':
      return [
        { value: 'TH', label: 'Thailand' },
      ];
    case 'VN':
      return [
        { value: 'VN', label: 'Vietnam' },
      ];
    default:
      return allCountryOptions;
  }
}

export const countryOptions: SelectOption<string>[] = getCountryOptionsByEnvironment();

export const publisherStatusOptions: SelectOption<PublisherStatus>[] = [
  { value: 'ACTIVATED', label: 'Activated' },
  { value: 'NOT_ACTIVATED', label: 'Not Activated' },
  { value: 'DENIED', label: 'Denied' },
];

export const cfdConfigLevelOptions: SelectOption<string>[] = [
  { value: 'ALL', label: 'All Levels' },
  { value: 'GLOBAL', label: 'Global' },
  { value: 'CAMPAIGN', label: 'Campaign' },
  { value: 'CAMPAIGN_SITE', label: 'Campaign Site' },
];

export const cfdStatusOptions: SelectOption<string>[] = [
  { value: 'ALL', label: 'All' },
  { value: 'ENABLE', label: 'Enable' },
  { value: 'DISABLE', label: 'Disable' },
];

