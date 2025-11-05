import {CampaignApiResponse} from '@/types/campaign';

/**
 * Mock campaign data for E2E tests
 */

export const mockCampaigns = [
  {
    value: 12345,
    id: '12345',
    name: 'Test Campaign 12345',
    status: 'active',
    country: 'ID'
  },
  {
    value: 67890,
    id: '67890',
    name: 'Test Campaign 67890',
    status: 'active',
    country: 'ID'
  },
  {
    value: 1001,
    id: '1001',
    name: 'Summer Campaign 2024',
    status: 'active',
    country: 'ID'
  },
  {
    value: 1002,
    id: '1002',
    name: 'Back to School Campaign',
    status: 'active',
    country: 'ID'
  },
  {
    value: 2001,
    id: '2001',
    name: 'Winter Sale Campaign',
    status: 'active',
    country: 'VN'
  },
  {
    value: 2002,
    id: '2002',
    name: 'Spring Festival Campaign',
    status: 'active',
    country: 'VN'
  },
  {
    value: 3001,
    id: '3001',
    name: 'New Year Campaign',
    status: 'active',
    country: 'TH'
  },
  {
    value: 3002,
    id: '3002',
    name: 'Mid Year Sale Campaign',
    status: 'active',
    country: 'TH'
  }
];

export const mockCampaignApiResponse: CampaignApiResponse = {
  data: mockCampaigns
};

/**
 * Create mock campaign API response with filtering
 */
export const createMockCampaignResponse = (countryCode?: string, searchKeyword?: string): CampaignApiResponse => {
  let filteredCampaigns = mockCampaigns;

  // Filter by country if specified
  if (countryCode) {
    filteredCampaigns = filteredCampaigns.filter(campaign => 
      campaign.country === countryCode
    );
  }

  // Filter by search keyword if specified
  if (searchKeyword) {
    const keyword = searchKeyword.toLowerCase();
    filteredCampaigns = filteredCampaigns.filter(campaign =>
      campaign.name.toLowerCase().includes(keyword) ||
      campaign.value.toString().toLowerCase().includes(keyword)
    );
  }

  return {
    data: filteredCampaigns
  };
};

/**
 * Mock API response structure for campaigns endpoint
 */
export const mockCampaignsApiResponse = {
  data: mockCampaignApiResponse,
  message: 'Campaigns retrieved successfully'
};
