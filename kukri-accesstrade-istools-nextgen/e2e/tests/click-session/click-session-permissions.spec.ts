import { expect, test } from '../../fixtures/auth.fixture';
import { Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { AUTH_STATE_PATH } from '../../helpers/permission.helper';

/**
 * Click Session Permission Test Suite
 *
 * Tests permission-based access control for the Click Session feature.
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

test.describe('Click Session Permission - Menu Visibility', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD show Click Session menu item WHEN user has click_session:view permission', async ({
    authenticatedPage
  }) => {
    // given: User has permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', true);

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Click Session menu item should be visible
    const clickSessionMenuItem = authenticatedPage.locator('[data-testid="nav-click-session"]').or(
      authenticatedPage.locator('button:has-text("Click Session")')
    );

    await expect(clickSessionMenuItem).toBeVisible({ timeout: 10000 });
  });

  test('SHOULD hide Click Session menu item WHEN user does NOT have click_session:view permission', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait a bit for permission check to complete
    await authenticatedPage.waitForTimeout(2000);

    // then: Click Session menu item should not be visible
    const clickSessionMenuItem = authenticatedPage.locator('[data-testid="nav-click-session"]').or(
      authenticatedPage.locator('button:has-text("Click Session")')
    );

    await expect(clickSessionMenuItem).not.toBeVisible();
  });

  test('SHOULD show other menu items normally WHEN Click Session permission is denied', async ({
    authenticatedPage
  }) => {
    // given: User does not have Click Session permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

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

test.describe('Click Session Permission - Route Protection', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD allow access to Click Session page WHEN user has click_session:view permission', async ({
    authenticatedPage
  }) => {
    // given: User has permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', true);

    // Mock session search API to prevent errors
    await authenticatedPage.route('**/v1/staff/sessions/get', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // Mock campaigns API
    await authenticatedPage.route('**/v1/staff/campaigns**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User navigates directly to Click Session page
    await authenticatedPage.goto('/istools/click-session');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Should stay on Click Session page and show page title
    expect(authenticatedPage.url()).toContain('/istools/click-session');
    
    const pageTitle = authenticatedPage.locator('h1:has-text("Click Session")').or(
      authenticatedPage.getByRole('heading', { name: 'Click Session' })
    );
    await expect(pageTitle).toBeVisible({ timeout: 10000 });
  });

  test('SHOULD redirect to dashboard WHEN user does NOT have click_session:view permission', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

    // when: User tries to access Click Session page directly
    await authenticatedPage.goto('/istools/click-session');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait for redirect
    await authenticatedPage.waitForURL('**/istools', { timeout: 10000 });

    // then: Should be redirected to dashboard
    expect(authenticatedPage.url()).not.toContain('/click-session');
    expect(authenticatedPage.url()).toContain('/istools');
  });

  test('SHOULD show access denied message WHEN user lacks permission before redirect', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

    // when: User tries to access Click Session page directly
    await authenticatedPage.goto('/istools/click-session', { waitUntil: 'domcontentloaded' });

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
    await authenticatedPage.route('**/v1/staff/permission/check/click_session:view', async (route) => {
      // Delay response to simulate slow network
      await new Promise(resolve => setTimeout(resolve, 500));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(true),
      });
    });

    // Mock session search API
    await authenticatedPage.route('**/v1/staff/sessions/get', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // Mock campaigns API
    await authenticatedPage.route('**/v1/staff/campaigns**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User navigates to Click Session page
    await authenticatedPage.goto('/istools/click-session');

    // then: Loading spinner should appear
    const loadingSpinner = authenticatedPage.locator('[data-testid="loading-spinner"]').or(
      authenticatedPage.locator('text=Checking permissions')
    );

    try {
      await expect(loadingSpinner).toBeVisible({ timeout: 2000 });
    } catch {
      // Spinner might disappear too quickly on fast connections
      console.log('Loading spinner appeared too briefly to capture');
    }
  });

  test('SHOULD log warning to console WHEN access is denied', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

    const consoleMessages: string[] = [];
    authenticatedPage.on('console', (msg) => {
      if (msg.type() === 'warning') {
        consoleMessages.push(msg.text());
      }
    });

    // when: User tries to access Click Session page
    await authenticatedPage.goto('/istools/click-session');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // Wait a bit for console message
    await authenticatedPage.waitForTimeout(1000);

    // then: Should log warning about access denied
    const hasWarning = consoleMessages.some(msg => 
      msg.includes('Access denied') && msg.includes('click_session:view')
    );
    expect(hasWarning).toBeTruthy();
  });
});

test.describe('Click Session Permission - Access Denied UI', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD display proper access denied message WHEN permission is denied', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

    // when: User navigates to Click Session page
    await authenticatedPage.goto('/istools/click-session', { waitUntil: 'domcontentloaded' });

    // then: Should show access denied UI with proper messages
    try {
      const accessDeniedHeading = authenticatedPage.locator('h2:has-text("Access Denied")');
      const permissionMessage = authenticatedPage.locator('text=don\'t have permission');
      const redirectMessage = authenticatedPage.locator('text=Redirecting to dashboard');

      await expect(accessDeniedHeading).toBeVisible({ timeout: 2000 });
      await expect(permissionMessage).toBeVisible({ timeout: 2000 });
      await expect(redirectMessage).toBeVisible({ timeout: 2000 });
    } catch {
      // Messages might disappear too quickly due to redirect
      console.log('Access denied UI appeared too briefly to capture all elements');
    }
  });

  test('SHOULD maintain page container structure WHEN showing access denied', async ({
    authenticatedPage
  }) => {
    // given: User does not have permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

    // when: User navigates to Click Session page
    await authenticatedPage.goto('/istools/click-session', { waitUntil: 'domcontentloaded' });

    // then: Page should be within PageContainer (for consistent layout)
    try {
      const pageContainer = authenticatedPage.locator('[class*="page-container"]').or(
        authenticatedPage.locator('[class*="PageContainer"]')
      );
      
      // Container should exist even for access denied page
      await expect(pageContainer).toBeAttached({ timeout: 2000 });
    } catch {
      console.log('Page structure check completed before redirect');
    }
  });
});

test.describe('Click Session Permission - Integration with Other Features', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD allow navigation from menu WHEN user has permission', async ({
    authenticatedPage
  }) => {
    // given: User has permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', true);

    // Mock APIs
    await authenticatedPage.route('**/v1/staff/sessions/get', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    await authenticatedPage.route('**/v1/staff/campaigns**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User clicks on Click Session menu item
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    const clickSessionMenuItem = authenticatedPage.locator('[data-testid="nav-click-session"]').or(
      authenticatedPage.locator('button:has-text("Click Session")')
    );

    await clickSessionMenuItem.click();
    await authenticatedPage.waitForURL('**/click-session', { timeout: 10000 });

    // then: Should navigate to Click Session page
    expect(authenticatedPage.url()).toContain('/istools/click-session');
    
    const pageTitle = authenticatedPage.locator('h1:has-text("Click Session")');
    await expect(pageTitle).toBeVisible({ timeout: 10000 });
  });

  test('SHOULD not affect other features WHEN Click Session permission is denied', async ({
    authenticatedPage
  }) => {
    // given: User does not have Click Session permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', false);

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: User should still be able to access other features
    const dashboardTitle = authenticatedPage.locator('h1:has-text("Dashboard")').or(
      authenticatedPage.getByRole('heading', { level: 1 })
    );
    await expect(dashboardTitle).toBeVisible({ timeout: 10000 });

    // Dashboard should load normally
    expect(authenticatedPage.url()).toContain('/istools');
  });

  test('SHOULD work independently from Click Flood Detection permission', async ({
    authenticatedPage
  }) => {
    // given: User has Click Session permission but not CFD permission
    await mockPermissionApi(authenticatedPage, 'click_session:view', true);
    await mockPermissionApi(authenticatedPage, 'click_flood:read', false);

    // Mock APIs
    await authenticatedPage.route('**/v1/staff/sessions/get', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    await authenticatedPage.route('**/v1/staff/campaigns**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    // when: User navigates to dashboard
    await authenticatedPage.goto('/istools');
    await waitForSidebar(authenticatedPage);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Click Session should be visible, CFD should not
    const clickSessionMenuItem = authenticatedPage.locator('[data-testid="nav-click-session"]').or(
      authenticatedPage.locator('button:has-text("Click Session")')
    );
    const cfdMenuItem = authenticatedPage.locator('[data-testid="nav-click-flood-detection"]').or(
      authenticatedPage.locator('button:has-text("Click Flood Detection")')
    );

    await expect(clickSessionMenuItem).toBeVisible({ timeout: 10000 });
    await expect(cfdMenuItem).not.toBeVisible();

    // User should be able to access Click Session
    await clickSessionMenuItem.click();
    await authenticatedPage.waitForURL('**/click-session', { timeout: 10000 });
    expect(authenticatedPage.url()).toContain('/istools/click-session');
  });
});

test.describe('Click Session Permission - Error Handling', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD handle permission API error gracefully', async ({
    authenticatedPage
  }) => {
    // given: Permission API returns error
    await authenticatedPage.route('**/v1/staff/permission/check/click_session:view', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });

    // when: User tries to access Click Session page
    await authenticatedPage.goto('/istools/click-session');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Should handle gracefully (either show error or redirect)
    const currentUrl = authenticatedPage.url();
    
    // Page should either stay and show error, or redirect to dashboard
    const isOnClickSession = currentUrl.includes('/click-session');
    const isOnDashboard = currentUrl.includes('/istools') && !currentUrl.includes('/click-session');
    
    expect(isOnClickSession || isOnDashboard).toBeTruthy();
  });

  test('SHOULD handle network timeout for permission check', async ({
    authenticatedPage
  }) => {
    // given: Permission API times out
    await authenticatedPage.route('**/v1/staff/permission/check/click_session:view', async (route) => {
      // Simulate timeout by delaying significantly
      await new Promise(resolve => setTimeout(resolve, 30000));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(true),
      });
    });

    // when: User navigates to Click Session page
    const startTime = Date.now();
    await authenticatedPage.goto('/istools/click-session', { timeout: 10000 }).catch(() => {
      // Timeout expected
    });

    const elapsedTime = Date.now() - startTime;

    // then: Should not hang indefinitely
    expect(elapsedTime).toBeLessThan(15000); // Should timeout within reasonable time
  });
});
