import { expect, test } from '../fixtures/auth.fixture';
import { SignInPage } from '../pages/sign-in.page';
import { CFDPage } from '../pages/cfd.page';
import { RankHistoryPage } from '../pages/rank-history.page';
import { RankHistoryFilterPage } from '../pages/rank-history-filter.page';
import { getTestCredentials, hasTestCredentials } from '../helpers/auth.helper';
import { mockGetCampaignsApi } from '../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';

/**
 * User Journeys Feature Test Suite
 * End-to-end user journey testing
 *
 * Tests complete end-to-end user flows covering:
 * - Sign in → Navigate → Perform actions → Sign out
 * - Multiple feature interactions in single session
 * - Session persistence across navigations
 * - Error recovery and resilience
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('Complete User Journey Tests', () => {
  test('SHOULD complete full CFD workflow: Sign in → View rules → Navigate → Sign out  ', async ({
    // given
    // No setup required

    // when
    page

    // then
    // Add assertions here
  }) => {
    test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

    const signInPage = new SignInPage(page);
    const cfdPage = new CFDPage(page);

    // Step 1: Sign in
    await signInPage.goto();
    const credentials = getTestCredentials();
    await signInPage.signIn(credentials.userId, credentials.password);
    await signInPage.waitForSignInSuccess();

    // Step 2: Navigate to CFD page
    await page.goto('/istools/click-flood-detection');
    await cfdPage.waitForLoad();

    // Step 3: Verify page loaded with data
    await expect(cfdPage.pageTitle).toBeVisible();
    const ruleCount = await cfdPage.getRuleCount();
    expect(ruleCount).toBeGreaterThanOrEqual(0);

    // Step 4: Navigate back to dashboard
    await page.goto('/istools');
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/istools');

    // Step 5: Sign out
    const signOutButton = page.locator('button:has-text("Sign Out")').or(page.locator('[data-testid="sign-out-button"]'));
    if (await signOutButton.isVisible({ timeout: 3000 })) {
      await signOutButton.click();
      await page.waitForURL(/sign-in/, { timeout: 5000 });
    }

    // Step 6: Verify redirected to sign-in
    expect(page.url()).toContain('/sign-in');
  });

  test('SHOULD complete full Rank History workflow: Sign in → Search → View results → Export → Sign out  ', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');

    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const filterPage = new RankHistoryFilterPage(authenticatedPage);

    // Mock campaigns API for campaign selection
    await mockGetCampaignsApi(authenticatedPage);

    // Step 1: Navigate to Rank History (already authenticated via fixture)
    await rankHistoryPage.goto();
    await rankHistoryPage.waitForLoad();

    // Step 2: Perform search
    await filterPage.selectCampaign('test', true);
    // Wait for campaign selection to complete and search button to be enabled
    await filterPage.waitForSearchEnabled(10000);
    await filterPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // Step 3: Verify results or error
    const hasResults = await rankHistoryPage.hasResults();
    const hasError = await rankHistoryPage.isErrorShown();
    expect(hasResults || hasError).toBeTruthy();

    // Step 4: Navigate away and back
    await authenticatedPage.goto('/istools');
    await authenticatedPage.goto('/istools/rank-history-report');
    await rankHistoryPage.waitForLoad();

    // Step 5: Sign out
    const signOutButton = authenticatedPage.locator('button:has-text("Sign Out")');
    if (await signOutButton.isVisible({ timeout: 3000 })) {
      await signOutButton.click();
      await authenticatedPage.waitForURL(/sign-in/, { timeout: 5000 });
    }
  });

  test('SHOULD handle failed authentication and successful retry  ', async ({
    // given
    // No setup required

    // when
    page

    // then
    // Add assertions here
  }) => {
    test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

    const signInPage = new SignInPage(page);

    // Step 1: Try invalid credentials
    await signInPage.goto();
    await signInPage.signIn('invalid@example.com', 'wrongpassword');
    await page.waitForTimeout(3000);

    // Step 2: Should still be on sign-in page
    expect(page.url()).toContain('/sign-in');

    // Step 3: Try with valid credentials
    const credentials = getTestCredentials();
    await signInPage.signIn(credentials.userId, credentials.password);
    await signInPage.waitForSignInSuccess();

    // Step 4: Should be redirected to istools
    expect(page.url()).toContain('/istools');
  });

  test('SHOULD preserve returnUrl through failed and successful sign-in attempts  ', async ({
    // given
    // No setup required

    // when
    page

    // then
    // Add assertions here
  }) => {
    test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

    const signInPage = new SignInPage(page);
    const returnUrl = '/istools/click-flood-detection';

    // Step 1: Try to access protected page (not authenticated)
    await page.goto(returnUrl);
    await page.waitForURL(/sign-in/, { timeout: 5000 });

    // Step 2: Verify returnUrl is preserved
    expect(page.url()).toContain('returnUrl');

    // Step 3: Try invalid credentials first
    await signInPage.signIn('invalid@test.com', 'wrong');
    await page.waitForTimeout(2000);

    // Step 4: returnUrl should still be in URL
    expect(page.url()).toContain('returnUrl');

    // Step 5: Sign in with valid credentials
    const credentials = getTestCredentials();
    await signInPage.signIn(credentials.userId, credentials.password);
    await signInPage.waitForSignInSuccess(returnUrl);

    // Step 6: Should be redirected to original returnUrl
    expect(page.url()).toContain(returnUrl);
  });

  test('SHOULD persist session across multiple page navigations  ', async ({
    // given
    // No setup required

    // when
    page

    // then
    // Add assertions here
  }) => {
    test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

    const signInPage = new SignInPage(page);

    // Step 1: Sign in
    await signInPage.goto();
    const credentials = getTestCredentials();
    await signInPage.signIn(credentials.userId, credentials.password);
    await signInPage.waitForSignInSuccess();

    const initialCookies = await signInPage.getAuthCookies();

    // Step 2: Navigate through multiple pages
    await page.goto('/istools');
    await page.waitForLoadState('domcontentloaded');

    await page.goto('/istools/click-flood-detection');
    await page.waitForLoadState('domcontentloaded');

    await page.goto('/istools/rank-history-report');
    await page.waitForLoadState('domcontentloaded');

    await page.goto('/istools');
    await page.waitForLoadState('domcontentloaded');

    // Step 3: Verify auth cookies persist
    const finalCookies = await signInPage.getAuthCookies();
    expect(finalCookies.accountId).toBe(initialCookies.accountId);
    expect(finalCookies.userUid).toBe(initialCookies.userUid);
    expect(finalCookies.secretKey).toBe(initialCookies.secretKey);

    // Step 4: Reload and verify still authenticated
    await page.reload();
    await page.waitForLoadState('domcontentloaded');
    expect(page.url()).toContain('/istools');
  });
});
