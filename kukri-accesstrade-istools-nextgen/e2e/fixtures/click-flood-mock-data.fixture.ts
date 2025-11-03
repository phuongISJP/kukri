import {CFDConfiguration, ClickFloodDetectionConfigApiResponse} from '@/types/cfd';

/**
 * Mock data for click flood detection scenarios
 * Simulates various click patterns for testing flood detection logic
 */

export interface ClickEvent {
  id: string;
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  campaignId: number;
  siteId: number;
  publisherId: number;
  clickUrl: string;
  referrer?: string;
  sessionId?: string;
}

export interface FloodDetectionResult {
  isFlood: boolean;
  reason: string;
  threshold: number;
  actualCount: number;
  timeWindow: 'minute' | 'hour' | 'day';
  blockedClicks: ClickEvent[];
  allowedClicks: ClickEvent[];
}

/**
 * Generate mock click events for same IP, different user agents scenario
 */
export function generateSameIpDifferentUserAgentsClicks(
  baseTimestamp: Date = new Date(),
  ipAddress: string = '192.168.1.100',
  campaignId: number = 12345,
  siteId: number = 101,
  count: number = 10
): ClickEvent[] {
  const userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:89.0) Gecko/20100101 Firefox/89.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edge/91.0.864.59',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 14_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (iPad; CPU OS 14_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (Android 11; Mobile; rv:89.0) Gecko/89.0 Firefox/89.0',
    'Mozilla/5.0 (Linux; Android 11; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36'
  ];

  return Array.from({ length: count }, (_, index) => {
    const timestamp = new Date(baseTimestamp.getTime() + (index * 1000)); // 1 second apart
    const userAgent = userAgents[index % userAgents.length];

    return {
      id: `click_${timestamp.getTime()}_${index}`,
      timestamp: timestamp.toISOString(),
      ipAddress,
      userAgent,
      campaignId,
      siteId,
      publisherId: 1001 + (index % 3), // Vary publisher IDs slightly
      clickUrl: `https://example.com/click?campaign=${campaignId}&site=${siteId}&t=${timestamp.getTime()}`,
      referrer: `https://referrer${index % 5}.com`,
      sessionId: `session_${ipAddress}_${index % 3}` // Some shared sessions
    };
  });
}


/**
 * Generate mock click events for same IP with different user agents within a time window
 */
export function generateClicksWithinWindowSameIpDifferentUserAgents(
  baseTimestamp: Date = new Date(),
  ipAddress: string = '192.168.1.100',
  campaignId: number = 12345,
  siteId: number = 101,
  count: number = 10,
  windowMs: number = 5000
): ClickEvent[] {
  const base = baseTimestamp.getTime();
  const interval = Math.max(1, Math.floor(windowMs / Math.max(1, count - 1))); // spread clicks within window
  const uaPool = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 13_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:118.0) Gecko/20100101 Firefox/118.0',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Edg/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (iPad; CPU OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:118.0) Gecko/20100101 Firefox/118.0',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36 OPR/105.0.0.0',
    'Mozilla/5.0 (Android 13; Mobile; rv:118.0) Gecko/118.0 Firefox/118.0',
  ];

  return Array.from({ length: count }, (_, index) => {
    const ts = new Date(base + index * interval);
    const userAgent = uaPool[index % uaPool.length];
    return {
      id: `click_window_${ts.getTime()}_${index}`,
      timestamp: ts.toISOString(),
      ipAddress,
      userAgent,
      campaignId,
      siteId,
      publisherId: 1000 + (index % 5),
      clickUrl: `https://example.com/click?campaign=${campaignId}&site=${siteId}&t=${ts.getTime()}`,
      referrer: `https://ref${index % 3}.example.com`,
      sessionId: `sess_${ipAddress}_${index % 2}`,
    };
  });
}

/**
 * Generate normal distributed clicks (not flood)
 */
export function generateNormalClickPattern(
  baseTimestamp: Date = new Date(),
  count: number = 5
): ClickEvent[] {
  const ipAddresses = ['192.168.1.1', '10.0.0.1', '172.16.0.1', '203.0.113.1', '198.51.100.1'];
  const userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0'
  ];

  return Array.from({ length: count }, (_, index) => {
    const timestamp = new Date(baseTimestamp.getTime() + (index * 60000)); // 1 minute apart
    const ipAddress = ipAddresses[index % ipAddresses.length];
    const userAgent = userAgents[index % userAgents.length];

    return {
      id: `normal_click_${timestamp.getTime()}_${index}`,
      timestamp: timestamp.toISOString(),
      ipAddress,
      userAgent,
      campaignId: 12345,
      siteId: 101,
      publisherId: 1001,
      clickUrl: `https://example.com/click?campaign=12345&site=101&t=${timestamp.getTime()}`,
      referrer: 'https://legitimate-referrer.com',
      sessionId: `session_${ipAddress}_${Math.floor(timestamp.getTime() / 1000000)}`
    };
  });
}

/**
 * Mock flood detection function that simulates the backend logic
 */
export function mockFloodDetection(
  clicks: ClickEvent[],
  thresholds: { minute: number; hour: number; day: number }
): FloodDetectionResult {
  // Group clicks by IP address
  const clicksByIp = clicks.reduce((acc, click) => {
    if (!acc[click.ipAddress]) {
      acc[click.ipAddress] = [];
    }
    acc[click.ipAddress].push(click);
    return acc;
  }, {} as Record<string, ClickEvent[]>);

  // Check for flood patterns
  for (const [ipAddress, ipClicks] of Object.entries(clicksByIp)) {
    // Sort clicks by timestamp
    const sortedClicks = ipClicks.sort((a, b) =>
      new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );

    // Check minute threshold
    const minuteGroups = groupClicksByTimeWindow(sortedClicks, 60 * 1000); // 1 minute
    for (const group of minuteGroups) {
      if (group.length > thresholds.minute) {
        return {
          isFlood: true,
          reason: `IP ${ipAddress} exceeded minute threshold: ${group.length} clicks in 1 minute (threshold: ${thresholds.minute})`,
          threshold: thresholds.minute,
          actualCount: group.length,
          timeWindow: 'minute',
          blockedClicks: group.slice(thresholds.minute),
          allowedClicks: group.slice(0, thresholds.minute)
        };
      }
    }

    // Check hour threshold
    const hourGroups = groupClicksByTimeWindow(sortedClicks, 60 * 60 * 1000); // 1 hour
    for (const group of hourGroups) {
      if (group.length > thresholds.hour) {
        return {
          isFlood: true,
          reason: `IP ${ipAddress} exceeded hour threshold: ${group.length} clicks in 1 hour (threshold: ${thresholds.hour})`,
          threshold: thresholds.hour,
          actualCount: group.length,
          timeWindow: 'hour',
          blockedClicks: group.slice(thresholds.hour),
          allowedClicks: group.slice(0, thresholds.hour)
        };
      }
    }
  }

  return {
    isFlood: false,
    reason: 'No flood pattern detected',
    threshold: 0,
    actualCount: clicks.length,
    timeWindow: 'minute',
    blockedClicks: [],
    allowedClicks: clicks
  };
}

/**
 * Group clicks by time windows
 */
function groupClicksByTimeWindow(clicks: ClickEvent[], windowMs: number): ClickEvent[][] {
  if (clicks.length === 0) return [];

  const groups: ClickEvent[][] = [];
  let currentGroup: ClickEvent[] = [clicks[0]];
  let windowStart = new Date(clicks[0].timestamp).getTime();

  for (let i = 1; i < clicks.length; i++) {
    const clickTime = new Date(clicks[i].timestamp).getTime();

    if (clickTime - windowStart <= windowMs) {
      currentGroup.push(clicks[i]);
    } else {
      groups.push(currentGroup);
      currentGroup = [clicks[i]];
      windowStart = clickTime;
    }
  }

  groups.push(currentGroup);
  return groups;
}

/**
 * Mock API response for flood detection
 */
export function mockFloodDetectionApiResponse(result: FloodDetectionResult) {
  return {
    success: true,
    data: {
      floodDetected: result.isFlood,
      reason: result.reason,
      threshold: result.threshold,
      actualCount: result.actualCount,
      timeWindow: result.timeWindow,
      blockedClicks: result.blockedClicks.length,
      allowedClicks: result.allowedClicks.length,
      timestamp: new Date().toISOString()
    },
    message: result.isFlood ? 'Click flood detected and blocked' : 'No flood detected'
  };
}

// ==================== CFD Configuration Mock Data ====================
// Merged from cfd-data.fixture.ts

/**
 * Mock CFD data for E2E tests
 */

export const mockGlobalConfiguration: CFDConfiguration = {
  id: 1,
  configLevel: 'GLOBAL',
  campaignId: null,
  siteIds: null,
  minuteThreshold: 100,
  enableDetectMinute: true,
  hourThreshold: 1000,
  enableDetectHour: true,
  dayThreshold: 10000,
  enableDetectDay: true,
  enableNotification: true,
  status: true,
  emailRecipients: ['global-admin@accesstrade.vn', 'fraud-team@accesstrade.vn'],
  updatedOn: '2025-01-01T00:00:00Z',
  createdBy: 'system',
};

export const mockCampaignConfiguration: CFDConfiguration = {
  id: 2,
  configLevel: 'CAMPAIGN',
  campaignId: 12345,
  siteIds: null,
  minuteThreshold: 150,
  enableDetectMinute: true,
  hourThreshold: 1500,
  enableDetectHour: true,
  dayThreshold: 15000,
  enableDetectDay: true,
  enableNotification: true,
  status: true,
  emailRecipients: ['campaign-admin@accesstrade.vn'],
  updatedOn: '2025-01-15T10:30:00Z',
  createdBy: 'admin@accesstrade.vn',
};

export const mockCampaignSiteConfiguration: CFDConfiguration = {
  id: 3,
  configLevel: 'CAMPAIGN_SITE',
  campaignId: 12345,
  siteIds: [101, 102, 103],
  minuteThreshold: 200,
  enableDetectMinute: true,
  hourThreshold: 2000,
  enableDetectHour: true,
  dayThreshold: 20000,
  enableDetectDay: true,
  enableNotification: true,
  status: false,
  emailRecipients: ['site-manager@accesstrade.vn'],
  updatedOn: '2025-02-01T14:45:00Z',
  createdBy: 'manager@accesstrade.vn',
};

export const mockCampaignSiteConfigurationMultiple: CFDConfiguration = {
  id: 4,
  configLevel: 'CAMPAIGN_SITE',
  campaignId: 67890,
  siteIds: [201, 202, 203, 204, 205],
  minuteThreshold: 120,
  enableDetectMinute: true,
  hourThreshold: 0,
  enableDetectHour: false,
  dayThreshold: 18000,
  enableDetectDay: true,
  enableNotification: true,
  status: true,
  emailRecipients: ['test1@accesstrade.vn', 'test2@accesstrade.vn', 'test3@accesstrade.vn'],
  updatedOn: '2025-02-10T09:00:00Z',
  createdBy: 'test@accesstrade.vn',
};

export const mockDisabledConfiguration: CFDConfiguration = {
  id: 5,
  configLevel: 'CAMPAIGN',
  campaignId: 54321,
  siteIds: null,
  minuteThreshold: 80,
  enableDetectMinute: true,
  hourThreshold: 800,
  enableDetectHour: true,
  dayThreshold: 8000,
  enableDetectDay: true,
  enableNotification: true,
  status: false,
  emailRecipients: ['disabled-test@accesstrade.vn'],
  updatedOn: '2025-01-20T16:20:00Z',
  createdBy: 'test@accesstrade.vn',
};

export const mockAllConfigurations: CFDConfiguration[] = [
  mockGlobalConfiguration,
  mockCampaignConfiguration,
  mockCampaignSiteConfiguration,
  mockCampaignSiteConfigurationMultiple,
  mockDisabledConfiguration,
];

// Legacy aliases for backward compatibility with existing tests
export const mockGlobalRule = mockGlobalConfiguration;
export const mockCampaignRule = mockCampaignConfiguration;
export const mockCampaignSiteRule = mockCampaignSiteConfiguration;
export const mockCampaignSiteRuleMultiple = mockCampaignSiteConfigurationMultiple;
export const mockDisabledRule = mockDisabledConfiguration;
export const mockAllRules = mockAllConfigurations;

/**
 * Generate a mock CFD configuration with custom properties
 */
export function generateMockConfiguration(overrides: Partial<CFDConfiguration> = {}): CFDConfiguration {
  const baseConfiguration: CFDConfiguration = {
    id: Math.floor(Math.random() * 10000) + 100,
    configLevel: 'CAMPAIGN',
    campaignId: Math.floor(Math.random() * 90000) + 10000,
    siteIds: null,
    minuteThreshold: 100,
    enableDetectMinute: true,
    hourThreshold: 1000,
    enableDetectHour: true,
    dayThreshold: 10000,
    enableDetectDay: true,
    enableNotification: true,
    status: true,
    emailRecipients: ['test@accesstrade.vn'],
    updatedOn: new Date().toISOString(),
    createdBy: 'test@accesstrade.vn',
  };

  return { ...baseConfiguration, ...overrides };
}

// Legacy alias for backward compatibility
export const generateMockRule = generateMockConfiguration;

/**
 * Generate multiple mock configurations
 */
export function generateMockConfigurations(count: number, configLevel?: CFDConfiguration['configLevel']): CFDConfiguration[] {
  return Array.from({ length: count }, (_, index) => {
    const level = configLevel || (['GLOBAL', 'CAMPAIGN', 'CAMPAIGN_SITE'][index % 3] as CFDConfiguration['configLevel']);
    return generateMockConfiguration({
      id: index + 1,
      configLevel: level,
      campaignId: level !== 'GLOBAL' ? 10000 + index : null,
      siteIds: level === 'CAMPAIGN_SITE' ? [100 + index, 200 + index] : null,
    });
  });
}

// Legacy alias for backward compatibility
export const generateMockRules = generateMockConfigurations;

/**
 * Mock API response for fetching configurations
 */
export const mockConfigurationsApiResponse = {
  data: mockAllConfigurations,
};

// Legacy alias for backward compatibility
export const mockRulesApiResponse = mockConfigurationsApiResponse;

/**
 * Convert internal CFDConfiguration format to API response format
 */
export function toMockApiResponseFormat(config: CFDConfiguration): any {
  return {
    id: config.id,
    configLevel: config.configLevel,
    campaignId: config.campaignId,
    siteIds: config.siteIds,
    minuteThreshold: config.minuteThreshold,
    enableDetectMinute: config.enableDetectMinute,
    hourThreshold: config.hourThreshold,
    enableDetectHour: config.enableDetectHour,
    dayThreshold: config.dayThreshold,
    enableDetectDay: config.enableDetectDay,
    enableNotification: config.enableNotification,
    emailRecipients: config.emailRecipients,
    status: config.status,
    updatedOn: config.updatedOn,
    createdOn: config.createdOn,
    createdBy: config.createdBy,
    updatedBy: config.updatedBy,
  };
}

/**
 * Mock API response for creating a configuration
 * Returns both internal format and API format
 */
export function mockCreateConfigurationResponse(configuration: Partial<CFDConfiguration>): { data: CFDConfiguration; message: string } {
  const newConfiguration = generateMockConfiguration(configuration);
  return {
    data: newConfiguration,
    message: 'Configuration created successfully',
  };
}

// Legacy alias for backward compatibility
export const mockCreateRuleResponse = mockCreateConfigurationResponse;

/**
 * Mock API response for updating a configuration
 */
export function mockUpdateConfigurationResponse(id: number, updates: Partial<CFDConfiguration>): { data: CFDConfiguration; message: string } {
  const existingConfiguration = mockAllConfigurations.find(c => c.id === id) || generateMockConfiguration({ id });
  const updatedConfiguration = {
    ...existingConfiguration,
    ...updates,
    updatedOn: new Date().toISOString(),
  };
  return {
    data: updatedConfiguration,
    message: 'Configuration updated successfully',
  };
}

// Legacy alias for backward compatibility
export const mockUpdateRuleResponse = mockUpdateConfigurationResponse;

/**
 * Mock API response for toggling configuration status
 */
export function mockToggleStatusResponse(id: number, status: boolean): { data: { id: number; status: boolean }; message: string } {
  return {
    data: { id, status },
    message: `Configuration ${status ? 'enabled' : 'disabled'} successfully`,
  };
}

/**
 * Mock API response for bulk toggle
 */
export function mockBulkToggleResponse(count: number): { data: { updated: number }; message: string } {
  return {
    data: { updated: count },
    message: `${count} configurations updated successfully`,
  };
}
