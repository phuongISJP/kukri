import {AuthResponse} from '@/types/auth';
import {CFDConfiguration, ClickFloodDetectionConfigApiResponse} from '@/types/cfd';

/**
 * Mock Data Factories
 * Reusable test data for unit tests
 */


export const mockAuthResponse: AuthResponse = {
  accountId: 'test-account-123',
  userUid: 'test-user-uid-456',
  secretKey: 'test-secret-key-789',
  email: 'test@accesstrade.com',
};

export const mockAuthCredentials = {
  id: 'test@accesstrade.com',
  password: 'testPassword123',
};


export const mockGlobalCFDRule: CFDConfiguration = {
  id: 1,
  configLevel: 'GLOBAL',
  campaignId: null,
  siteIds: [],
  minuteThreshold: 100,
  hourThreshold: 500,
  dayThreshold: 2000,
  enableDetectMinute: true,
  enableDetectHour: true,
  enableDetectDay: true,
  enableNotification: true,
  emailRecipients: ['admin@accesstrade.com'],
  status: true,
  updatedOn: '2024-01-01T00:00:00Z',
  createdBy: 'admin@accesstrade.com',
};

export const mockCampaignCFDRule: CFDConfiguration = {
  id: 2,
  configLevel: 'CAMPAIGN',
  campaignId: 100,
  siteIds: [],
  minuteThreshold: 50,
  hourThreshold: 0, 
  dayThreshold: 0, 
  enableDetectMinute: true,
  enableDetectHour: false,
  enableDetectDay: false,
  enableNotification: true,
  emailRecipients: ['campaign@accesstrade.com'],
  status: true,
  updatedOn: '2024-01-02T00:00:00Z',
  createdBy: 'campaign@accesstrade.com',
};

export const mockSiteCFDRule: CFDConfiguration = {
  id: 3,
  configLevel: 'CAMPAIGN_SITE',
  campaignId: 100,
  siteIds: [200],
  minuteThreshold: 0,
  hourThreshold: 300,
  dayThreshold: 0, 
  enableDetectMinute: false,
  enableDetectHour: true,
  enableDetectDay: false,
  enableNotification: true,
  emailRecipients: ['site@accesstrade.com'],
  status: false,
  updatedOn: '2024-01-03T00:00:00Z',
  createdBy: 'site@accesstrade.com',
};

export const mockCFDRules: CFDConfiguration[] = [
  mockGlobalCFDRule,
  mockCampaignCFDRule,
  mockSiteCFDRule,
];


export const mockCampaigns = [
  { id: 100, name: 'Test Campaign', status: 'active' },
  { id: 101, name: 'Another Campaign', status: 'active' },
  { id: 102, name: 'Inactive Campaign', status: 'inactive' },
];


export const createMockCFDRule = (overrides: Partial<CFDConfiguration> = {}): CFDConfiguration => ({
  id: Date.now(),
  configLevel: 'GLOBAL',
  campaignId: null,
  siteIds: [],
  minuteThreshold: 0, // Required field, use 0 as default
  hourThreshold: 0, // Required field, use 0 as default
  dayThreshold: 0, // Required field, use 0 as default
  enableDetectMinute: false,
  enableDetectHour: false,
  enableDetectDay: false,
  enableNotification: true,
  emailRecipients: [],
  status: true,
  updatedOn: new Date().toISOString(),
  createdBy: 'test@accesstrade.com',
  ...overrides,
});


export const createMockAuthResponse = (overrides: Partial<AuthResponse> = {}): AuthResponse => ({
  ...mockAuthResponse,
  ...overrides,
});

/**
 * Convert internal CFDRule to API response format for testing
 * Transforms field names to match API contract
 */
export const toApiResponseFormat = (rule: CFDConfiguration): ClickFloodDetectionConfigApiResponse => ({
  id: rule.id,
  configLevel: rule.configLevel,
  campaignId: rule.campaignId,
  siteIds: rule.siteIds,
  minuteThreshold: rule.minuteThreshold ?? 0,
  enableDetectMinute: rule.enableDetectMinute,
  hourThreshold: rule.hourThreshold ?? 0,
  enableDetectHour: rule.enableDetectHour,
  dayThreshold: rule.dayThreshold ?? 0,
  enableDetectDay: rule.enableDetectDay,
  enableNotification: rule.enableNotification,
  emailRecipients: rule.emailRecipients.join(','),
  status: rule.status ?? true, 
  createdOn: rule.createdOn || rule.updatedOn,
  createdBy: rule.createdBy || 'test@accesstrade.com',
  updatedOn: rule.updatedOn,
  updatedBy: 'test@accesstrade.com',
});

/**
 * Create mock API response for testing CFDService
 */
export const createMockApiCFDRule = (overrides: Partial<CFDConfiguration> = {}): ClickFloodDetectionConfigApiResponse => {
  const internalRule = createMockCFDRule(overrides);
  return toApiResponseFormat(internalRule);
};
