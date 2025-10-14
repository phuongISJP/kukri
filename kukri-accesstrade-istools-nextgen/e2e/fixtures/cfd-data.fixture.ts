import {CFDRule} from '@/types/cfd';

/**
 * Mock CFD data for E2E tests
 */

export const mockGlobalRule: CFDRule = {
  id: 1,
  config_level: 'GLOBAL',
  campaign_id: null,
  site_id: null,
  threshold_minute: 100,
  enable_detect_minute: true,
  threshold_hour: 1000,
  enable_detect_hour: true,
  threshold_day: 10000,
  enable_detect_day: true,
  status: true,
  email_recipients: ['global-admin@accesstrade.vn', 'fraud-team@accesstrade.vn'],
  created_at: '2025-01-01T00:00:00Z',
  created_by: 'system',
};

export const mockCampaignRule: CFDRule = {
  id: 2,
  config_level: 'CAMPAIGN',
  campaign_id: 12345,
  site_id: null,
  threshold_minute: 150,
  enable_detect_minute: true,
  threshold_hour: 1500,
  enable_detect_hour: true,
  threshold_day: 15000,
  enable_detect_day: true,
  status: true,
  email_recipients: ['campaign-admin@accesstrade.vn'],
  created_at: '2025-01-15T10:30:00Z',
  created_by: 'admin@accesstrade.vn',
};

export const mockCampaignSiteRule: CFDRule = {
  id: 3,
  config_level: 'CAMPAIGN_SITE',
  campaign_id: 12345,
  site_id: [101, 102, 103],
  threshold_minute: 200,
  enable_detect_minute: true,
  threshold_hour: 2000,
  enable_detect_hour: true,
  threshold_day: 20000,
  enable_detect_day: true,
  status: false,
  email_recipients: ['site-manager@accesstrade.vn'],
  created_at: '2025-02-01T14:45:00Z',
  created_by: 'manager@accesstrade.vn',
};

export const mockCampaignSiteRuleMultiple: CFDRule = {
  id: 4,
  config_level: 'CAMPAIGN_SITE',
  campaign_id: 67890,
  site_id: [201, 202, 203, 204, 205],
  threshold_minute: 120,
  enable_detect_minute: true,
  threshold_hour: null,
  enable_detect_hour: false,
  threshold_day: 18000,
  enable_detect_day: true,
  status: true,
  email_recipients: ['test1@accesstrade.vn', 'test2@accesstrade.vn', 'test3@accesstrade.vn'],
  created_at: '2025-02-10T09:00:00Z',
  created_by: 'test@accesstrade.vn',
};

export const mockDisabledRule: CFDRule = {
  id: 5,
  config_level: 'CAMPAIGN',
  campaign_id: 54321,
  site_id: null,
  threshold_minute: 80,
  enable_detect_minute: true,
  threshold_hour: 800,
  enable_detect_hour: true,
  threshold_day: 8000,
  enable_detect_day: true,
  status: false,
  email_recipients: ['disabled-test@accesstrade.vn'],
  created_at: '2025-01-20T16:20:00Z',
  created_by: 'test@accesstrade.vn',
};

export const mockAllRules: CFDRule[] = [
  mockGlobalRule,
  mockCampaignRule,
  mockCampaignSiteRule,
  mockCampaignSiteRuleMultiple,
  mockDisabledRule,
];

/**
 * Generate a mock CFD rule with custom properties
 */
export function generateMockRule(overrides: Partial<CFDRule> = {}): CFDRule {
  const baseRule: CFDRule = {
    id: Math.floor(Math.random() * 10000) + 100,
    config_level: 'CAMPAIGN',
    campaign_id: Math.floor(Math.random() * 90000) + 10000,
    site_id: null,
    threshold_minute: 100,
    enable_detect_minute: true,
    threshold_hour: 1000,
    enable_detect_hour: true,
    threshold_day: 10000,
    enable_detect_day: true,
    status: true,
    email_recipients: ['test@accesstrade.vn'],
    created_at: new Date().toISOString(),
    created_by: 'test@accesstrade.vn',
  };

  return { ...baseRule, ...overrides };
}

/**
 * Generate multiple mock rules
 */
export function generateMockRules(count: number, configLevel?: CFDRule['config_level']): CFDRule[] {
  return Array.from({ length: count }, (_, index) => {
    const level = configLevel || (['GLOBAL', 'CAMPAIGN', 'CAMPAIGN_SITE'][index % 3] as CFDRule['config_level']);
    return generateMockRule({
      id: index + 1,
      config_level: level,
      campaign_id: level !== 'GLOBAL' ? 10000 + index : null,
      site_id: level === 'CAMPAIGN_SITE' ? [100 + index, 200 + index] : null,
    });
  });
}

/**
 * Mock API response for fetching rules
 */
export const mockRulesApiResponse = {
  data: mockAllRules,
};

/**
 * Mock API response for creating a rule
 */
export function mockCreateRuleResponse(rule: Partial<CFDRule>): { data: CFDRule; message: string } {
  const newRule = generateMockRule(rule);
  return {
    data: newRule,
    message: 'Rule created successfully',
  };
}

/**
 * Mock API response for updating a rule
 */
export function mockUpdateRuleResponse(id: number, updates: Partial<CFDRule>): { data: CFDRule; message: string } {
  const existingRule = mockAllRules.find(r => r.id === id) || generateMockRule({ id });
  const updatedRule = { ...existingRule, ...updates };
  return {
    data: updatedRule,
    message: 'Rule updated successfully',
  };
}

/**
 * Mock API response for toggling rule status
 */
export function mockToggleStatusResponse(id: number, status: boolean): { data: { id: number; status: boolean }; message: string } {
  return {
    data: { id, status },
    message: `Rule ${status ? 'enabled' : 'disabled'} successfully`,
  };
}

/**
 * Mock API response for bulk toggle
 */
export function mockBulkToggleResponse(count: number): { data: { updated: number }; message: string } {
  return {
    data: { updated: count },
    message: `${count} rules updated successfully`,
  };
}
