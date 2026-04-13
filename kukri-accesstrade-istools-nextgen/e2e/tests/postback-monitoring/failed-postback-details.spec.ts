/**
 * E2E Tests: Failed Postback Details Feature
 * 
 * Test Coverage:
 * - Opening failed postback details dialog
 * - Displaying all 4 required fields
 * - Pagination (10 items per page)
 * - Date range picker integration
 * - Row clickability based on failure rate
 * - Visual indicators (eye icon, hover state)
 * - Dialog close functionality
 * - No timestamps in display
 */

import { expect, test } from '../../fixtures/auth.fixture';
import { PostbackMonitoringPage } from '../../pages/postback-monitoring.page';
import * as fs from 'fs';
import * as path from 'path';
import { Page } from '@playwright/test';

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

// Mock data for testing
const mockPostbackSummaryWithFailures = {
  data: [
    {
      campaignId: 'CAMP-001',
      campaignName: 'Test Campaign 1',
      siteId: 'SITE-001',
      siteName: 'Test Site 1',
      successful: 850,
      failed: 150,
      failureRate: 15.0,
    },
    {
      campaignId: 'CAMP-002',
      campaignName: 'Test Campaign 2',
      siteId: 'SITE-002',
      siteName: 'Test Site 2',
      successful: 1000,
      failed: 0,
      failureRate: 0.0,
    },
  ],
};

const mockFailedPostbackDetails = {
  data: Array.from({ length: 25 }, (_, i) => ({
    conversionId: `CONV-${String(i + 1).padStart(10, '0')}`,
    postbackUrl: `https://example.com/postback?id=${i + 1}&token=abc123`,
    errorMessage: [
      'Connection timeout',
      'Invalid response',
      'Server error 500',
      'Network error',
      'DNS resolution failed',
    ][i % 5],
    retryCount: (i % 10) + 1,
  })),
};

async function mockPostbackApis(page: Page) {
  // Mock summary API
  await page.route('**/v2/staff/postback/summary*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockPostbackSummaryWithFailures),
    });
  });

  // Mock failed details API
  await page.route('**/v2/staff/postback/failed-details*', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockFailedPostbackDetails),
    });
  });
}

test.describe('Failed Postback Details Feature', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test.describe('Dialog Opening and Display', () => {
    test('SHOULD open dialog WHEN clicking on row with failure rate > 0%', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      // Perform search to load data
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();

      // when
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500); // Wait for dialog animation

      // then
      await expect(postbackPage.failedPostbackDialogTitle).toBeVisible();
      const isOpen = await postbackPage.isFailedPostbackDialogOpen();
      expect(isOpen).toBe(true);
    });

    test('SHOULD display eye icon on rows with failure rate > 0%', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();

      // when
      const hasEyeIcon = await postbackPage.hasEyeIconOnRow(0);

      // then
      expect(hasEyeIcon).toBe(true);
    });

    test('SHOULD display "Click to view" text on rows with failures', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();

      // when
      const hasClickText = await postbackPage.hasClickToViewText(0);

      // then
      expect(hasClickText).toBe(true);
    });

    test('SHOULD close dialog WHEN close button is clicked', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      await postbackPage.closeFailedPostbackDialog();
      await authenticatedPage.waitForTimeout(300);

      // then
      const isOpen = await postbackPage.isFailedPostbackDialogOpen();
      expect(isOpen).toBe(false);
    });
  });

  test.describe('Data Display Requirements', () => {
    test('SHOULD display all 4 required fields for each failed postback', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      const details = await postbackPage.getFailedPostbackDetails(0);

      // then
      expect(details).not.toBeNull();
      expect(details!.conversionId).toBeTruthy();
      expect(details!.postbackUrl).toMatch(/^https?:\/\//);
      expect(details!.errorMessage).toBeTruthy();
      expect(details!.retryCount).toBeTruthy();
    });

    test('SHOULD display conversion ID in correct format', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      const details = await postbackPage.getFailedPostbackDetails(0);

      // then
      expect(details!.conversionId).toMatch(/CONV-\d+/);
    });

    test('SHOULD NOT display timestamps', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      const dialogContent = await postbackPage.failedPostbackDialogContent.textContent();

      // then
      // Check for common timestamp patterns
      expect(dialogContent).not.toMatch(/\d{2}:\d{2}:\d{2}/); // HH:MM:SS
      expect(dialogContent).not.toMatch(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/); // ISO datetime
    });
  });

  test.describe('Pagination', () => {
    test('SHOULD display first 10 items on page 1', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      const count = await postbackPage.getFailedPostbackCount();

      // then
      expect(count).toBe(10);
    });

    test('SHOULD show correct page indicator', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      const pageText = await postbackPage.getCurrentPage();

      // then
      expect(pageText).toContain('Page 1 of 3'); // 25 items / 10 per page = 3 pages
    });

    test('SHOULD disable Previous button on first page', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      const isDisabled = await postbackPage.isPreviousButtonDisabled();

      // then
      expect(isDisabled).toBe(true);
    });

    test('SHOULD navigate to page 2 WHEN Next button is clicked', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);

      // when
      await postbackPage.clickNextPage();
      await authenticatedPage.waitForTimeout(300);

      // then
      const pageText = await postbackPage.getCurrentPage();
      expect(pageText).toContain('Page 2 of 3');
    });

    test('SHOULD navigate back to page 1 WHEN Previous button is clicked', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);
      
      await postbackPage.clickNextPage();
      await authenticatedPage.waitForTimeout(300);

      // when
      await postbackPage.clickPreviousPage();
      await authenticatedPage.waitForTimeout(300);

      // then
      const pageText = await postbackPage.getCurrentPage();
      expect(pageText).toContain('Page 1 of 3');
    });

    test('SHOULD disable Next button on last page', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);
      
      // Navigate to last page
      await postbackPage.clickNextPage();
      await authenticatedPage.waitForTimeout(300);
      await postbackPage.clickNextPage();
      await authenticatedPage.waitForTimeout(300);

      // when
      const isDisabled = await postbackPage.isNextButtonDisabled();

      // then
      expect(isDisabled).toBe(true);
    });
  });

  test.describe('Date Range Picker Integration', () => {
    test('SHOULD display date range picker instead of separate inputs', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      const dateRangeVisible = await postbackPage.dateRangePicker.isVisible();

      // then
      expect(dateRangeVisible).toBe(true);
    });

    test('SHOULD open date range popup WHEN picker is clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.openDateRangePicker();
      await authenticatedPage.waitForTimeout(300);

      // then
      await expect(authenticatedPage.getByText('Quick Select')).toBeVisible();
    });

    test('SHOULD select predefined range WHEN quick select option is clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('Last 7 Days');
      await authenticatedPage.waitForTimeout(300);

      // then
      const value = await postbackPage.getDateRangeValue();
      expect(value).toContain('~'); // Date range format: YYYY-MM-DD ~ YYYY-MM-DD
    });

    test('SHOULD have matching height with Site IDs input', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      const dateRangeButton = postbackPage.dateRangePickerButton;
      const siteIdsInput = postbackPage.siteIdsInput;
      
      const dateRangeHeight = await dateRangeButton.boundingBox();
      const siteIdsHeight = await siteIdsInput.boundingBox();

      // then
      expect(dateRangeHeight?.height).toBe(siteIdsHeight?.height);
    });
  });

  test.describe('User Journeys', () => {
    test('SHOULD complete full workflow: search → view details → navigate pages → close', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when - Search
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      
      // when - View details
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);
      
      // then - Dialog opens
      expect(await postbackPage.isFailedPostbackDialogOpen()).toBe(true);
      
      // when - Navigate to page 2
      await postbackPage.clickNextPage();
      await authenticatedPage.waitForTimeout(300);
      
      // then - Page 2 displayed
      expect(await postbackPage.getCurrentPage()).toContain('Page 2');
      
      // when - Close dialog
      await postbackPage.closeFailedPostbackDialog();
      await authenticatedPage.waitForTimeout(300);
      
      // then - Dialog closed
      expect(await postbackPage.isFailedPostbackDialogOpen()).toBe(false);
    });

    test('SHOULD reload data WHEN reopening dialog after changing date range', async ({ authenticatedPage }) => {
      // given
      await mockPostbackApis(authenticatedPage);
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.search('2026-03-01', '2026-03-31', '1,2');
      await postbackPage.waitForSearchComplete();
      
      // Open dialog first time
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);
      const firstDetails = await postbackPage.getFailedPostbackDetails(0);
      await postbackPage.closeFailedPostbackDialog();
      await authenticatedPage.waitForTimeout(300);

      // when - Change date range and reopen
      await postbackPage.selectPredefinedRange('Last 7 Days');
      await authenticatedPage.waitForTimeout(300);
      await postbackPage.clickSearch();
      await postbackPage.waitForSearchComplete();
      await postbackPage.clickFailedPostbackRowByFailureRate();
      await authenticatedPage.waitForTimeout(500);
      
      // then - Dialog reopens with data
      expect(await postbackPage.isFailedPostbackDialogOpen()).toBe(true);
      const secondDetails = await postbackPage.getFailedPostbackDetails(0);
      expect(secondDetails).not.toBeNull();
    });
  });
});
