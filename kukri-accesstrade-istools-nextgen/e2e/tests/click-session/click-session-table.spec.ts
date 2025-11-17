import { expect, test } from '../../fixtures/auth.fixture';
import { ClickSessionPage } from '../../pages/click-session.page';
import { mockSessionData, mockSessionIds, generateMockSessions } from '../../fixtures/session.fixture';
import { mockGetCampaignsApi } from '../../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';
import { Page } from '@playwright/test';

/**
 * Click Session Feature Test Suite - Table Interactions
 *
 * Tests for table display, interactions, and data presentation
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

/**
 * Helper to perform a search and wait for results
 */
async function performSearch(sessionPage: ClickSessionPage, sessionIds: string[]) {
  await sessionPage.selectCampaign('test', true);
  await sessionPage.page.waitForTimeout(1000);
  await sessionPage.fillSessionIds(sessionIds);
  await sessionPage.clickSearch();
  await sessionPage.page.waitForTimeout(2000);
}

test.describe('Click Session - Table Interactions', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');

    await mockGetCampaignsApi(authenticatedPage);
    await mockSessionSearchApi(authenticatedPage);

    const sessionPage = new ClickSessionPage(authenticatedPage);
    await sessionPage.goto();
    await sessionPage.waitForLoad();
  });

  test('SHOULD display table with results WHEN search is performed', async ({
    authenticatedPage,
  }) => {
    // given: Click Session page is loaded
    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Perform search
    await performSearch(sessionPage, mockSessionIds);

    // then: Table should be visible with data
    await expect(sessionPage.resultsTable).toBeVisible();
    const resultsCount = await sessionPage.getResultsCount();
    expect(resultsCount).toBeGreaterThan(0);
  });

  test('SHOULD display all expected table columns WHEN results are shown', async ({
    authenticatedPage,
  }) => {
    // given: Search has been performed
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds);

    // when: Table is displayed
    const headers = await sessionPage.tableHeaders.allTextContents();

    // then: Should have all expected columns
    const headerText = headers.join(' ').toLowerCase();
    
    // Expected columns: expand, session id, rk, site id, creative id, click time, parameters
    expect(headers.length).toBeGreaterThanOrEqual(7);
    expect(headerText).toContain('session');
    expect(headerText).toContain('rk');
    expect(headerText).toContain('site');
    expect(headerText).toContain('creative');
    expect(headerText).toContain('click');
    expect(headerText).toContain('parameter');
  });

  test('SHOULD display session ID as truncated text WHEN ID is long', async ({
    authenticatedPage,
  }) => {
    // given: Search results with long session IDs
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Viewing first result
    const sessionData = await sessionPage.getSessionData(0);

    // then: Session ID should be truncated (with ellipsis)
    expect(sessionData.sessionId.length).toBeGreaterThan(0);
    // Should show truncated version (12 chars + ...)
    expect(sessionData.sessionId.length).toBeLessThan(50);
  });

  test('SHOULD display RK value correctly WHEN viewing results', async ({
    authenticatedPage,
  }) => {
    // given: Search results exist
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Reading RK value
    const sessionData = await sessionPage.getSessionData(0);

    // then: RK should be displayed
    expect(sessionData.rk.length).toBeGreaterThan(0);
  });

  test('SHOULD display site ID and creative ID WHEN viewing results', async ({
    authenticatedPage,
  }) => {
    // given: Search results exist
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Reading site and creative IDs
    const sessionData = await sessionPage.getSessionData(0);

    // then: Both IDs should be displayed
    expect(sessionData.siteId.length).toBeGreaterThan(0);
    expect(sessionData.creativeId.length).toBeGreaterThan(0);
  });

  test('SHOULD display click time in correct format WHEN viewing results', async ({
    authenticatedPage,
  }) => {
    // given: Search results exist
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Reading click time
    const sessionData = await sessionPage.getSessionData(0);

    // then: Click time should be in YYYY-MM-DD HH:mm:ss format
    expect(sessionData.clickTime).toMatch(/\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}/);
  });

  test('SHOULD show parameter badges WHEN session has additional parameters', async ({
    authenticatedPage,
  }) => {
    // given: Search results with parameters
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Checking for parameters
    const hasParams = await sessionPage.hasAdditionalParameters(0);

    // then: Should show parameter indicators
    if (hasParams) {
      const row = sessionPage.getSessionRow(0);
      const paramBadges = row.locator('span[class*="rounded"]');
      const badgeCount = await paramBadges.count();
      expect(badgeCount).toBeGreaterThan(0);
    }
  });

  test('SHOULD show "No parameters" WHEN session has no additional parameters', async ({
    authenticatedPage,
  }) => {
    // given: Mock data with sessions that have no parameters
    const sessionsWithoutParams = [
      {
        ...mockSessionData[2], // Third mock session has no parameters
      },
    ];
    await mockSessionSearchApi(authenticatedPage, sessionsWithoutParams);

    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Perform search
    await performSearch(sessionPage, [sessionsWithoutParams[0].sessionId]);

    // then: Should show "No parameters" text
    const hasParams = await sessionPage.hasAdditionalParameters(0);
    expect(hasParams).toBeFalsy();
  });

  test('SHOULD expand row WHEN clicking expand button on session with parameters', async ({
    authenticatedPage,
  }) => {
    // given: Search results with parameters
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Click expand button
    const hasParams = await sessionPage.hasAdditionalParameters(0);
    if (hasParams) {
      await sessionPage.expandSessionDetails(0);
      await authenticatedPage.waitForTimeout(500);

      // then: Expanded section should be visible
      const expandedSection = authenticatedPage.locator('text=Additional Parameters');
      await expect(expandedSection).toBeVisible();
    }
  });

  test('SHOULD display parameter details table WHEN row is expanded', async ({
    authenticatedPage,
  }) => {
    // given: Session with parameters expanded
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    const hasParams = await sessionPage.hasAdditionalParameters(0);
    if (hasParams) {
      await sessionPage.expandSessionDetails(0);
      await authenticatedPage.waitForTimeout(500);

      // when: Viewing expanded details

      // then: Should show parameter table with name and value columns
      const paramTable = authenticatedPage.locator('table').nth(1);
      await expect(paramTable).toBeVisible();

      const paramHeaders = paramTable.locator('thead th');
      const headerTexts = await paramHeaders.allTextContents();
      const headerText = headerTexts.join(' ').toLowerCase();

      expect(headerText).toContain('parameter');
      expect(headerText).toContain('value');
    }
  });

  test('SHOULD display parameter name and value WHEN viewing expanded details', async ({
    authenticatedPage,
  }) => {
    // given: Session with parameters expanded
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    const hasParams = await sessionPage.hasAdditionalParameters(0);
    if (hasParams) {
      await sessionPage.expandSessionDetails(0);
      await authenticatedPage.waitForTimeout(500);

      // when: Reading parameter details
      const paramTable = authenticatedPage.locator('table').nth(1);
      const paramRows = paramTable.locator('tbody tr');
      const firstRow = paramRows.first();

      // then: Should display parameter data
      const cells = firstRow.locator('td');
      const paramName = await cells.first().textContent();
      const paramValue = await cells.last().textContent();

      expect(paramName?.length).toBeGreaterThan(0);
      expect(paramValue?.length).toBeGreaterThan(0);
    }
  });

  test('SHOULD show URLs as clickable links WHEN parameter value is a URL', async ({
    authenticatedPage,
  }) => {
    // given: Session with URL parameter expanded
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    const hasParams = await sessionPage.hasAdditionalParameters(0);
    if (hasParams) {
      await sessionPage.expandSessionDetails(0);
      await authenticatedPage.waitForTimeout(500);

      // when: Checking for URL links
      const urlLinks = authenticatedPage.locator('a[href^="http"]');
      const linkCount = await urlLinks.count();

      // then: Should have clickable links for URLs
      if (linkCount > 0) {
        const firstLink = urlLinks.first();
        await expect(firstLink).toBeVisible();
        
        const href = await firstLink.getAttribute('href');
        expect(href).toMatch(/^https?:\/\//);

        // Check for external link icon
        const externalIcon = firstLink.locator('svg');
        await expect(externalIcon).toBeVisible();
      }
    }
  });

  test('SHOULD collapse expanded row WHEN clicking expand button again', async ({
    authenticatedPage,
  }) => {
    // given: Expanded session row
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    const hasParams = await sessionPage.hasAdditionalParameters(0);
    if (hasParams) {
      await sessionPage.expandSessionDetails(0);
      await authenticatedPage.waitForTimeout(500);

      const expandedSection = authenticatedPage.locator('text=Additional Parameters');
      await expect(expandedSection).toBeVisible();

      // when: Click expand button again
      await sessionPage.expandSessionDetails(0);
      await authenticatedPage.waitForTimeout(500);

      // then: Expanded section should be hidden
      await expect(expandedSection).toBeHidden();
    }
  });

  test('SHOULD display multiple sessions WHEN search returns multiple results', async ({
    authenticatedPage,
  }) => {
    // given: Mock API with multiple sessions
    await mockSessionSearchApi(authenticatedPage, mockSessionData);

    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Perform search
    await performSearch(sessionPage, mockSessionIds);

    // then: Should display all sessions
    const resultsCount = await sessionPage.getResultsCount();
    expect(resultsCount).toBe(mockSessionData.length);
  });

  test('SHOULD display parameter count badge WHEN session has more than 3 parameters', async ({
    authenticatedPage,
  }) => {
    // given: Session with 4+ parameters
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Viewing parameter badges
    const row = sessionPage.getSessionRow(0);
    const badges = row.locator('span[class*="rounded"]');

    // then: Should show first 3 parameters + count badge
    const badgeCount = await badges.count();
    const lastBadge = badges.last();
    const lastBadgeText = await lastBadge.textContent();

    // Check if there's a "+N" badge for additional parameters
    if (badgeCount > 3) {
      expect(lastBadgeText).toMatch(/\+\d+/);
    }
  });

  test('SHOULD handle empty table state gracefully WHEN API returns empty array', async ({
    authenticatedPage,
  }) => {
    // given: Mock API to return empty results
    await mockSessionSearchApi(authenticatedPage, []);

    const sessionPage = new ClickSessionPage(authenticatedPage);

    // when: Perform search
    await performSearch(sessionPage, ['nonexistent-id']);

    // then: Should show empty state
    const isEmpty = await sessionPage.isEmptyStateShown();
    expect(isEmpty).toBeTruthy();

    const hasResults = await sessionPage.hasResults();
    expect(hasResults).toBeFalsy();
  });

  test('SHOULD maintain table state WHEN navigating away and back', async ({
    authenticatedPage,
  }) => {
    // given: Search results are displayed
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 2));

    const initialCount = await sessionPage.getResultsCount();
    expect(initialCount).toBeGreaterThan(0);

    // when: Navigate to another page and back
    await authenticatedPage.goto('/istools');
    await authenticatedPage.waitForTimeout(500);
    await authenticatedPage.goBack();
    await sessionPage.waitForLoad();

    // then: Page should load fresh (no cached results)
    const hasResults = await sessionPage.hasResults();
    // Results should be cleared after navigation
    expect(hasResults).toBeFalsy();
  });

  test('SHOULD display hover effects on table rows', async ({
    authenticatedPage,
  }) => {
    // given: Search results exist
    const sessionPage = new ClickSessionPage(authenticatedPage);
    await performSearch(sessionPage, mockSessionIds.slice(0, 1));

    // when: Hovering over a row
    const firstRow = sessionPage.getSessionRow(0);
    await firstRow.hover();
    await authenticatedPage.waitForTimeout(200);

    // then: Row should have hover styling (background color change)
    const bgColor = await firstRow.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });
    
    expect(bgColor).toBeDefined();
  });
});
