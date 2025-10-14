import {Page, Route} from '@playwright/test';
import {CFDRule} from '@/types/cfd';
import {CampaignApiResponse} from '@/types/campaign';
import {
    mockAllRules,
    mockBulkToggleResponse,
    mockCreateRuleResponse,
    mockToggleStatusResponse,
    mockUpdateRuleResponse,
} from '../fixtures/cfd-data.fixture';
import {createMockCampaignResponse} from '../fixtures/campaign-data.fixture';

/**
 * API mocking utilities for E2E tests
 */

/**
 * Mock the GET /api/click-flood-detection/rules endpoint
 */
export async function mockGetRulesApi(page: Page, rules: CFDRule[] = mockAllRules) {
  await page.route('**/api/click-flood-detection/rules**', async (route: Route) => {
    if (route.request().method() === 'GET') {
      const url = new URL(route.request().url());
      const configLevel = url.searchParams.get('configLevel');
      const status = url.searchParams.get('status');
      const campaignId = url.searchParams.get('campaignId');
      const siteIds = url.searchParams.get('siteIds');

      let filteredRules = rules;

      if (configLevel) {
        filteredRules = filteredRules.filter(rule => rule.config_level === configLevel);
      }

      if (status) {
        const isEnabled = status === 'ENABLE';
        filteredRules = filteredRules.filter(rule => rule.status === isEnabled);
      }

      if (campaignId) {
        filteredRules = filteredRules.filter(rule => rule.campaign_id === parseInt(campaignId, 10));
      }

      if (siteIds) {
        const siteIdList = siteIds.split(',').map(id => id.trim());
        filteredRules = filteredRules.filter(rule => {
          if (!rule.site_id) return false;

          // Handle both array and single value site_id
          const ruleSiteIds = Array.isArray(rule.site_id)
            ? rule.site_id.map(id => String(id))
            : [String(rule.site_id)];

          return siteIdList.some(searchId =>
            ruleSiteIds.some(ruleSiteId => ruleSiteId.includes(searchId))
          );
        });
      }

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: filteredRules }),
      });
    } else if (route.request().method() === 'POST' || route.request().method() === 'PUT') {
      // Handle POST (create) and PUT (update) requests
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Success' }),
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock the POST /api/click-flood-detection/rules endpoint (Create)
 */
export async function mockCreateRuleApi(page: Page, responseRule?: Partial<CFDRule>) {
  await page.route('**/api/click-flood-detection/rules', async (route: Route) => {
    if (route.request().method() === 'POST') {
      const requestBody = route.request().postDataJSON();
      const response = mockCreateRuleResponse({ ...requestBody, ...responseRule });

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock the PUT /api/click-flood-detection/rules/:id endpoint (Update)
 */
export async function mockUpdateRuleApi(page: Page, id: number) {
  await page.route(`**/api/click-flood-detection/rules/${id}`, async (route: Route) => {
    if (route.request().method() === 'PUT') {
      const requestBody = route.request().postDataJSON();
      const response = mockUpdateRuleResponse(id, requestBody);

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock the PATCH /api/click-flood-detection/rules/:id/status endpoint (Toggle Status)
 */
export async function mockToggleStatusApi(page: Page, id: number) {
  await page.route(`**/api/click-flood-detection/rules/${id}/status`, async (route: Route) => {
    if (route.request().method() === 'PATCH') {
      const requestBody = route.request().postDataJSON();
      const response = mockToggleStatusResponse(id, requestBody.status);

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock all status toggle endpoints with a wildcard pattern
 */
export async function mockAllStatusToggleApis(page: Page) {
  await page.route('**/api/click-flood-detection/rules/*/status', async (route: Route) => {
    if (route.request().method() === 'PATCH') {
      const url = route.request().url();
      const idMatch = url.match(/\/rules\/(\d+)\/status/);
      const id = idMatch ? parseInt(idMatch[1], 10) : 1;

      const requestBody = route.request().postDataJSON();
      const response = mockToggleStatusResponse(id, requestBody?.status ?? true);

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock the PATCH /api/click-flood-detection/rules/bulk/status endpoint (Bulk Toggle)
 */
export async function mockBulkToggleApi(page: Page) {
  await page.route('**/api/click-flood-detection/rules/bulk/status', async (route: Route) => {
    if (route.request().method() === 'PATCH') {
      const requestBody = route.request().postDataJSON();
      const response = mockBulkToggleResponse(requestBody.ruleIds.length);

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock API error responses
 */
export async function mockApiError(page: Page, urlPattern: string, status: number, message: string) {
  await page.route(urlPattern, async (route: Route) => {
    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify({
        error: message,
        status,
      }),
    });
  });
}

/**
 * Mock 404 Not Found error
 */
export async function mock404Error(page: Page, urlPattern: string) {
  await mockApiError(page, urlPattern, 404, 'Resource not found');
}

/**
 * Mock 409 Conflict error
 */
export async function mock409Error(page: Page, urlPattern: string) {
  await mockApiError(page, urlPattern, 409, 'A rule with this configuration already exists');
}

/**
 * Mock 422 Validation error
 */
export async function mock422Error(page: Page, urlPattern: string) {
  await mockApiError(page, urlPattern, 422, 'Invalid rule configuration. Please check your inputs.');
}

/**
 * Mock 500 Server error
 */
export async function mock500Error(page: Page, urlPattern: string) {
  await mockApiError(page, urlPattern, 500, 'Internal server error');
}

/**
 * Mock network timeout
 */
export async function mockNetworkTimeout(page: Page, urlPattern: string, delay: number = 30000) {
  await page.route(urlPattern, async (route: Route) => {
    await new Promise(resolve => setTimeout(resolve, delay));
    await route.abort('timedout');
  });
}

/**
 * Mock all CFD API endpoints with default responses
 */
export async function mockAllCfdApis(page: Page, rules: CFDRule[] = mockAllRules) {

  await mockGetRulesApi(page, rules);


  await mockCreateRuleApi(page);


  await mockBulkToggleApi(page);

  // Mock campaigns API for filter panel
  await mockGetCampaignsApi(page);
  await mockCampaignsApi(page);

  // Mock all status toggle endpoints with wildcard
  await mockAllStatusToggleApis(page);

  for (const rule of rules) {
    await mockUpdateRuleApi(page, rule.id);
  }
}

/**
 * Mock campaigns API for async select
 */
export async function mockCampaignsApi(page: Page) {
  await page.route('**/api/campaigns**', async (route: Route) => {
    const url = new URL(route.request().url());
    const searchKeyword = url.searchParams.get('searchKeyword') || '';

    let campaigns = [
      { id: 12345, name: 'Test Campaign 12345', status: 'active' },
      { id: 67890, name: 'Test Campaign 67890', status: 'active' },
      { id: 54321, name: 'Test Campaign 54321', status: 'active' },
    ];

    // Filter by search keyword if provided
    if (searchKeyword) {
      campaigns = campaigns.filter(campaign =>
        campaign.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        campaign.id.toString().includes(searchKeyword)
      );
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        data: campaigns,
      }),
    });
  });
}

/**
 * Clear all API route mocks
 */
export async function clearApiMocks(page: Page) {
  await page.unroute('**/*');
}

/**
 * Wait for specific API call and get request data
 */
export async function captureApiRequest(page: Page, urlPattern: string | RegExp) {
  return new Promise<{
    url: string;
    method: string;
    headers: Record<string, string>;
    body: unknown;
  }>((resolve) => {
    page.on('request', (request) => {
      const url = request.url();
      const matches =
        typeof urlPattern === 'string' ? url.includes(urlPattern) : urlPattern.test(url);

      if (matches) {
        resolve({
          url,
          method: request.method(),
          headers: request.headers(),
          body: request.postDataJSON(),
        });
      }
    });
  });
}
export async function mockGetCampaignsApi(page: Page, campaigns?: CampaignApiResponse) {
  await page.route("**/api/**/campaigns/names-ids", async (route: Route) => {
    if (route.request().method() === "GET") {
      const url = new URL(route.request().url());
      const countryCode = url.searchParams.get("countryCode") || undefined;
      const searchKeyword = url.searchParams.get("searchKeyword") || undefined;

      const responseCampaigns = campaigns || createMockCampaignResponse(countryCode, searchKeyword);

      if (Array.isArray(responseCampaigns)) {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(responseCampaigns),
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify(responseCampaigns),
        });
      }
    } else {
      await route.continue();
    }
  });
}
