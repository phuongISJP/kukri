import {Page, Route} from '@playwright/test';
import {CFDConfiguration, ClickFloodDetectionConfigApiResponse} from '@/types/cfd';
import {CampaignApiResponse} from '@/types/campaign';
import {
    mockAllConfigurations,
    mockCreateConfigurationResponse,
    mockUpdateConfigurationResponse,
    toMockApiResponseFormat,
} from '../fixtures/click-flood-mock-data.fixture';
import {createMockCampaignResponse} from '../fixtures/campaign-data.fixture';

/**
 * API mocking utilities for E2E tests
 * Updated to match actual API endpoints from cfdApi.ts
 * 
 * STATEFUL MOCK DATA: This module maintains in-memory mock data that persists
 * across API calls within a test session. Call resetMockData() in beforeEach to reset.
 */

// Stateful mock data store - persists across API calls within a test
let mockDataStore: CFDConfiguration[] = [];

/**
 * Initialize mock data store with default configurations
 */
export function initializeMockData() {
  mockDataStore = JSON.parse(JSON.stringify(mockAllConfigurations)); // Deep clone
}

/**
 * Reset mock data to initial state
 * Call this in test beforeEach to ensure clean state
 */
export function resetMockData() {
  initializeMockData();
}

/**
 * Get current mock data (for testing/debugging)
 */
export function getMockData(): CFDConfiguration[] {
  return [...mockDataStore];
}

// Initialize on module load
initializeMockData();

/**
 * Mock the GET /v1/staff/click-flood-detection-configs endpoint
 * Matches actual RTK Query endpoint
 * Uses stateful mock data store
 * Note: Returns all configurations - filtering is done client-side
 */
export async function mockGetConfigurationsApi(page: Page, configurations?: CFDConfiguration[]) {
  const dataSource = configurations || mockDataStore;
  
  await page.route('**/v1/staff/click-flood-detection-configs**', async (route: Route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockDataStore.map(config => toMockApiResponseFormat(config))),
      });
    } else {
      await route.continue();
    }
  });
}

export const mockGetRulesApi = mockGetConfigurationsApi;

/**
 * Mock the POST /v1/staff/campaigns/click-flood-configs/create endpoint (Create)
 * Matches actual RTK Query endpoint
 */
export async function mockCreateConfigurationApi(page: Page, responseConfiguration?: Partial<CFDConfiguration>) {
  await page.route('**/v1/staff/campaigns/click-flood-configs/create', async (route: Route) => {
    if (route.request().method() === 'POST') {
      const requestBody = route.request().postDataJSON();
      const response = mockCreateConfigurationResponse({ ...requestBody, ...responseConfiguration });
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response.data), // Direct format
      });
    } else {
      await route.continue();
    }
  });
}

export const mockCreateRuleApi = mockCreateConfigurationApi;

/**
 * Mock the PUT /v1/staff/click-flood-detection-configs/:id endpoint (Update)
 * Matches actual RTK Query endpoint
 */
export async function mockUpdateConfigurationApi(page: Page, id: number) {
  await page.route(`**/v1/staff/click-flood-detection-configs/${id}`, async (route: Route) => {
    if (route.request().method() === 'PUT') {
      const requestBody = route.request().postDataJSON();
      const response = mockUpdateConfigurationResponse(id, requestBody);
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response.data),
      });
    } else {
      await route.continue();
    }
  });
}

export const mockUpdateRuleApi = mockUpdateConfigurationApi;

/**
 * Mock the PUT /v1/staff/campaigns/click-flood-configs/update-status endpoint (Toggle Status)
 * Matches actual RTK Query endpoint for single toggle
 * Updates stateful mock data store
 */
export async function mockToggleStatusApi(page: Page, id: number) {
  await page.route('**/v1/staff/campaigns/click-flood-configs/update-status', async (route: Route) => {
    if (route.request().method() === 'PUT') {
      const requestBody = route.request().postDataJSON();
      const cfcIds = requestBody.cfcIds || [id];
      const status = requestBody.status;
      
      cfcIds.forEach((configId: number) => {
        const config = mockDataStore.find(c => c.id === configId);
        if (config) {
          config.status = status;
          config.updatedOn = new Date().toISOString();
        }
      });
      
      // Small delay to simulate API latency
      await new Promise(resolve => setTimeout(resolve, 150));
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({}), // API returns empty object
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock all status toggle endpoints
 * Handles both actual API and legacy endpoints
 * Updates stateful mock data store
 */
export async function mockAllStatusToggleApis(page: Page) {
  await page.route('**/*update-status*', async (route: Route) => {
    if (route.request().method() === 'PUT') {
      const requestBody = route.request().postDataJSON();
      const cfcIds = requestBody.cfcIds || [];
      const status = requestBody.status;
      
      cfcIds.forEach((configId: number) => {
        const config = mockDataStore.find(c => c.id === configId);
        if (config) {
          config.status = status;
          config.updatedOn = new Date().toISOString();
        }
      });
      
      // Small delay to simulate API latency
      await new Promise(resolve => setTimeout(resolve, 150));
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({}), // API returns empty object
      });
    } else {
      await route.continue();
    }
  });
}

/**
 * Mock the PUT /v1/staff/campaigns/click-flood-configs/update-status endpoint (Bulk Toggle)
 * Matches actual RTK Query endpoint - same as single toggle but with multiple IDs
 * Updates stateful mock data store
 */
export async function mockBulkToggleApi(page: Page) {
  await page.route('**/v1/staff/campaigns/click-flood-configs/update-status', async (route: Route) => {
    if (route.request().method() === 'PUT') {
      const requestBody = route.request().postDataJSON();
      const cfcIds = requestBody.cfcIds || [];
      const status = requestBody.status;
      
      cfcIds.forEach((configId: number) => {
        const config = mockDataStore.find(c => c.id === configId);
        if (config) {
          config.status = status;
          config.updatedOn = new Date().toISOString();
        }
      });
      
      // Small delay to simulate API latency
      await new Promise(resolve => setTimeout(resolve, 150));
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({}), // API returns empty object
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
  await mockApiError(page, urlPattern, 409, 'A configuration with this setup already exists');
}

/**
 * Mock 422 Validation error
 */
export async function mock422Error(page: Page, urlPattern: string) {
  await mockApiError(page, urlPattern, 422, 'Invalid configuration. Please check your inputs.');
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
 * Uses stateful mock data store
 */
export async function mockAllCfdApis(page: Page, configurations?: CFDConfiguration[]) {
  if (configurations) {
    mockDataStore = JSON.parse(JSON.stringify(configurations));
  }

  await mockGetConfigurationsApi(page);

  await mockCreateConfigurationApi(page);

  await mockBulkToggleApi(page);

  await mockGetCampaignsApi(page);
  await mockCampaignsApi(page);

  // Mock all status toggle endpoints with wildcard
  await mockAllStatusToggleApis(page);

  for (const configuration of mockDataStore) {
    await mockUpdateConfigurationApi(page, configuration.id);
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
