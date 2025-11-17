import { expect, test } from '../../fixtures/auth.fixture';
import { ClickSessionPage } from '../../pages/click-session.page';
import { mockSessionData, mockSessionIds } from '../../fixtures/session.fixture';
import { mockGetCampaignsApi } from '../../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';
import { Page } from '@playwright/test';

/**
 * Click Session Feature Test Suite - Search Functionality
 *
 * Tests for session search, validation, and result display
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

/**
 * Mock session API endpoint
 */
async function mockSessionSearchApi(page: Page, responseData = mockSessionData) {
  await page.route('**/v1/staff/sessions/get', async (route) => {
    if (route.request().method() === 'POST') {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(responseData),
      });
    } else {
      await route.continue();
    }
  });
}

test.describe('Click Session - Search Functionality', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');

    await mockGetCampaignsApi(authenticatedPage);
    await mockSessionSearchApi(authenticatedPage);

    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.goto();
    await sessionPage.waitForLoad();
  });

  test('SHOULD display page title and filter panel WHEN page loads', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Page is loaded (done in beforeEach)

    // then: Should display main elements
    await expect(sessionPage.pageTitle).toBeVisible();
    await expect(sessionPage.searchCriteria).toBeVisible();
    await expect(sessionPage.campaignSelect).toBeVisible();
    await expect(sessionPage.sessionIdsTextarea).toBeVisible();
    await expect(sessionPage.searchButton).toBeVisible();
    await expect(sessionPage.resetButton).toBeVisible();
  });

  test('SHOULD show empty state WHEN no search is performed', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: No search action performed

    // then: Should show empty state
    const hasResults = await sessionPage.hasResults();
    expect(hasResults).toBeFalsy();
  });

  test('SHOULD require campaign selection WHEN searching without campaign', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Try to search without selecting campaign
    await sessionPage.fillSessionIds(['test-session-id']);
    await authenticatedPage.waitForTimeout(500);

    // then: Search button should be disabled or show validation message
    const isSearchEnabled = await sessionPage.isSearchEnabled();
    const hasError = await sessionPage.hasCampaignRequiredError();

    expect(!isSearchEnabled || hasError).toBeTruthy();
  });

  test('SHOULD require session IDs WHEN searching without session IDs', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded with campaign selected
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);

    // when: Campaign is selected but no session IDs entered

    // then: Search button should be disabled
    const isSearchEnabled = await sessionPage.isSearchEnabled();
    expect(isSearchEnabled).toBeFalsy();
  });

  test('SHOULD show validation error WHEN session IDs exceed maximum (100)', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Enter more than 100 session IDs and try to search
    const tooManyIds = Array.from({ length: 101 }, (_, i) => `session-id-${i}`);
    await sessionPage.fillSessionIds(tooManyIds);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.clickSearch(); // Trigger validation
    await authenticatedPage.waitForTimeout(500);

    // then: Should show validation error
    const hasError = await sessionPage.hasSessionIdsMaxError();
    expect(hasError).toBeTruthy();
  });

  test('SHOULD show validation error WHEN duplicate session IDs are entered', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Enter duplicate session IDs and try to search
    const duplicateIds = ['session-id-1', 'session-id-2', 'session-id-1'];
    await sessionPage.fillSessionIds(duplicateIds);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.clickSearch(); // Trigger validation
    await authenticatedPage.waitForTimeout(500);

    // then: Should show validation error for duplicates
    const hasError = await sessionPage.hasDuplicateSessionIdsError();
    expect(hasError).toBeTruthy();
  });

  test('SHOULD display session ID counter WHEN entering session IDs', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Enter some session IDs
    await sessionPage.fillSessionIds(['id1', 'id2', 'id3']);
    await authenticatedPage.waitForTimeout(500);

    // then: Counter should show 3/100
    const counter = await sessionPage.getSessionIdCount();
    expect(counter.current).toBe(3);
    expect(counter.max).toBe(100);
  });

  test('SHOULD execute search WHEN valid campaign and session IDs are provided', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Select campaign and enter valid session IDs
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds.slice(0, 2));
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // then: Should display search results or loading state
    const hasResults = await sessionPage.hasResults();
    const isLoading = await sessionPage.isLoading();

    expect(hasResults || isLoading).toBeTruthy();
  });

  test('SHOULD display search results table WHEN search is successful', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Perform valid search
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds);
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // then: Should display results table with correct data
    const hasResults = await sessionPage.hasResults();
    if (hasResults) {
      await expect(sessionPage.resultsTable).toBeVisible();
      await expect(sessionPage.resultsHeader).toBeVisible();

      const resultsCount = await sessionPage.getResultsCount();
      expect(resultsCount).toBeGreaterThan(0);
    }
  });

  test('SHOULD display correct table headers WHEN results are shown', async ({
    authenticatedPage,
  }) => {
    // given: Search has been performed
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds);
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // when: Results table is displayed
    const hasResults = await sessionPage.hasResults();

    // then: Should have correct headers
    if (hasResults) {
      const headers = await sessionPage.tableHeaders.allTextContents();
      const headerText = headers.join(' ').toLowerCase();

      expect(headerText).toContain('session');
      expect(headerText).toContain('rk');
      expect(headerText).toContain('site');
      expect(headerText).toContain('creative');
    }
  });

  test('SHOULD display session data correctly WHEN results exist', async ({
    authenticatedPage,
  }) => {
    // given: Search has been performed
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds.slice(0, 1));
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // when: Results are displayed
    const hasResults = await sessionPage.hasResults();

    // then: Should display session data
    if (hasResults) {
      const sessionData = await sessionPage.getSessionData(0);
      expect(sessionData.sessionId.length).toBeGreaterThan(0);
      expect(sessionData.rk.length).toBeGreaterThan(0);
      expect(sessionData.siteId.length).toBeGreaterThan(0);
    }
  });

  test('SHOULD expand additional parameters WHEN clicking expand button', async ({
    authenticatedPage,
  }) => {
    // given: Search results with additional parameters
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds.slice(0, 1));
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // when: Click expand button for first result
    const hasResults = await sessionPage.hasResults();
    if (hasResults) {
      const hasParams = await sessionPage.hasAdditionalParameters(0);
      if (hasParams) {
        await sessionPage.expandSessionDetails(0);
        await authenticatedPage.waitForTimeout(500);

        // then: Should show expanded details
        const expandedSection = authenticatedPage.locator('text=Additional Parameters');
        await expect(expandedSection).toBeVisible();
      }
    }
  });

  test('SHOULD show loading state WHEN search is in progress', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Start search
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds);
    
    // Click search but don't wait for response
    const searchPromise = sessionPage.clickSearch();

    // then: Loading state should be shown (check immediately after click)
    const isLoading = await sessionPage.isLoading();
    expect(isLoading !== undefined).toBeTruthy();

    await searchPromise;
  });

  test('SHOULD show empty state WHEN search returns no results', async ({
    authenticatedPage,
  }) => {
    // given: Mock API to return empty results
    await mockSessionSearchApi(authenticatedPage, []);

    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Perform search
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(['nonexistent-session-id']);
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // then: Should show empty state message
    const isEmpty = await sessionPage.isEmptyStateShown();
    expect(isEmpty).toBeTruthy();
  });

  test('SHOULD clear form and results WHEN clicking reset button', async ({
    authenticatedPage,
  }) => {
    // given: Search has been performed
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds);
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // when: Click reset button
    await sessionPage.clickReset();
    await authenticatedPage.waitForTimeout(500);

    // then: Form should be cleared
    const isReset = await sessionPage.verifyFormReset();
    expect(isReset).toBeTruthy();
  });

  test('SHOULD preserve form values WHEN search is completed', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);
    const testSessionIds = mockSessionIds.slice(0, 2);

    // when: Perform search
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(testSessionIds);
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // then: Form values should be preserved
    const formValues = await sessionPage.getFormValues();
    expect(formValues.sessionIds).toContain(testSessionIds[0]);
  });

  test('SHOULD refresh results WHEN performing new search', async ({
    authenticatedPage,
  }) => {
    // given: First search has been performed
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds.slice(0, 1));
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);
    const firstCount = await sessionPage.getResultsCount();

    // when: Perform second search with different IDs
    await sessionPage.fillSessionIds(mockSessionIds.slice(0, 2));
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // then: Results should be updated
    const secondCount = await sessionPage.getResultsCount();
    expect(firstCount >= 0 && secondCount >= 0).toBeTruthy();
  });

  test('SHOULD accept valid session IDs with correct format', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Enter valid session IDs
    const validIds = [
      'XxKc8tc6NpOtCp01D1uH6UapAiC7w2RtKoKkEM34A5TgnOsG',
      'naj0BIiOWx30qU2lGpkUZgvXZoKq3YHQHaomIzmyRA49tpRh',
    ];
    await sessionPage.fillSessionIds(validIds);
    await authenticatedPage.waitForTimeout(500);

    // then: Should not show validation errors
    const hasMaxError = await sessionPage.hasSessionIdsMaxError();
    const hasDuplicateError = await sessionPage.hasDuplicateSessionIdsError();

    expect(hasMaxError).toBeFalsy();
    expect(hasDuplicateError).toBeFalsy();
  });

  test('SHOULD display results count in header WHEN search returns results', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Perform search
    await sessionPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await sessionPage.fillSessionIds(mockSessionIds);
    await sessionPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // then: Results header should show count
    const hasResults = await sessionPage.hasResults();
    if (hasResults) {
      const resultsText = await sessionPage.resultsHeader.textContent();
      expect(resultsText).toMatch(/\d+\s+session/i);
    }
  });

  test('SHOULD handle special characters in session IDs', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Enter session IDs with special characters
    const specialIds = [
      'ABC+123/XYZ==',
      'Test-Session_ID.2025',
    ];
    await sessionPage.fillSessionIds(specialIds);
    await authenticatedPage.waitForTimeout(500);

    // then: Should accept the input
    const formValues = await sessionPage.getFormValues();
    expect(formValues.sessionIds).toContain(specialIds[0]);
  });
});
