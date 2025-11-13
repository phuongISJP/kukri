import { Page, Route } from '@playwright/test';

/**
 * API Mock for Conversion Report Campaign Summary
 * Used in E2E tests to simulate conversion report data
 */

export interface CampaignSummary {
  campaignId: number;
  campaignName: string;
  customerType: string;
  conversionCount: number;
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
    conversionCount: 25,
    totalReward: 1500.00,
    completed: false
  },
  {
    campaignId: 102,
    campaignName: 'Test Campaign 2',
    customerType: 'CPA',
    conversionCount: 15,
    totalReward: 800.00,
    completed: false
  },
  {
    campaignId: 103,
    campaignName: 'Test Campaign 3',
    customerType: 'CPL',
    conversionCount: 10,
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
  page.unroute('**/v1/publishers/me/reports/conversion/campaign-summary*');
  
  return page.route(
    '**/v1/publishers/me/reports/conversion/campaign-summary*',
    async (route: Route) => {
      const response: ConversionReportDetails = {
        campaignSummaries,
        conversionCount: campaignSummaries.reduce((sum, c) => sum + c.conversionCount, 0),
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
    },
    { times: Infinity }
  );
}

/**
 * Mock conversion report details (when clicking on a campaign)
 */
export function mockConversionReportDetails(
  page: Page,
  details: ConversionReportDetail[] = SAMPLE_CONVERSION_DETAILS
): Promise<void> {
  page.unroute('**/v1/publishers/me/reports/conversion/detail?*');
  
  return page.route(
    '**/v1/publishers/me/reports/conversion/detail?*',
    async (route: Route) => {
      const response: ConversionReportDetailsResponse = {
        content: details,
        totalItems: details.length
      };

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      });
    },
    { times: Infinity }
  );
}

/**
 * Mock empty campaign summary (no data)
 */
export function mockConversionReportEmpty(page: Page): Promise<void> {
  page.unroute('**/v1/publishers/me/reports/conversion/campaign-summary*');
  
  return page.route(
    '**/v1/publishers/me/reports/conversion/campaign-summary*',
    async (route: Route) => {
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
    },
    { times: Infinity }
  );
}

/**
 * Mock conversion products API (for conversion details modal)
 */
export function mockConversionProducts(page: Page): Promise<void> {
  page.unroute('**/v1/publishers/me/conversion-products*');
  
  return page.route(
    '**/v1/publishers/me/conversion-products*',
    async (route: Route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    },
    { times: Infinity }
  );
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
 * Mock conversion report API error
 */
export function mockConversionReportError(page: Page, statusCode: number = 500): Promise<void> {
  page.unroute('**/v1/publishers/me/reports/conversion/campaign-summary*');
  
  return page.route(
    '**/v1/publishers/me/reports/conversion/campaign-summary*',
    async (route: Route) => {
      await route.fulfill({
        status: statusCode,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    },
    { times: Infinity }
  );
}

/**
 * Mock conversion report with large dataset for pagination testing
 */
export function mockConversionReportPaginated(
  page: Page,
  totalCampaigns: number = 50,
  pageSize: number = 10
): Promise<void> {
  // Unroute any existing handlers for this endpoint to prevent conflicts
  page.unroute('**/v1/publishers/me/reports/conversion/campaign-summary*');
  
  return page.route(
    '**/v1/publishers/me/reports/conversion/campaign-summary*',
    async (route: Route) => {
      const url = new URL(route.request().url());
      const page_param = parseInt(url.searchParams.get('page') || '1');
      const limit = parseInt(url.searchParams.get('limit') || String(pageSize));
      
      const startIndex = (page_param - 1) * limit;
      const endIndex = Math.min(startIndex + limit, totalCampaigns);
      
      const campaignSummaries: CampaignSummary[] = [];
      for (let i = startIndex; i < endIndex; i++) {
        campaignSummaries.push({
          campaignId: 1000 + i,
          campaignName: `Test Campaign ${i + 1}`,
          customerType: ['CPS', 'CPA', 'CPL'][i % 3],
          conversionCount: Math.floor(Math.random() * 50) + 1,
          totalReward: parseFloat((Math.random() * 2000).toFixed(2)),
          completed: false
        });
      }

      const response: ConversionReportDetails = {
        campaignSummaries,
        conversionCount: totalCampaigns * 10,
        totalReward: totalCampaigns * 100,
        campaignCount: totalCampaigns,
        currencyCode: 'IDR',
        isPostbackEnabled: true
      };

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      });
    },
    { times: Infinity } // Allow unlimited route invocations
  );
}

/**
 * Mock conversion report with specific status filters
 */
export function mockConversionReportByStatus(
  page: Page,
  status: 'APPROVED' | 'PENDING' | 'REJECTED'
): Promise<void> {
  page.unroute('**/v1/publishers/me/reports/conversion?*');
  
  return page.route('**/v1/publishers/me/reports/conversion?*', async (route: Route) => {
    const details: ConversionReportDetail[] = SAMPLE_CONVERSION_DETAILS.filter(
      detail => detail.status === status
    );

    const response: ConversionReportDetailsResponse = {
      content: details,
      totalItems: details.length
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  }, { times: Infinity });
}

/**
 * Mock date periods API for invoice lookup
 */
export function mockDatePeriods(page: Page): Promise<void> {
  page.unroute('**/v1/publishers/me/reports/conversion/date-periods*');
  
  return page.route(
    '**/v1/publishers/me/reports/conversion/date-periods*',
    async (route: Route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          fromDate: '2024-10-01',
          toDate: '2024-10-31'
        }),
      });
    },
    { times: Infinity }
  );
}

/**
 * Mock async export request
 */
export function mockAsyncExportRequest(page: Page, shouldSucceed: boolean = true): Promise<void> {
  page.unroute('**/v1/publishers/me/reports/conversion/async-export*');
  
  return page.route('**/v1/publishers/me/reports/conversion/async-export*', async (route: Route) => {
    if (shouldSucceed) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, message: 'Export request submitted' }),
      });
    } else {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Export failed' }),
      });
    }
  }, { times: Infinity });
}

/**
 * Mock field preferences API
 */
export function mockFieldPreferences(page: Page, fieldNames: string[] = []): Promise<void> {
  page.unroute('**/v1/publishers/me/field-preferences*');
  
  return page.route(
    '**/v1/publishers/me/field-preferences*',
    async (route: Route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          reportType: 'CONVERSION_REPORT',
          fieldNames
        }),
      });
    },
    { times: Infinity }
  );
}

/**
 * Mock campaigns list API
 */
export function mockCampaignsList(page: Page): Promise<void> {
  page.unroute('**/v1/publishers/me/sites/*/campaigns/list*');
  
  return page.route('**/v1/publishers/me/sites/*/campaigns/list*', async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { name: 'Test Campaign 1', value: 101 },
        { name: 'Test Campaign 2', value: 102 },
        { name: 'Test Campaign 3', value: 103 }
      ]),
    });
  }, { times: Infinity });
}

/**
 * Mock conversion summary API
 */
export function mockConversionSummary(page: Page): Promise<void> {
  page.unroute('**/v1/publishers/me/reports/conversion-summary*');
  
  return page.route('**/v1/publishers/me/reports/conversion-summary*', async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        countConversionOccurredThisMonth: 150,
        rewardApprovedLastMonth: 75000,
        currencyCode: 'IDR',
        isPostbackEnabled: true
      }),
    });
  }, { times: Infinity });
}

/**
 * Mock publisher account activation status
 */
export function mockAccountActivationStatus(page: Page, isActivated: boolean = true): Promise<void> {
  page.unroute('**/v1/publishers/me/account/is-activated*');
  
  return page.route('**/v1/publishers/me/account/is-activated*', async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'text/plain',
      body: String(isActivated),
    });
  }, { times: Infinity });
}

/**
 * Setup all required mocks for conversion report tests
 */
export async function setupConversionReportMocks(page: Page): Promise<void> {
  await ensureZoneIdInLocalStorage(page);
  await mockConversionReportSuccess(page);
  await mockConversionReportDetails(page);
  await mockConversionProducts(page);
  await mockFieldPreferences(page);
  await mockDatePeriods(page);
  await mockCampaignsList(page);
  await mockConversionSummary(page);
  await mockAccountActivationStatus(page);
}

/**
 * Setup mocks for empty state testing
 */
export async function setupConversionReportEmptyMocks(page: Page): Promise<void> {
  await ensureZoneIdInLocalStorage(page);
  await mockConversionReportEmpty(page);
  await mockConversionProducts(page);
  await mockFieldPreferences(page);
}

/**
 * Mock field preferences API with error
 */
export function mockFieldPreferencesError(page: Page, statusCode: number = 500): Promise<void> {
  page.unroute('**/v1/publishers/me/field-preferences*');

  return page.route(
    '**/v1/publishers/me/field-preferences*',
    async (route: Route) => {
      await route.fulfill({
        status: statusCode,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Field preferences API error' }),
      });
    },
    { times: Infinity }
  );
}

/**
 * Setup mocks for field preferences testing
 */
export async function setupFieldPreferencesMocks(page: Page, fieldNames: string[] = ['browser', 'city', 'deviceType']): Promise<void> {
  await mockFieldPreferences(page, fieldNames);
}

/**
 * Setup mocks for field preferences error testing
 */
export async function setupFieldPreferencesErrorMocks(page: Page, statusCode: number = 500): Promise<void> {
  await mockFieldPreferencesError(page, statusCode);
}

/**
 * Setup mocks for error state testing
 */
export async function setupConversionReportErrorMocks(page: Page, statusCode: number = 500): Promise<void> {
  await ensureZoneIdInLocalStorage(page);
  await mockConversionReportError(page, statusCode);
  await mockConversionProducts(page);
  await mockFieldPreferences(page);
}
