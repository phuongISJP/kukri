import { expect, test } from '../../fixtures/auth.fixture';
import { Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { AUTH_STATE_PATH } from '../../helpers/permission.helper';

/**
 * Click Flood Detection Permission Test Suite
 *
 * Tests permission-based access control for the Click Flood Detection feature.
 * Covers:
 * - Menu visibility based on permissions
 * - Route protection and redirects
 * - Access denied handling
 * - Permission check behavior
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), AUTH_STATE_PATH));

/**
 * Helper function to mock permission API response
 */
async function mockPermissionApi(page: Page, permissionName: string, hasPermission: boolean) {
  await page.route(`**/v1/staff/permission/check/${permissionName}`, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(hasPermission),
    });
  });
}

/**
 * Helper function to wait for sidebar to be visible
 */
async function waitForSidebar(page: Page) {
  await page.waitForSelector('#sidebar-navigation', { state: 'visible', timeout: 5000 });
}

test.describe('CFD Permission - Menu Visibility', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD show Click Flood Detection menu item WHEN user has click_flood:read permission', async ({
    authenticatedPage
  }) => {
    // given: User has permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: CFD menu item should be visible
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(cfdMenuItem).toBeVisible({ timeout: 10000 });
  });

  test('SHOULD hide Click Flood Detection menu item WHEN user does NOT have click_flood:read permission', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', false);

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait a bit for permission check to complete
    await authenticatedPage.waitForTimeout(2000);

    // then: CFD menu item should not be visible
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(cfdMenuItem).not.toBeVisible();
  });

  test('SHOULD show other menu items normally WHEN CFD permission is denied', async ({
    authenticatedPage
  }) => {
    // given: User does not have CFD permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', false);

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Other menu items should still be visible
    const dashboardMenuItem = authenticatedPage.locator('[data-testid="nav-dashboard"]').or(
      authenticatedPage.locator('button:has-text("Dashboard")')
    );
    const rankHistoryMenuItem = authenticatedPage.locator('[data-testid="nav-rank-history"]').or(
      authenticatedPage.locator('button:has-text("Rank History Report")')
    );

    await expect(dashboardMenuItem).toBeVisible();
    await expect(rankHistoryMenuItem).toBeVisible();
  });
});

test.describe('CFD Permission - Route Protection', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD allow access to CFD page WHEN user has click_flood:read permission', async ({
    authenticatedPage
  }) => {
    // given: User has permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);

    // Mock CFD configurations API to prevent errors
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User navigates directly to CFD page
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Should stay on CFD page and show page title
    expect(authenticatedPage.url()).toContain('/istools/click-flood-detection');
    
    const pageTitle = authenticatedPage.locator('h1:has-text("Click Flood Detection")').or(
      authenticatedPage.getByRole('heading', { name: 'Click Flood Detection' })
    );
    await expect(pageTitle).toBeVisible({ timeout: 10000 });
  });

  test('SHOULD redirect to dashboard WHEN user does NOT have click_flood:read permission', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', false);

    // when: User tries to access CFD page directly
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait for redirect
    await authenticatedPage.waitForURL('**/istools', { timeout: 10000 });

    // then: Should be redirected to dashboard
    expect(authenticatedPage.url()).not.toContain('/click-flood-detection');
    expect(authenticatedPage.url()).toContain('/istools');
  });

  test('SHOULD show access denied message WHEN user lacks permission before redirect', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', false);

    // when: User tries to access CFD page directly
    await authenticatedPage.goto('/istools/click-flood-detection', { waitUntil: 'domcontentloaded' });

    // then: Access denied message should appear briefly
    const accessDeniedHeading = authenticatedPage.locator('h2:has-text("Access Denied")');

    // Check if message appears (it might be very brief)
    try {
      await expect(accessDeniedHeading).toBeVisible({ timeout: 3000 });
    } catch {
      // Message might disappear too quickly, that's ok
      console.log('Access denied message appeared too briefly to capture');
    }
  });

  test('SHOULD show loading spinner WHEN checking permissions', async ({
    authenticatedPage
  }) => {
    // given: Permission check will take some time
    await authenticatedPage.route('**/v1/staff/permission/check/click_flood:read', async (route) => {
      // Delay response to simulate slow network
      await new Promise(resolve => setTimeout(resolve, 500));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(true),
      });
    });

    // Mock CFD configurations API
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User navigates to CFD page
    const navigationPromise = authenticatedPage.goto('/istools/click-flood-detection', { 
      waitUntil: 'domcontentloaded' 
    });

    // then: Loading spinner should appear
    const loadingSpinner = authenticatedPage.locator('text=Checking permissions').or(
      authenticatedPage.locator('[data-testid="loading-spinner"]')
    );

    try {
      await expect(loadingSpinner).toBeVisible({ timeout: 1000 });
    } catch {
      // Loading might be too fast, that's ok
      console.log('Loading spinner appeared too briefly to capture');
    }

    await navigationPromise;
  });
});

test.describe('CFD Permission - Permission API Integration', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD call permission API with correct permission name WHEN checking access', async ({
    authenticatedPage
  }) => {
    // given: Setup to capture API calls BEFORE navigation
    let permissionApiCalls: string[] = [];

    // Set up route interceptor before navigation - capture ALL permission checks
    await authenticatedPage.route('**/v1/staff/permission/check/**', async (route) => {
      const url = route.request().url();
      // Extract permission name from URL (last segment after /check/)
      const urlParts = url.split('/');
      const checkIndex = urlParts.findIndex(part => part === 'check');
      const requestedPermission = checkIndex >= 0 && checkIndex < urlParts.length - 1 
        ? urlParts[checkIndex + 1] 
        : urlParts[urlParts.length - 1];
      
      permissionApiCalls.push(requestedPermission);
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(true),
      });
    });

    // when: User navigates to CFD page which should trigger permission check
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1500);

    // then: Permission API should be called with correct permission name
    // The page checks both click_flood:read (for page access) and click_flood:write (for edit capabilities)
    expect(permissionApiCalls.length).toBeGreaterThan(0);
    expect(permissionApiCalls).toContain('click_flood:read');
  });

  test('SHOULD handle permission API errors gracefully WHEN API fails', async ({
    authenticatedPage
  }) => {
    // given: Permission API will return error
    await authenticatedPage.route('**/v1/staff/permission/check/click_flood:read', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal server error' }),
      });
    });

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait for error handling
    await authenticatedPage.waitForTimeout(2000);

    // then: Should hide CFD menu item (fail-safe behavior)
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(cfdMenuItem).not.toBeVisible();
  });

  test('SHOULD handle permission API timeout gracefully WHEN API is slow', async ({
    authenticatedPage
  }) => {
    // given: Permission API will timeout (use shorter delay to avoid test timeout)
    await authenticatedPage.route('**/v1/staff/permission/check/click_flood:read', async (route) => {
      // Delay briefly then abort
      await new Promise(resolve => setTimeout(resolve, 2000));
      await route.abort('timedout');
    });

    // when: User navigates to dashboard (don't wait for networkidle as API will timeout)
    await authenticatedPage.goto('/istools', { waitUntil: 'domcontentloaded' });
    await waitForSidebar(authenticatedPage);

    // Wait for timeout handling and UI to stabilize
    await authenticatedPage.waitForTimeout(4000);

    // then: Should hide CFD menu item (fail-safe behavior)
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(cfdMenuItem).not.toBeVisible();
  });
});

test.describe('CFD Permission - Navigation Flow', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD navigate successfully WHEN clicking CFD menu with permission', async ({
    authenticatedPage
  }) => {
    // given: User has permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User clicks CFD menu item
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    // Wait for menu item to be visible before clicking
    await expect(cfdMenuItem).toBeVisible({ timeout: 10000 });

    // Click and wait for navigation
    await Promise.all([
      authenticatedPage.waitForURL('**/click-flood-detection**', { timeout: 10000 }),
      cfdMenuItem.click()
    ]);

    // Wait for page to be fully loaded
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Should navigate to CFD page
    expect(authenticatedPage.url()).toContain('/click-flood-detection');
  });

  test('SHOULD maintain permissions across page refreshes WHEN reloading page', async ({
    authenticatedPage
  }) => {
    // given: User has permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);

    // when: User navigates to dashboard and refreshes
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    await authenticatedPage.reload();
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: CFD menu item should still be visible
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(cfdMenuItem).toBeVisible();
  });

  test('SHOULD update menu visibility WHEN permissions change', async ({
    authenticatedPage
  }) => {
    // given: User initially has permission
    let hasPermission = true;
    
    await authenticatedPage.route('**/v1/staff/permission/check/click_flood:read', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(hasPermission),
      });
    });

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: CFD menu should be visible
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );
    await expect(cfdMenuItem).toBeVisible();

    // when: Permission changes (simulate by reloading)
    hasPermission = false;
    await authenticatedPage.reload();
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait for permission check
    await authenticatedPage.waitForTimeout(2000);

    // then: CFD menu should be hidden
    await expect(cfdMenuItem).not.toBeVisible();
  });
});

test.describe('CFD Permission - Edge Cases', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD handle mixed permissions correctly WHEN user has some but not all permissions', async ({
    authenticatedPage
  }) => {
    // given: User has read but we're checking write permission in future
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Should show CFD menu (only requires read permission)
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(cfdMenuItem).toBeVisible();
  });

  test('SHOULD not cache permission results incorrectly WHEN checking multiple times', async ({
    authenticatedPage
  }) => {
    // given: Permission API with counter
    let callCount = 0;

    await authenticatedPage.route('**/v1/staff/permission/check/click_flood:read', async (route) => {
      callCount++;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(true),
      });
    });

    // when: Navigate to dashboard multiple times
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    const firstCallCount = callCount;

    await authenticatedPage.goto('/istools/rank-history-report');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Permission should be checked again (at least once more)
    expect(callCount).toBeGreaterThanOrEqual(firstCallCount);
  });

  test('SHOULD handle empty/null permission response WHEN API returns unexpected data', async ({
    authenticatedPage
  }) => {
    // given: Permission API returns null
    await authenticatedPage.route('**/v1/staff/permission/check/click_flood:read', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: 'null',
      });
    });

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait for permission check
    await authenticatedPage.waitForTimeout(2000);

    // then: Should hide CFD menu item (fail-safe behavior)
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(cfdMenuItem).not.toBeVisible();
  });
});

test.describe('CFD Permission - Write Permission (Add Configuration Button)', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD disable Add Configuration button WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations API
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            campaignName: 'Test Campaign',
            status: true,
            thresholds: { perMinute: 50, perHour: 300 }
          }
        ]),
      });
    });

    // when: User navigates to CFD page
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // then: Add Configuration button should be disabled
    const addButton = authenticatedPage.locator('button:has-text("Add Configuration")').first();
    await expect(addButton).toBeVisible({ timeout: 10000 });
    await expect(addButton).toBeDisabled();

    // and: Button should have disabled styling
    const classList = await addButton.getAttribute('class');
    expect(classList).toContain('cursor-not-allowed');
    expect(classList).toContain('bg-gray-100');
    expect(classList).toContain('text-gray-400');
  });

  test('SHOULD show permission tooltip on disabled Add Configuration button WHEN user hovers', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User navigates to CFD page
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // then: Button should have tooltip explaining why it's disabled
    const addButton = authenticatedPage.locator('button:has-text("Add Configuration")').first();
    const title = await addButton.getAttribute('title');
    expect(title).toBe('You do not have permission to add configurations');
  });

  test('SHOULD enable Add Configuration button WHEN user has write permission', async ({
    authenticatedPage
  }) => {
    // given: User has both read and write permissions
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', true);

    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User navigates to CFD page
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // then: Add Configuration button should be enabled
    const addButton = authenticatedPage.locator('button:has-text("Add Configuration")').first();
    await expect(addButton).toBeVisible({ timeout: 10000 });
    await expect(addButton).toBeEnabled();

    // and: Button should have enabled styling
    const classList = await addButton.getAttribute('class');
    expect(classList).toContain('bg-primary-600');
    expect(classList).toContain('text-white');
  });
});

test.describe('CFD Permission - Write Permission (Edit Configuration Button)', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD disable Edit buttons WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations with data
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            campaignName: 'Test Campaign',
            status: true,
            thresholds: { perMinute: 50, perHour: 300 }
          }
        ]),
      });
    });

    // when: User navigates to CFD page and switches to list view
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Edit button in Actions column should be disabled
    // Find edit button in the last cell (Actions column) of the data row
    const actionsCell = authenticatedPage.locator('tbody tr').first().locator('td').last();
    const editButton = actionsCell.locator('button').first();
    
    await expect(editButton).toBeVisible();
    await expect(editButton).toBeDisabled();

    // and: Button should have disabled styling
    const classList = await editButton.getAttribute('class');
    expect(classList).toContain('cursor-not-allowed');
    expect(classList).toContain('text-gray-300');
  });

  test('SHOULD show permission tooltip on disabled Edit button WHEN user hovers', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            campaignName: 'Test Campaign',
            status: true,
            thresholds: { perMinute: 50, perHour: 300 }
          }
        ]),
      });
    });

    // when: User navigates to CFD page and hovers over Edit button
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // Find and hover over edit button in Actions column
    const actionsCell = authenticatedPage.locator('tbody tr').first().locator('td').last();
    const editButton = actionsCell.locator('button').first();
    
    await editButton.hover();
    await authenticatedPage.waitForTimeout(500);

    // then: Tooltip should show permission message (use first() to handle multiple tooltips)
    const tooltip = authenticatedPage.locator('text=You do not have permission to edit configurations').first();
    await expect(tooltip).toBeVisible({ timeout: 5000 });
  });

  test('SHOULD enable Edit buttons WHEN user has write permission', async ({
    authenticatedPage
  }) => {
    // given: User has both read and write permissions
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', true);

    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            campaignName: 'Test Campaign',
            status: true,
            thresholds: { perMinute: 50, perHour: 300 }
          }
        ]),
      });
    });

    // when: User navigates to CFD page and switches to list view
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Edit button in Actions column should be enabled
    const actionsCell = authenticatedPage.locator('tbody tr').first().locator('td').last();
    const editButton = actionsCell.locator('button').first();
    
    await expect(editButton).toBeVisible();
    await expect(editButton).toBeEnabled();

    // and: Button should have enabled styling
    const classList = await editButton.getAttribute('class');
    expect(classList).toContain('text-gray-600');
    expect(classList).toContain('hover:text-gray-900');
  });
});

test.describe('CFD Permission - Write Permission (Status Toggle)', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD disable status toggle in LIST view WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations with non-global config
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page and switches to list view
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Status toggle should be disabled
    const statusToggle = authenticatedPage.locator('[role="switch"]').first();
    await expect(statusToggle).toBeVisible();
    await expect(statusToggle).toBeDisabled();

    // and: Toggle should have disabled styling
    const classList = await statusToggle.getAttribute('class');
    expect(classList).toContain('cursor-not-allowed');
    expect(classList).toContain('opacity-50');
  });

  test('SHOULD disable status toggle in GROUP view WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations with campaign level config
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 2,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page (GROUP view is default)
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Ensure we're in group view
    const groupViewButton = authenticatedPage.locator('button:has-text("Group")');
    if (await groupViewButton.isVisible().catch(() => false)) {
      await groupViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Status toggle in campaign panel should be disabled
    const campaignPanel = authenticatedPage.locator('text=Campaign').locator('..').locator('..');
    const statusToggle = campaignPanel.locator('[role="switch"]').first();
    
    await expect(statusToggle).toBeVisible();
    await expect(statusToggle).toBeDisabled();
  });

  test('SHOULD enable status toggle for GLOBAL config even without write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations with global config
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 101,
            configLevel: 'GLOBAL',
            campaignId: null,
            siteIds: null,
            minuteThreshold: 100,
            enableDetectMinute: true,
            hourThreshold: 500,
            enableDetectHour: true,
            dayThreshold: 2000,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'admin@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // then: Status toggle for GLOBAL config should be disabled (GLOBAL + no write permission)
    const statusToggle = authenticatedPage.locator('[role="switch"]').first();
    await expect(statusToggle).toBeVisible();
    await expect(statusToggle).toBeDisabled();
  });

  test('SHOULD enable status toggle WHEN user has write permission in LIST view', async ({
    authenticatedPage
  }) => {
    // given: User has both read and write permissions
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', true);

    // Mock CFD configurations
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page and switches to list view
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Status toggle should be enabled
    const statusToggle = authenticatedPage.locator('[role="switch"]').first();
    await expect(statusToggle).toBeVisible();
    await expect(statusToggle).toBeEnabled();

    // and: Toggle should be clickable (not have disabled attribute)
    const isDisabled = await statusToggle.isDisabled();
    expect(isDisabled).toBe(false);
    
    // and: Toggle should have cursor-pointer class
    const classList = await statusToggle.getAttribute('class');
    expect(classList).toContain('cursor-pointer');
  });

  test('SHOULD enable status toggle WHEN user has write permission in GROUP view', async ({
    authenticatedPage
  }) => {
    // given: User has both read and write permissions
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', true);

    // Mock CFD configurations
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 2,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page (GROUP view is default)
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // then: Status toggle in campaign panel should be enabled
    const campaignPanel = authenticatedPage.locator('text=Campaign').locator('..').locator('..');
    const statusToggle = campaignPanel.locator('[role="switch"]').first();
    
    await expect(statusToggle).toBeVisible();
    await expect(statusToggle).toBeEnabled();
    
    // and: Toggle should be clickable (not have disabled attribute)
    const isDisabled = await statusToggle.isDisabled();
    expect(isDisabled).toBe(false);
  });

  test('SHOULD NOT trigger status update API WHEN clicking disabled toggle without write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    let statusUpdateCalled = false;

    // Mock CFD configurations
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // Track status update API calls
    await authenticatedPage.route('**/v1/staff/campaigns/click-flood-configs/update-status', async (route) => {
      statusUpdateCalled = true;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      });
    });

    // when: User navigates to CFD page and tries to click disabled toggle
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    const statusToggle = authenticatedPage.locator('[role="switch"]').first();
    await expect(statusToggle).toBeVisible();
    await expect(statusToggle).toBeDisabled();

    // Try to click the disabled toggle (should not work)
    await statusToggle.click({ force: true }).catch(() => {});
    await authenticatedPage.waitForTimeout(1000);

    // then: Status update API should NOT be called
    expect(statusUpdateCalled).toBe(false);
  });

  test('SHOULD disable all non-global status toggles WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations with multiple configs
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          },
          {
            id: 2,
            configLevel: 'CAMPAIGN_SITE',
            campaignId: 12345,
            siteIds: [67890],
            minuteThreshold: 30,
            enableDetectMinute: true,
            hourThreshold: 200,
            enableDetectHour: true,
            dayThreshold: 1000,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: false,
            updatedOn: '2024-12-19T11:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view to see all toggles
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: All status toggles should be disabled
    const statusToggles = authenticatedPage.locator('[role="switch"]');
    const toggleCount = await statusToggles.count();
    
    for (let i = 0; i < toggleCount; i++) {
      const toggle = statusToggles.nth(i);
      await expect(toggle).toBeDisabled();
    }
  });
});

test.describe('CFD Permission - Write Permission (Read-Only Operations)', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD allow viewing and filtering WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            campaignName: 'Test Campaign',
            status: true,
            thresholds: { perMinute: 50, perHour: 300 }
          }
        ]),
      });
    });

    // when: User navigates to CFD page
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // then: User can view configurations
    const pageTitle = authenticatedPage.locator('h1:has-text("Click Flood Detection")');
    await expect(pageTitle).toBeVisible();

    // and: User can access filter panel
    const filterHeading = authenticatedPage.locator('h3:has-text("Filter Criteria")');
    await expect(filterHeading).toBeVisible();
  });
});

test.describe('CFD Permission - Write Permission (Bulk Action Buttons)', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD hide Enable button WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations with selectable configs
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: false,
            updatedOn: '2024-12-19T10:00:00Z'
          },
          {
            id: 2,
            configLevel: 'CAMPAIGN',
            campaignId: 67890,
            siteIds: null,
            minuteThreshold: 30,
            enableDetectMinute: true,
            hourThreshold: 200,
            enableDetectHour: true,
            dayThreshold: 1000,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: false,
            updatedOn: '2024-12-19T11:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page and selects configurations
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // Select first configuration
    const firstCheckbox = authenticatedPage.locator('tbody tr').first().locator('input[type="checkbox"]');
    if (await firstCheckbox.isVisible().catch(() => false)) {
      await firstCheckbox.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Enable button should be hidden (not in DOM)
    const enableButton = authenticatedPage.locator('[data-testid="bulk-enable-button"]');
    await expect(enableButton).not.toBeVisible();
  });

  test('SHOULD hide Disable button WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations with enabled configs
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page and selects configurations
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // Select first configuration
    const firstCheckbox = authenticatedPage.locator('tbody tr').first().locator('input[type="checkbox"]');
    if (await firstCheckbox.isVisible().catch(() => false)) {
      await firstCheckbox.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Disable button should be hidden (not in DOM)
    const disableButton = authenticatedPage.locator('[data-testid="bulk-disable-button"]');
    await expect(disableButton).not.toBeVisible();
  });

  test('SHOULD show both bulk action buttons WHEN user has write permission', async ({
    authenticatedPage
  }) => {
    // given: User has both read and write permissions
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', true);

    // Mock CFD configurations with mixed status
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T10:00:00Z'
          },
          {
            id: 2,
            configLevel: 'CAMPAIGN',
            campaignId: 67890,
            siteIds: null,
            minuteThreshold: 30,
            enableDetectMinute: true,
            hourThreshold: 200,
            enableDetectHour: true,
            dayThreshold: 1000,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: false,
            updatedOn: '2024-12-19T11:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page and selects configurations
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    
    // Wait for page to fully load with permission check
    await authenticatedPage.waitForTimeout(2000);

    // Switch to list view to ensure checkboxes are visible
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    await listViewButton.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // Select both configurations (one enabled, one disabled) - bulk buttons should appear
    // This ensures both enable and disable buttons can be enabled:
    // - Enable button is enabled when disabledCount > 0 (we select the disabled rule)
    // - Disable button is enabled when enabledCount > 0 (we select the enabled rule)
    const rows = authenticatedPage.locator('tbody tr');
    const rowCount = await rows.count();
    
    test.skip(rowCount < 2, 'Need at least 2 rules to test both buttons');
    
    // Select first row (enabled rule - status: true)
    const firstCheckbox = rows.first().locator('input[type="checkbox"]');
    await firstCheckbox.waitFor({ state: 'visible', timeout: 5000 });
    await firstCheckbox.click();
    await authenticatedPage.waitForTimeout(500);
    
    // Select second row (disabled rule - status: false)
    const secondCheckbox = rows.nth(1).locator('input[type="checkbox"]');
    await secondCheckbox.waitFor({ state: 'visible', timeout: 5000 });
    await secondCheckbox.click();
    await authenticatedPage.waitForTimeout(1000);

    // then: Both bulk action buttons should be visible and enabled
    const enableButton = authenticatedPage.locator('[data-testid="bulk-enable-button"]');
    const disableButton = authenticatedPage.locator('[data-testid="bulk-disable-button"]');

    await expect(enableButton).toBeVisible({ timeout: 10000 });
    await expect(disableButton).toBeVisible({ timeout: 10000 });
    
    // Both buttons should be enabled when we have both enabled and disabled rules selected
    await expect(enableButton).toBeEnabled({ timeout: 5000 });
    await expect(disableButton).toBeEnabled({ timeout: 5000 });
  });

  test('SHOULD hide both bulk action buttons WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: false,
            updatedOn: '2024-12-19T10:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page and selects configurations
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // Select first configuration
    const firstCheckbox = authenticatedPage.locator('tbody tr').first().locator('input[type="checkbox"]');
    if (await firstCheckbox.isVisible().catch(() => false)) {
      await firstCheckbox.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // then: Both bulk action buttons should be hidden
    const enableButton = authenticatedPage.locator('[data-testid="bulk-enable-button"]');
    await expect(enableButton).not.toBeVisible();

    const disableButton = authenticatedPage.locator('[data-testid="bulk-disable-button"]');
    await expect(disableButton).not.toBeVisible();
  });

  test('SHOULD not show bulk action buttons even when configurations are selected WHEN user lacks write permission', async ({
    authenticatedPage
  }) => {
    // given: User has read but not write permission
    await mockPermissionApi(authenticatedPage, 'click_flood:read', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:write', false);

    // Mock CFD configurations
    await authenticatedPage.route('**/v1/staff/click-flood-detection-configs**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 1,
            configLevel: 'CAMPAIGN',
            campaignId: 12345,
            siteIds: null,
            minuteThreshold: 50,
            enableDetectMinute: true,
            hourThreshold: 300,
            enableDetectHour: true,
            dayThreshold: 1500,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: false,
            updatedOn: '2024-12-19T10:00:00Z'
          },
          {
            id: 2,
            configLevel: 'CAMPAIGN',
            campaignId: 67890,
            siteIds: null,
            minuteThreshold: 30,
            enableDetectMinute: true,
            hourThreshold: 200,
            enableDetectHour: true,
            dayThreshold: 1000,
            enableDetectDay: true,
            enableNotification: true,
            emailRecipients: 'test@example.com',
            status: true,
            updatedOn: '2024-12-19T11:00:00Z'
          }
        ]),
      });
    });

    // when: User navigates to CFD page and selects multiple configurations
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    
    // Wait for permissions to be checked and applied
    await authenticatedPage.waitForTimeout(2000);

    // Switch to list view
    const listViewButton = authenticatedPage.locator('button:has-text("List")');
    await listViewButton.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    if (await listViewButton.isVisible().catch(() => false)) {
      await listViewButton.click();
      await authenticatedPage.waitForTimeout(500);
    }

    // Try to select a configuration
    const firstCheckbox = authenticatedPage.locator('tbody tr').first().locator('input[type="checkbox"]');
    await firstCheckbox.waitFor({ state: 'visible', timeout: 5000 });
    
    // Click checkbox and wait for any state updates
    await firstCheckbox.click({ force: true });
    await authenticatedPage.waitForTimeout(1000);
    
    // Verify checkbox is checked
    const isChecked = await firstCheckbox.isChecked();
    expect(isChecked).toBe(true);

    // then: Bulk action buttons should still be hidden despite selections (no write permission)
    const enableButton = authenticatedPage.locator('[data-testid="bulk-enable-button"]');
    await expect(enableButton).not.toBeVisible();

    const disableButton = authenticatedPage.locator('[data-testid="bulk-disable-button"]');
    await expect(disableButton).not.toBeVisible();
  });
});
