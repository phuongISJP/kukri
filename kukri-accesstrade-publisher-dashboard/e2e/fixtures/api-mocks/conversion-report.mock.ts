import { Page, Route } from '@playwright/test';

/**
 * API Mock for Conversion Report Campaign Summary
 * Used in E2E tests to simulate conversion report data
 */

export interface CampaignSummary {
  campaignId: number;
  campaignName: string;
  customerType: string;
  conversionsCount: number;
  totalReward: number;
  completed?: boolean;
}

export interface ConversionReportDetails {
  campaignSummaries: CampaignSummary[];
  conversionCount: number;
  totalReward: number;
  campaignCount: number;
  currencyCode: string;
  isPostbackEnabled: boolean;
}

export interface ConversionReportDetail {
  verificationId: string;
  status: string;
  confirmationTime: string;
  conversionTime: string;
  [key: string]: any;
}

export interface ConversionReportDetailsResponse {
  content: ConversionReportDetail[];
  totalItems: number;
}

/**
 * Sample campaign data for testing
 */
export const SAMPLE_CAMPAIGN_SUMMARIES: CampaignSummary[] = [
  {
    campaignId: 101,
    campaignName: 'Test Campaign 1',
    customerType: 'CPS',
    conversionsCount: 25,
    totalReward: 1500.00,
    completed: false
  },
  {
    campaignId: 102,
    campaignName: 'Test Campaign 2',
    customerType: 'CPA',
    conversionsCount: 15,
    totalReward: 800.00,
    completed: false
  },
  {
    campaignId: 103,
    campaignName: 'Test Campaign 3',
    customerType: 'CPL',
    conversionsCount: 10,
    totalReward: 500.00,
    completed: false
  }
];

/**
 * Sample conversion details for a campaign
 */
export const SAMPLE_CONVERSION_DETAILS: ConversionReportDetail[] = [
  {
    verificationId: 'VER001',
    status: 'APPROVED',
    confirmationTime: '2024-10-15T10:00:00Z',
    conversionTime: '2024-10-15T09:00:00Z',
    browser: 'Chrome',
    city: 'Jakarta',
    country: 'Indonesia',
    deviceType: 'Desktop',
    ipAddress: '192.168.1.1',
    utmSubId: [],
    targetSubId: [],
    optSubId: [],
    customSubId: []
  },
  {
    verificationId: 'VER002',
    status: 'PENDING',
    confirmationTime: '2024-10-15T11:00:00Z',
    conversionTime: '2024-10-15T10:30:00Z',
    browser: 'Firefox',
    city: 'Bandung',
    country: 'Indonesia',
    deviceType: 'Mobile',
    ipAddress: '192.168.1.2',
    utmSubId: [],
    targetSubId: [],
    optSubId: [],
    customSubId: []
  }
];

/**
 * Mock successful campaign summary API response
 */
export function mockConversionReportSuccess(
  page: Page,
  campaignSummaries: CampaignSummary[] = SAMPLE_CAMPAIGN_SUMMARIES
): Promise<void> {
  return page.route('**/v1/publishers/me/reports/conversion/campaign-summary*', async (route: Route) => {
    const response: ConversionReportDetails = {
      campaignSummaries,
      conversionCount: campaignSummaries.reduce((sum, c) => sum + c.conversionsCount, 0),
      totalReward: campaignSummaries.reduce((sum, c) => sum + c.totalReward, 0),
      campaignCount: campaignSummaries.length,
      currencyCode: 'IDR',
      isPostbackEnabled: true
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

/**
 * Mock conversion report details (when clicking on a campaign)
 */
export function mockConversionReportDetails(
  page: Page,
  details: ConversionReportDetail[] = SAMPLE_CONVERSION_DETAILS
): Promise<void> {
  return page.route('**/v1/publishers/me/reports/conversion?*', async (route: Route) => {
    const response: ConversionReportDetailsResponse = {
      content: details,
      totalItems: details.length
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

/**
 * Mock empty campaign summary (no data)
 */
export function mockConversionReportEmpty(page: Page): Promise<void> {
  return page.route('**/v1/publishers/me/reports/conversion/campaign-summary*', async (route: Route) => {
    const response: ConversionReportDetails = {
      campaignSummaries: [],
      conversionCount: 0,
      totalReward: 0,
      campaignCount: 0,
      currencyCode: 'IDR',
      isPostbackEnabled: false
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

/**
 * Mock conversion products API (for conversion details modal)
 */
export function mockConversionProducts(page: Page): Promise<void> {
  return page.route('**/v1/publishers/me/conversion-products*', async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    });
  });
}

/**
 * Mock zone ID API (from localStorage)
 */
export async function ensureZoneIdInLocalStorage(page: Page): Promise<void> {
  await page.evaluate(() => {
    if (!localStorage.getItem('zoneId')) {
      localStorage.setItem('zoneId', 'Asia/Singapore');
    }
  });
}

/**
 * Setup all required mocks for conversion report tests
 */
export async function setupConversionReportMocks(page: Page): Promise<void> {
  await ensureZoneIdInLocalStorage(page);
  await mockConversionReportSuccess(page);
  await mockConversionReportDetails(page);
  await mockConversionProducts(page);
}
