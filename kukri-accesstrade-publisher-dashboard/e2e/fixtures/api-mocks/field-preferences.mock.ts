import { Page, Route } from '@playwright/test';

/**
 * API Mock responses for Field Preferences
 * Used in E2E tests to simulate various backend scenarios
 */

export interface FieldPreferencesResponse {
  selectedFields: string[] | null;
}

export const VALID_FIELD_NAMES = [
  'browser',
  'city',
  'clickUserAgent',
  'clickedAffiliationLink',
  'confirmationTime',
  'country',
  'customSubId',
  'deviceBrand',
  'deviceType',
  'ipAddress',
  'otpSubId',
  'referralDomain',
  'referralUrl',
  'targetSubId',
  'userAgent',
  'utmSubId',
];

export const API_ENDPOINT = '/v1/publishers/me/field-preferences';

/**
 * Mock successful API response with specified fields
 */
export function mockFieldPreferencesSuccess(
  page: Page,
  selectedFields: string[]
): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ selectedFields }),
    });
  });
}

/**
 * Mock API response with empty array
 */
export function mockFieldPreferencesEmpty(page: Page): Promise<void> {
  return mockFieldPreferencesSuccess(page, []);
}

/**
 * Mock API response with all available fields
 */
export function mockFieldPreferencesAll(page: Page): Promise<void> {
  return mockFieldPreferencesSuccess(page, VALID_FIELD_NAMES);
}

/**
 * Mock API response with null selectedFields
 */
export function mockFieldPreferencesNull(page: Page): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ selectedFields: null }),
    });
  });
}

/**
 * Mock API response with empty object (missing selectedFields)
 */
export function mockFieldPreferencesEmptyObject(page: Page): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({}),
    });
  });
}

/**
 * Mock API response with invalid field names mixed with valid ones
 */
export function mockFieldPreferencesWithInvalidFields(page: Page): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        selectedFields: ['browser', 'invalid_field_123', 'city', 'nonexistent'],
      }),
    });
  });
}

/**
 * Mock 401 Unauthorized error
 */
export function mockFieldPreferences401(page: Page): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Unauthorized', message: 'Token expired' }),
    });
  });
}

/**
 * Mock 500 Server Error
 */
export function mockFieldPreferences500(page: Page): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Internal Server Error' }),
    });
  });
}

/**
 * Mock network timeout (abort the request)
 */
export function mockFieldPreferencesTimeout(page: Page): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    // Abort the request to simulate timeout
    await route.abort('timedout');
  });
}

/**
 * Mock network offline (failed connection)
 */
export function mockFieldPreferencesOffline(page: Page): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await route.abort('failed');
  });
}

/**
 * Mock API with delay to simulate slow network
 */
export function mockFieldPreferencesWithDelay(
  page: Page,
  selectedFields: string[],
  delayMs: number = 3000
): Promise<void> {
  return page.route(`**${API_ENDPOINT}*`, async (route: Route) => {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ selectedFields }),
    });
  });
}

/**
 * Remove all field preferences mocks
 */
export function unmockFieldPreferences(page: Page): Promise<void> {
  return page.unroute(`**${API_ENDPOINT}*`);
}

/**
 * Wait for field preferences API call to complete
 */
export async function waitForFieldPreferencesAPI(
  page: Page,
  reportType: string = 'CONVERSION_REPORT'
): Promise<void> {
  await page.waitForResponse(
    (response) =>
      response.url().includes(API_ENDPOINT) &&
      response.url().includes(`reportType=${reportType}`) &&
      (response.status() === 200 || response.status() >= 400),
    { timeout: 10000 }
  );
}

/**
 * Verify API was called with correct reportType
 */
export async function verifyAPICalledWithReportType(
  page: Page,
  expectedReportType: string
): Promise<boolean> {
  return new Promise((resolve) => {
    const handler = (request: any) => {
      if (request.url().includes(API_ENDPOINT)) {
        const url = new URL(request.url());
        const reportType = url.searchParams.get('reportType');
        page.off('request', handler);
        resolve(reportType === expectedReportType);
      }
    };
    page.on('request', handler);
  });
}

/**
 * Count how many times API was called
 */
export async function countAPICalls(page: Page): Promise<number> {
  let callCount = 0;
  page.on('request', (request) => {
    if (request.url().includes(API_ENDPOINT)) {
      callCount++;
    }
  });
  return callCount;
}
