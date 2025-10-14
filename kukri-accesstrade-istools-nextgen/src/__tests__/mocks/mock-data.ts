import {AuthResponse} from '@/types/auth';
import {CFDRule} from '@/types/cfd';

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


export const mockGlobalCFDRule: CFDRule = {
  id: 1,
  config_level: 'GLOBAL',
  campaign_id: null,
  site_id: [],
  threshold_minute: 100,
  threshold_hour: 500,
  threshold_day: 2000,
  enable_detect_minute: true,
  enable_detect_hour: true,
  enable_detect_day: true,
  email_recipients: ['admin@accesstrade.com'],
  status: true,
  created_at: '2024-01-01T00:00:00Z',
  created_by: 'admin@accesstrade.com',
};

export const mockCampaignCFDRule: CFDRule = {
  id: 2,
  config_level: 'CAMPAIGN',
  campaign_id: 100,
  site_id: [],
  threshold_minute: 50,
  threshold_hour: null,
  threshold_day: null,
  enable_detect_minute: true,
  enable_detect_hour: false,
  enable_detect_day: false,
  email_recipients: ['campaign@accesstrade.com'],
  status: true,
  created_at: '2024-01-02T00:00:00Z',
  created_by: 'campaign@accesstrade.com',
};

export const mockSiteCFDRule: CFDRule = {
  id: 3,
  config_level: 'CAMPAIGN_SITE',
  campaign_id: 100,
  site_id: [200],
  threshold_minute: null,
  threshold_hour: 300,
  threshold_day: null,
  enable_detect_minute: false,
  enable_detect_hour: true,
  enable_detect_day: false,
  email_recipients: ['site@accesstrade.com'],
  status: false,
  created_at: '2024-01-03T00:00:00Z',
  created_by: 'site@accesstrade.com',
};

export const mockCFDRules: CFDRule[] = [
  mockGlobalCFDRule,
  mockCampaignCFDRule,
  mockSiteCFDRule,
];


export const mockCampaigns = [
  { id: 100, name: 'Test Campaign', status: 'active' },
  { id: 101, name: 'Another Campaign', status: 'active' },
  { id: 102, name: 'Inactive Campaign', status: 'inactive' },
];


export const createMockCFDRule = (overrides: Partial<CFDRule> = {}): CFDRule => ({
  id: Date.now(),
  config_level: 'GLOBAL',
  campaign_id: null,
  site_id: [],
  threshold_minute: null,
  threshold_hour: null,
  threshold_day: null,
  enable_detect_minute: false,
  enable_detect_hour: false,
  enable_detect_day: false,
  email_recipients: [],
  status: true,
  created_at: new Date().toISOString(),
  created_by: 'test@accesstrade.com',
  ...overrides,
});


export const createMockAuthResponse = (overrides: Partial<AuthResponse> = {}): AuthResponse => ({
  ...mockAuthResponse,
  ...overrides,
});
