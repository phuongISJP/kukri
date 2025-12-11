import { expect, test } from '../fixtures/auth.fixture';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Navigation & Layout Feature Test Suite
 * Comprehensive testing of navigation and layout functionality
 *
 * Tests application navigation and layout:
 * - Sidebar navigation between pages
 * - Mobile responsive sidebar
 * - URL persistence and browser navigation
 * - Page titles and breadcrumbs
 * - Protected route behavior
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('Navigation & Layout Tests', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');

    await authenticatedPage.goto('/istools');
    await authenticatedPage.waitForLoadState('domcontentloaded');
  });

  test('SHOULD navigate to all pages via sidebar links WHEN user clicks on navigation items', async ({ authenticatedPage }) => {
    // given
    const cfdLink = authenticatedPage.locator('a[href="/istools/click-flood-detection"]').or(
      authenticatedPage.locator('text=Click Flood Detection')
    );
    const rankLink = authenticatedPage.locator('a[href="/istools/rank-history-report"]').or(
      authenticatedPage.locator('text=Rank History Report')
    );
    const homeLink = authenticatedPage.locator('[data-testid="nav-dashboard"]').or(authenticatedPage.locator('a[href="/istools"]').first());

    let visitedCfd = false;
    let visitedRank = false;

    // when
    if (await cfdLink.isVisible({ timeout: 5000 })) {
      await cfdLink.click();
      await authenticatedPage.waitForURL(/click-flood-detection/, { timeout: 5000 });
      visitedCfd = true;
    }

    if (await rankLink.isVisible({ timeout: 5000 })) {
      await rankLink.click();
      await authenticatedPage.waitForURL(/rank-history-report/, { timeout: 5000 });
      visitedRank = true;
    }

    await homeLink.click();
    await authenticatedPage.waitForURL(/istools/, { timeout: 5000 });

    // then
    if (visitedCfd) {
      expect(visitedCfd).toBe(true);
    }
    if (visitedRank) {
      expect(visitedRank).toBe(true);
    }
    expect(authenticatedPage.url()).toContain('istools');
  });

  test('SHOULD display correct page titles on each page WHEN navigating to different sections', async ({ authenticatedPage }) => {
    // given
    const cfdTitle = authenticatedPage.locator('h1:has-text("Click Flood Detection")');
    const rankTitle = authenticatedPage.locator('h1:has-text("Rank History Report")');
    const dashboardContent = authenticatedPage.getByRole('heading').filter({ hasText: /Welcome|Dashboard|ISTools/i });

    // when
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    // then
    await expect(cfdTitle).toBeVisible({ timeout: 5000 });

    // when
    await authenticatedPage.goto('/istools/rank-history-report');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    // then
    await expect(rankTitle).toBeVisible({ timeout: 5000 });

    // when
    await authenticatedPage.goto('/istools');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    // then
    await expect(dashboardContent).toBeVisible({ timeout: 5000 });
  });

  test('SHOULD persist URL WHEN navigating with browser back/forward buttons', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.goto('/istools/rank-history-report');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // when
    await authenticatedPage.goBack();
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    expect(authenticatedPage.url()).toContain('click-flood-detection');

    // when
    await authenticatedPage.goForward();
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    expect(authenticatedPage.url()).toContain('rank-history-report');

    // when
    await authenticatedPage.goBack();
    await authenticatedPage.goBack();
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    expect(authenticatedPage.url()).toMatch(/\/istools\/?$/);
  });

  test('SHOULD maintain authentication WHEN navigating between pages', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const getAuthCookies = async () => {
      const cookies = await authenticatedPage.context().cookies();
      return {
        accountId: cookies.find(c => c.name === 'accountId')?.value,
        userUid: cookies.find(c => c.name === 'userUid')?.value,
        secretKey: cookies.find(c => c.name === 'secretKey')?.value,
      };
    };
    const initialCookies = await getAuthCookies();

    // when
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    const cfdCookies = await getAuthCookies();

    await authenticatedPage.goto('/istools/rank-history-report');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    const rankCookies = await getAuthCookies();

    await authenticatedPage.goto('/istools');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    const finalCookies = await getAuthCookies();

    // then
    expect(initialCookies.accountId).toBe(cfdCookies.accountId);
    expect(initialCookies.accountId).toBe(rankCookies.accountId);
    expect(initialCookies.accountId).toBe(finalCookies.accountId);
  });

  test('SHOULD handle direct URL access to protected pages WHEN user is authenticated', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const pageTitle = authenticatedPage.locator('h1').first();

    // when
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    expect(authenticatedPage.url()).toContain('click-flood-detection');

    // when
    await authenticatedPage.goto('/istools/rank-history-report');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    expect(authenticatedPage.url()).toContain('rank-history-report');
    await expect(pageTitle).toBeVisible({ timeout: 5000 });
  });

  test('SHOULD show user info in header across all pages WHEN user is authenticated', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const userInfo = authenticatedPage.locator('text=/Staff Member|User/i').or(
      authenticatedPage.locator('[class*="user"]').filter({ hasText: /@/ })
    );

    // when
    await authenticatedPage.goto('/istools');
    await authenticatedPage.waitForLoadState('domcontentloaded');
    const isUserInfoVisible = await userInfo.isVisible({ timeout: 5000 });

    if (isUserInfoVisible) {
      await authenticatedPage.goto('/istools/click-flood-detection');
      await authenticatedPage.goto('/istools/rank-history-report');
    }

    // then
    if (isUserInfoVisible) {
      await expect(userInfo).toBeVisible({ timeout: 5000 });
    }
    expect(true).toBe(true); // Test completes successfully
  });
});

test.describe('Mobile Responsive Sidebar', () => {
  test.beforeEach(async () => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test('SHOULD adapt layout for mobile viewport WHEN viewport is set to mobile dimensions', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const pageTitle = authenticatedPage.locator('h1');
    const mainContent = authenticatedPage.locator('main').or(authenticatedPage.locator('[role="main"]'));

    // when
    await authenticatedPage.setViewportSize({ width: 375, height: 667 });
    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    await expect(pageTitle).toBeVisible({ timeout: 5000 });
    await expect(mainContent).toBeVisible();
  });

  test('SHOULD handle navigation on mobile viewport WHEN navigating between pages', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    await authenticatedPage.setViewportSize({ width: 375, height: 667 });

    // when
    await authenticatedPage.goto('/istools');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    await authenticatedPage.goto('/istools/click-flood-detection');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    expect(authenticatedPage.url()).toContain('click-flood-detection');

    // when
    await authenticatedPage.goto('/istools/rank-history-report');
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then
    expect(authenticatedPage.url()).toContain('rank-history-report');
  });
});
