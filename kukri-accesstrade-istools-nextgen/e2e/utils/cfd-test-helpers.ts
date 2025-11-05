import { Page } from '@playwright/test';
import { mockAllConfigurations, toMockApiResponseFormat } from '../fixtures/click-flood-mock-data.fixture';

/**
 * Setup minimal mocks for CFD error handling tests
 * Only mocks essential endpoints needed for page to load and interact
 * IMPORTANT: Call this BEFORE mockStatusToggleError/Success to ensure proper route order
 */
export async function setupMinimalCfdMocks(page: Page) {
  // Log all API requests for debugging
  page.on('request', request => {
    if (request.url().includes('/api/') || request.url().includes('/v1/')) {
      console.log(`[Request] ${request.method()} ${request.url()}`);
    }
  });

  // Mock GET configurations - returns mock data in API format
  await page.route('**/v1/staff/click-flood-detection-configs', async (route) => {
    if (route.request().method() === 'GET') {
      console.log('[Mock] GET configurations called');
      const apiFormattedConfigs = mockAllConfigurations.map(config => toMockApiResponseFormat(config));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(apiFormattedConfigs),
      });
    } else {
      await route.continue();
    }
  });

  // Mock campaigns API for any campaign lookups
  await page.route('**/api/**/campaigns/**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        data: [
          { id: 12345, name: 'Test Campaign 12345', status: 'active' },
          { id: 67890, name: 'Test Campaign 67890', status: 'active' },
        ],
      }),
    });
  });
}

/**
 * Setup mock for status toggle endpoint with custom error response
 * Must be called AFTER setupMinimalCfdMocks to set route priority
 */
export async function mockStatusToggleError(
  page: Page,
  statusCode: number,
  errorResponse: Record<string, any>
) {
  // Use a more specific pattern to ensure this route is matched first
  await page.route(
    (url) => url.pathname.includes('/click-flood-configs/update-status') || 
             url.pathname.includes('/click-flood-detection/rules'),
    async (route) => {
      const method = route.request().method();
      console.log(`[Mock] Status toggle request intercepted - Method: ${method}, URL: ${route.request().url()}`);
      
      if (method === 'PUT' || method === 'PATCH') {
        console.log('[Mock] Returning error response:', statusCode, errorResponse);
        await new Promise(resolve => setTimeout(resolve, 100));
        await route.fulfill({
          status: statusCode,
          contentType: 'application/json',
          body: JSON.stringify(errorResponse),
        });
      } else {
        await route.continue();
      }
    }
  );
}

/**
 * Setup mock for status toggle endpoint with success response
 * Must be called AFTER setupMinimalCfdMocks to set route priority
 */
export async function mockStatusToggleSuccess(page: Page, delay: number = 150) {
  // Use a more specific pattern to ensure this route is matched first
  await page.route(
    (url) => url.pathname.includes('/click-flood-configs/update-status') || 
             url.pathname.includes('/click-flood-detection/rules'),
    async (route) => {
      const method = route.request().method();
      console.log(`[Mock] Status toggle request intercepted - Method: ${method}, URL: ${route.request().url()}`);
      
      if (method === 'PUT' || method === 'PATCH') {
        console.log('[Mock] Returning success response with delay:', delay);
        await new Promise(resolve => setTimeout(resolve, delay));
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({}), // API returns empty object
        });
      } else {
        await route.continue();
      }
    }
  );
}
