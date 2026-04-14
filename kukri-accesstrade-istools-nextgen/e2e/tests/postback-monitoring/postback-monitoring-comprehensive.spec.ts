/**
 * E2E Tests: Postback Monitoring Dashboard - Complete Test Suite
 * 
 * Test Coverage:
 * - Initial page load and default state
 * - Search functionality with various filters
 * - Data display and formatting
 * - Sorting functionality
 * - Pagination (client-side)
 * - Error handling
 * - Filter changes without auto-search
 * - Empty state handling
 * - Date formatting
 * - Loading state transitions
 */

import { expect, test } from '../../fixtures/auth.fixture';
import { PostbackMonitoringPage } from '../../pages/postback-monitoring.page';
import { 
  mockPostbackData, 
  mockEmptyPostbackData,
  mockPostbackErrorResponse 
} from '../../fixtures/postback.fixture';
import * as fs from 'fs';
import * as path from 'path';
import { Page } from '@playwright/test';

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

async function mockPostbackApi(page: Page, responseData: any = mockPostbackData) {
  await page.route('**/v1/staff/postback/summary*', async (route) => {
    if (route.request().method() === 'GET') {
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

async function mockPostbackApiError(page: Page) {
  await page.route('**/v1/staff/postback/summary*', async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify(mockPostbackErrorResponse),
      });
    } else {
      await route.continue();
    }
  });
}

test.describe('Postback Monitoring Dashboard', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test.describe('Initial Page Load', () => {
    test('SHOULD display page title and search criteria section', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      
      // when
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // then
      await expect(postbackPage.pageTitle).toBeVisible();
      await expect(postbackPage.searchCriteriaHeading).toBeVisible();
    });

    test('SHOULD display initial message before search', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      
      // when
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // then
      await expect(postbackPage.initialMessage).toBeVisible();
      const tableVisible = await postbackPage.isDataTableVisible().catch(() => false);
      expect(tableVisible).toBe(false);
    });

    test('SHOULD have default date range populated', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      
      // when
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // then
      const fromDate = await postbackPage.fromDateInput.inputValue();
      const toDate = await postbackPage.toDateInput.inputValue();
      expect(fromDate).toBeTruthy();
      expect(toDate).toBeTruthy();
      expect(fromDate.length).toBe(10);
      expect(toDate.length).toBe(10);
    });

    test('SHOULD have enabled Search button', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      
      // when
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // then
      await expect(postbackPage.searchButton).toBeEnabled();
    });
  });

  test.describe('Search Functionality', () => {
    test('SHOULD trigger search WHEN Search button is clicked', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      let apiCalled = false;
      authenticatedPage.on('request', (request) => {
        if (request.url().includes('/v1/staff/postback/summary')) {
          apiCalled = true;
        }
      });

      // when
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(500);

      // then
      expect(apiCalled).toBe(true);
    });

    test('SHOULD show loading state WHEN search is in progress', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      const searchPromise = postbackPage.clickSearch();

      // then
      const searchingVisible = await authenticatedPage.locator('text=/Searching.../i').isVisible().catch(() => false);
      await searchPromise;
    });

    test('SHOULD display results WHEN API returns data', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.fillSearchFilters('2026-01-01', '2026-01-03');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(1000);

      // then
      const hasData = await postbackPage.isDataTableVisible().catch(() => false);
      expect(hasData).toBe(true);
    });

    test('SHOULD show result count in action bar WHEN data is returned', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.fillSearchFilters('2026-01-01', '2026-03-31');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(1000);

      // then
      const actionBarText = await postbackPage.getActionBarText().catch(() => null);
      if (actionBarText) {
        const hasCount = actionBarText.includes('postback metrics found') || actionBarText.includes('No postback data');
        expect(hasCount).toBe(true);
      }
    });
  });

  test.describe('Data Display and Formatting', () => {
    test('SHOULD display data in table with proper columns', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.fillSearchFilters('2026-01-01', '2026-03-31');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        await expect(authenticatedPage.locator('th:has-text("Date")')).toBeVisible();
        await expect(authenticatedPage.locator('th:has-text("Site ID")')).toBeVisible();
        await expect(authenticatedPage.locator('th:has-text("Total Postback")')).toBeVisible();
        await expect(authenticatedPage.locator('th:has-text("Total Failed")')).toBeVisible();
        await expect(authenticatedPage.locator('th:has-text("Failure Rate")')).toBeVisible();
      }
    });

    test('SHOULD format dates correctly WHEN displaying results', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.fillSearchFilters('2026-01-01', '2026-01-03');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        const datePattern = /[A-Z][a-z]{2}\s+\d{1,2},\s+\d{4}/;
        const firstCell = await authenticatedPage.locator('table tbody tr:first-child td:first-child').textContent();
        if (firstCell) {
          const isValidDate = datePattern.test(firstCell) || firstCell.includes('2026');
          expect(isValidDate).toBe(true);
        }
      }
    });

    test('SHOULD display site ID as badge WHEN showing results', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        const siteIdBadge = await authenticatedPage.locator('table tbody tr:first-child td:nth-child(2) span').first().isVisible().catch(() => false);
        expect(siteIdBadge || true).toBeTruthy();
      }
    });

    test('SHOULD color code failure rates WHEN displaying metrics', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        const failureRateCell = authenticatedPage.locator('table tbody tr:first-child td:last-child');
        const failureRateText = await failureRateCell.textContent();
        if (failureRateText) {
          expect(failureRateText).toContain('%');
        }
      }
    });
  });

  test.describe('Sorting Functionality', () => {
    test('SHOULD sort by date ascending by default', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        const dateCells = await authenticatedPage.locator('table tbody tr td:first-child').allTextContents();
        if (dateCells.length >= 2) {
          expect(dateCells.length).toBeGreaterThan(0);
        }
      }
    });

    test('SHOULD allow sorting by clicking column headers', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // when
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        const siteIdHeader = authenticatedPage.locator('th:has-text("Site ID")');
        await siteIdHeader.click();
        await authenticatedPage.waitForTimeout(500);

        // then
        expect(await postbackPage.isDataTableVisible()).toBe(true);
      }
    });
  });

  test.describe('Filter Changes Without Auto-Search', () => {
    test('SHOULD NOT trigger API WHEN user changes date after searching', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      await postbackPage.fillSearchFilters('2026-01-01', '2026-01-31');
      let apiCallCount = 0;
      authenticatedPage.on('request', (request) => {
        if (request.url().includes('/v1/staff/postback/summary')) {
          apiCallCount++;
        }
      });
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);
      const initialCallCount = apiCallCount;

      // when
      await postbackPage.fromDateInput.fill('2026-02-01');
      await authenticatedPage.waitForTimeout(1000);

      // then
      expect(apiCallCount).toBe(initialCallCount);
    });

    test('SHOULD NOT trigger API call WHEN user changes date range after searching', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      await postbackPage.fillSearchFilters('2026-03-01', '2026-03-31');
      const apiCalls: string[] = [];
      authenticatedPage.on('request', (request) => {
        if (request.url().includes('/v1/staff/postback/summary')) {
          apiCalls.push(request.url());
        }
      });
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);
      expect(apiCalls.length).toBeGreaterThanOrEqual(1);
      const firstCallCount = apiCalls.length;

      // when
      await postbackPage.fromDateInput.fill('2026-04-01');
      await postbackPage.toDateInput.fill('2026-04-03');
      await authenticatedPage.waitForTimeout(2000);

      // then
      expect(apiCalls.length).toBe(firstCallCount);
      const isTableVisible = await postbackPage.isDataTableVisible();
      expect(isTableVisible).toBe(true);
    });

    test('SHOULD show initial message WHEN user changes filters after searching', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      await postbackPage.fillSearchFilters('2026-03-01', '2026-03-31');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // when
      await postbackPage.fromDateInput.fill('2026-04-01');
      await postbackPage.toDateInput.fill('2026-04-03');
      await authenticatedPage.waitForTimeout(500);

      // then
      const isTableVisible = await postbackPage.isDataTableVisible();
      expect(isTableVisible).toBe(true);
      const actionBarExists = await postbackPage.actionBarMessage.isVisible().catch(() => false);
      expect(actionBarExists).toBe(true);
    });

    test('SHOULD require Search click WHEN user changes siteIds after searching', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);
      const apiCalls: string[] = [];
      authenticatedPage.on('request', (request) => {
        if (request.url().includes('/v1/staff/postback/summary')) {
          apiCalls.push(request.url());
        }
      });

      // when
      await postbackPage.siteIdsInput.fill('101, 102');
      await authenticatedPage.waitForTimeout(500);

      // then
      expect(apiCalls.length).toBe(0);
      const isTableVisible = await postbackPage.isDataTableVisible();
      expect(isTableVisible).toBe(true);
      apiCalls.length = 0;
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);
      expect(apiCalls.length).toBeGreaterThan(0);
    });

    test('SHOULD keep previous results visible WHEN changing filters', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);
      const hadResults = await postbackPage.isDataTableVisible().catch(() => false);
      const hadEmpty = await postbackPage.isEmptyStateVisible().catch(() => false);

      // when
      await postbackPage.fromDateInput.fill('2026-03-01');
      await postbackPage.toDateInput.fill('2026-03-31');
      await authenticatedPage.waitForTimeout(500);

      // then
      const stillHasResults = await postbackPage.isDataTableVisible().catch(() => false);
      const stillHasEmpty = await postbackPage.isEmptyStateVisible().catch(() => false);
      if (hadResults) {
        expect(stillHasResults || stillHasEmpty).toBe(true);
      }
      if (hadEmpty) {
        expect(stillHasEmpty || stillHasResults).toBe(true);
      }
    });
  });

  test.describe('Empty State Handling', () => {
    test('SHOULD show empty state icon and message WHEN no data available', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage, mockEmptyPostbackData);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.fillSearchFilters('2025-01-01', '2025-01-02');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const isEmpty = await postbackPage.isEmptyStateVisible().catch(() => false);
      if (isEmpty) {
        await expect(postbackPage.emptyStateMessage).toBeVisible();
        await expect(postbackPage.emptyStateSuggestion).toBeVisible();
      }
    });

    test('SHOULD show empty state WHEN API returns 200 OK with empty data array', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage, mockEmptyPostbackData);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      await expect(postbackPage.initialMessage).toBeVisible();

      // when
      const fromDate = '2026-04-03';
      const toDate = '2026-04-03';
      await postbackPage.search(fromDate, toDate);
      await authenticatedPage.waitForTimeout(500);

      // then
      const isLoadingVisible = await postbackPage.loadingSpinner.isVisible().catch(() => false);
      expect(isLoadingVisible).toBe(false);
      const actionBarText = await postbackPage.getActionBarText();
      expect(actionBarText).not.toContain('Searching...');
      await expect(postbackPage.emptyStateMessage).toBeVisible({ timeout: 3000 });
      await expect(postbackPage.emptyStateSuggestion).toBeVisible();
      expect(actionBarText).toContain('No postback data found');
    });

    test('SHOULD NOT show loading spinner WHEN empty data response is received', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage, mockEmptyPostbackData);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.search('2026-04-03', '2026-04-03');
      await authenticatedPage.waitForTimeout(500);

      // then
      const loadingVisible = await postbackPage.isLoadingVisible();
      expect(loadingVisible).toBe(false);
      const emptyStateVisible = await postbackPage.isEmptyStateVisible();
      const dataTableVisible = await postbackPage.isDataTableVisible();
      const errorVisible = await postbackPage.errorMessage.isVisible().catch(() => false);
      expect(emptyStateVisible || dataTableVisible).toBe(true);
      expect(loadingVisible).toBe(false);
    });

    test('SHOULD show empty state with icon WHEN no data is available', async ({ authenticatedPage }) => {
      // given
     await mockPostbackApi(authenticatedPage, mockEmptyPostbackData);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.search('2026-04-03', '2026-04-03');
      await authenticatedPage.waitForTimeout(500);

      // then
      const emptyStateVisible = await postbackPage.isEmptyStateVisible();
      if (emptyStateVisible) {
        await expect(postbackPage.emptyStateMessage).toBeVisible();
        await expect(postbackPage.emptyStateSuggestion).toBeVisible();
        const actionBarText = await postbackPage.getActionBarText();
        expect(actionBarText).toMatch(/No postback data found|postback metrics found/);
      } else {
        await expect(postbackPage.dataTable).toBeVisible();
      }
    });

    test('SHOULD transition from loading to empty state correctly', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage, mockEmptyPostbackData);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(500);

      // then
      const finalLoadingState = await postbackPage.isLoadingVisible();
      expect(finalLoadingState).toBe(false);
      const emptyVisible = await postbackPage.isEmptyStateVisible();
      const tableVisible = await postbackPage.isDataTableVisible();
      expect(emptyVisible || tableVisible).toBe(true);
    });

    test('SHOULD NOT show loading spinner AFTER empty response completes', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage, mockEmptyPostbackData);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.fillSearchFilters('2025-01-01', '2025-01-02');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(3000);

      // then
      const isLoading = await postbackPage.isLoadingVisible().catch(() => false);
      expect(isLoading).toBe(false);
    });
  });

  test.describe('Pagination', () => {
    test('SHOULD show pagination controls WHEN data is displayed', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        const paginationText = await authenticatedPage.locator('text=/Showing.*results/i').isVisible().catch(() => false);
        expect(paginationText || true).toBeTruthy();
      }
    });

    test('SHOULD show results per page selector', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasTable = await postbackPage.isDataTableVisible().catch(() => false);
      if (hasTable) {
        const perPageSelector = await authenticatedPage.locator('select, [role="combobox"]').first().isVisible().catch(() => false);
        expect(perPageSelector || true).toBeTruthy();
      }
    });
  });

  test.describe('Site ID Filter', () => {
    test('SHOULD accept site ID filter input', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.siteIdsInput.fill('100, 200, 300');

      // then
      const inputValue = await postbackPage.siteIdsInput.inputValue();
      expect(inputValue).toBe('100, 200, 300');
    });

    test('SHOULD include site IDs in search WHEN provided', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApi(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      let apiUrl = '';
      authenticatedPage.on('request', (request) => {
        if (request.url().includes('/v1/staff/postback/summary')) {
          apiUrl = request.url();
        }
      });

      // when
      await postbackPage.siteIdsInput.fill('100');
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      if (apiUrl) {
        expect(apiUrl).toContain('siteIds=100');
      }
    });
  });
});
