import { Page } from '@playwright/test';

/**
 * Permission Test Helper Utilities
 * 
 * Helper functions for testing permission-based features in E2E tests
 */

/**
 * Path to the authentication state file used for pre-authenticated tests
 */
export const AUTH_STATE_PATH = 'e2e/.auth/user.json';

/**
 * Mock permission check API response
 * @param page - Playwright page instance
 * @param permissionName - Permission name to mock (e.g., 'click_flood:read')
 * @param hasPermission - Whether user has the permission
 */
export async function mockPermissionCheck(
  page: Page,
  permissionName: string,
  hasPermission: boolean
): Promise<void> {
  await page.route(`**/v1/staff/permission/check/${permissionName}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(hasPermission),
    });
  });
}

/**
 * Mock multiple permission checks at once
 * @param page - Playwright page instance
 * @param permissions - Object mapping permission names to their values
 * 
 * @example
 * ```typescript
 * await mockMultiplePermissions(page, {
 *   'click_flood:read': true,
 *   'click_flood:write': false
 * });
 * ```
 */
export async function mockMultiplePermissions(
  page: Page,
  permissions: Record<string, boolean>
): Promise<void> {
  for (const [permissionName, hasPermission] of Object.entries(permissions)) {
    await mockPermissionCheck(page, permissionName, hasPermission);
  }
}

/**
 * Mock permission API error
 * @param page - Playwright page instance
 * @param permissionName - Permission name to mock
 * @param status - HTTP status code (default: 500)
 * @param errorMessage - Error message (default: 'Internal server error')
 */
export async function mockPermissionError(
  page: Page,
  permissionName: string,
  status: number = 500,
  errorMessage: string = 'Internal server error'
): Promise<void> {
  await page.route(`**/v1/staff/permission/check/${permissionName}`, async (route) => {
    await route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify({ error: errorMessage }),
    });
  });
}

/**
 * Mock permission API timeout
 * @param page - Playwright page instance
 * @param permissionName - Permission name to mock
 * @param timeoutMs - Timeout duration in milliseconds (default: 30000)
 */
export async function mockPermissionTimeout(
  page: Page,
  permissionName: string,
  timeoutMs: number = 30000
): Promise<void> {
  await page.route(`**/v1/staff/permission/check/${permissionName}`, async (route) => {
    await new Promise(resolve => setTimeout(resolve, timeoutMs));
    await route.abort('timedout');
  });
}

/**
 * Mock delayed permission check (for testing loading states)
 * @param page - Playwright page instance
 * @param permissionName - Permission name to mock
 * @param hasPermission - Whether user has the permission
 * @param delayMs - Delay in milliseconds (default: 500)
 */
export async function mockDelayedPermissionCheck(
  page: Page,
  permissionName: string,
  hasPermission: boolean,
  delayMs: number = 500
): Promise<void> {
  await page.route(`**/v1/staff/permission/check/${permissionName}`, async (route) => {
    await new Promise(resolve => setTimeout(resolve, delayMs));
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(hasPermission),
    });
  });
}

/**
 * Capture permission API calls for verification
 * @param page - Playwright page instance
 * @param permissionName - Permission name to capture
 * @returns Promise that resolves with array of captured request URLs
 */
export async function capturePermissionCalls(
  page: Page,
  permissionName: string
): Promise<string[]> {
  const calls: string[] = [];

  await page.route(`**/v1/staff/permission/check/${permissionName}`, async (route) => {
    calls.push(route.request().url());
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(true),
    });
  });

  return calls;
}

/**
 * Wait for permission check to complete
 * @param page - Playwright page instance
 * @param timeoutMs - Timeout in milliseconds (default: 5000)
 */
export async function waitForPermissionCheck(
  page: Page,
  timeoutMs: number = 5000
): Promise<void> {
  try {
    await page.waitForResponse(
      response => response.url().includes('/v1/staff/permission/check/'),
      { timeout: timeoutMs }
    );
  } catch (error) {
    console.warn('Permission check did not complete within timeout');
  }
}

/**
 * Mock all country data access permission
 * @param page - Playwright page instance
 * @param hasPermission - Whether user has all country data access
 */
export async function mockAllCountryDataAccessPermission(
  page: Page,
  hasPermission: boolean
): Promise<void> {
  await page.route('**/v1/staff/permission/is-all-country-data-access-permitted', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(hasPermission),
    });
  });
}

/**
 * Common permission constants for testing
 */
export const TEST_PERMISSIONS = {
  CLICK_FLOOD: {
    READ: 'click_flood:read',
    WRITE: 'click_flood:write',
  },
} as const;

/**
 * Create a permission scenario for testing
 * Useful for setting up consistent test scenarios
 */
export interface PermissionScenario {
  name: string;
  permissions: Record<string, boolean>;
  description: string;
}

export const PERMISSION_SCENARIOS: Record<string, PermissionScenario> = {
  FULL_ACCESS: {
    name: 'Full Access',
    permissions: {
      'click_flood:read': true,
      'click_flood:write': true,
    },
    description: 'User has full read and write access to CFD',
  },
  READ_ONLY: {
    name: 'Read Only',
    permissions: {
      'click_flood:read': true,
      'click_flood:write': false,
    },
    description: 'User can view but not modify CFD configurations',
  },
  NO_ACCESS: {
    name: 'No Access',
    permissions: {
      'click_flood:read': false,
      'click_flood:write': false,
    },
    description: 'User has no access to CFD features',
  },
  WRITE_ONLY: {
    name: 'Write Only (Invalid)',
    permissions: {
      'click_flood:read': false,
      'click_flood:write': true,
    },
    description: 'User has write but not read (edge case)',
  },
};

/**
 * Setup permission scenario for a test
 * @param page - Playwright page instance
 * @param scenario - Scenario to setup (from PERMISSION_SCENARIOS)
 */
export async function setupPermissionScenario(
  page: Page,
  scenario: PermissionScenario
): Promise<void> {
  await mockMultiplePermissions(page, scenario.permissions);
}
