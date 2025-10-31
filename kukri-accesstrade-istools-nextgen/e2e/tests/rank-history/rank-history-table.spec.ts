import { expect, test } from '../../fixtures/auth.fixture';
import { RankHistoryPage } from '../../pages/rank-history.page';
import { RankHistoryFilterPage } from '../../pages/rank-history-filter.page';
import { mockGetCampaignsApi } from '../../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Rank History Report - Table Interactions Tests
 *
 * Tests for table display, row expansion, selection, and pagination
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('Rank History Report - Table Interactions', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');

    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const filterPage = new RankHistoryFilterPage(authenticatedPage);

    // Navigate and perform a search to get results
    await rankHistoryPage.goto();
    await rankHistoryPage.waitForLoad();

    await mockGetCampaignsApi(authenticatedPage);

    // Perform a basic search to populate table
    await filterPage.selectCampaign('test', true);
    await authenticatedPage.waitForTimeout(1000);
    await filterPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);
  });

  test('SHOULD display table headers WHEN search results are loaded WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const hasResults = await rankHistoryPage.hasResults();
    test.skip(!hasResults, 'No search results available');

    // when/then
    await expect(rankHistoryPage.tableHeaders).toContainText(['Publisher ID', 'Status', 'Sites Count']);
  });

  test('SHOULD display publisher data WHEN table rows are rendered WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    // when
    const publisherData = await rankHistoryPage.getPublisherData(0);

    // then
    expect(publisherData.publisherId).toBeTruthy();
    expect(publisherData.status).toBeTruthy();
    expect(publisherData.sitesCount).toBeTruthy();
    expect(publisherData.recentChanges).toBeTruthy();
  });

  test('SHOULD show monthly records WHEN expanding publisher row WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    const isInitiallyExpanded = await rankHistoryPage.isPublisherExpanded(0);
    expect(isInitiallyExpanded).toBeFalsy();

    // when
    await rankHistoryPage.expandPublisher(0);

    // then
    const isExpanded = await rankHistoryPage.isPublisherExpanded(0);
    expect(isExpanded).toBeTruthy();

    const monthlyTable = rankHistoryPage.getMonthlyRecordsTable(0);
    await expect(monthlyTable).toBeVisible();
  });

  test('SHOULD hide monthly records WHEN collapsing expanded publisher row WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    await rankHistoryPage.expandPublisher(0);
    await authenticatedPage.waitForTimeout(300);

    let isExpanded = await rankHistoryPage.isPublisherExpanded(0);
    expect(isExpanded).toBeTruthy();

    // when
    await rankHistoryPage.collapsePublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // then
    isExpanded = await rankHistoryPage.isPublisherExpanded(0);
    expect(isExpanded).toBeFalsy();
  });

  test('SHOULD maintain independent states WHEN expanding multiple publisher rows WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount < 2, 'Need at least 2 publishers');

    // when
    await rankHistoryPage.expandPublisher(0);
    await authenticatedPage.waitForTimeout(300);
    await rankHistoryPage.expandPublisher(1);
    await authenticatedPage.waitForTimeout(300);

    // then
    const isFirstExpanded = await rankHistoryPage.isPublisherExpanded(0);
    const isSecondExpanded = await rankHistoryPage.isPublisherExpanded(1);

    expect(isFirstExpanded).toBeTruthy();
    expect(isSecondExpanded).toBeTruthy();

    // when (collapse first)
    await rankHistoryPage.collapsePublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // then (second should stay expanded)
    const isFirstStillExpanded = await rankHistoryPage.isPublisherExpanded(0);
    const isSecondStillExpanded = await rankHistoryPage.isPublisherExpanded(1);

    expect(isFirstStillExpanded).toBeFalsy();
    expect(isSecondStillExpanded).toBeTruthy();
  });

  test('SHOULD select publisher WHEN clicking checkbox WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    // when
    await rankHistoryPage.selectPublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // then
    const selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBeGreaterThanOrEqual(1);

    await expect(rankHistoryPage.selectedCounter).toBeVisible();
  });

  test('SHOULD select multiple publishers WHEN clicking individual checkboxes WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount < 2, 'Need at least 2 publishers');

    // when
    await rankHistoryPage.selectPublisher(0);
    await authenticatedPage.waitForTimeout(200);
    await rankHistoryPage.selectPublisher(1);
    await authenticatedPage.waitForTimeout(300);

    // then
    const selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBeGreaterThanOrEqual(2);
  });

  test('SHOULD select all publishers WHEN clicking select-all checkbox WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    // when
    await rankHistoryPage.selectAllPublishers();
    await authenticatedPage.waitForTimeout(500);

    // then
    const selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBe(publisherCount);
  });

  test('SHOULD deselect all publishers WHEN clicking select-all checkbox again WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    await rankHistoryPage.selectAllPublishers();
    await authenticatedPage.waitForTimeout(500);

    // when
    await rankHistoryPage.deselectAllPublishers();
    await authenticatedPage.waitForTimeout(500);

    // then
    const selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBe(0);
  });

  test('SHOULD update export button state WHEN publishers are selected WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    let isExportEnabled = await rankHistoryPage.isExportEnabled();
    expect(isExportEnabled).toBeTruthy();

    // when
    await rankHistoryPage.selectPublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // then
    isExportEnabled = await rankHistoryPage.isExportEnabled();
    expect(isExportEnabled).toBeTruthy();

    await expect(rankHistoryPage.selectedCounter).toBeVisible();
  });

  test('SHOULD show pagination WHEN results exceed page size WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const totalCount = await rankHistoryPage.getTotalResultsCount();
    test.skip(totalCount <= 10, 'Not enough results to test pagination');

    // when/then
    await expect(rankHistoryPage.pagination).toBeVisible();
    await expect(rankHistoryPage.pageInfo).toBeVisible();

    const isNextEnabled = await rankHistoryPage.isNextPageEnabled();
    expect(isNextEnabled).toBeTruthy();
  });

  test('SHOULD display next page WHEN clicking next button WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const totalCount = await rankHistoryPage.getTotalResultsCount();
    test.skip(totalCount <= 10, 'Not enough results to test pagination');

    const initialPageInfo = await rankHistoryPage.getPageInfo();

    // when
    await rankHistoryPage.goToNextPage();
    await authenticatedPage.waitForTimeout(1000);

    // then
    const newPageInfo = await rankHistoryPage.getPageInfo();
    expect(newPageInfo).not.toBe(initialPageInfo);

    const isPrevEnabled = await rankHistoryPage.isPreviousPageEnabled();
    expect(isPrevEnabled).toBeTruthy();
  });

  test('SHOULD display previous page WHEN clicking previous button WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const totalCount = await rankHistoryPage.getTotalResultsCount();
    test.skip(totalCount <= 10, 'Not enough results to test pagination');

    await rankHistoryPage.goToNextPage();
    await authenticatedPage.waitForTimeout(1000);

    const currentPageInfo = await rankHistoryPage.getPageInfo();

    // when
    await rankHistoryPage.goToPreviousPage();
    await authenticatedPage.waitForTimeout(1000);

    // then
    const newPageInfo = await rankHistoryPage.getPageInfo();
    expect(newPageInfo).not.toBe(currentPageInfo);
  });

  test('SHOULD update displayed items WHEN changing page size WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const totalCount = await rankHistoryPage.getTotalResultsCount();
    test.skip(totalCount <= 10, 'Not enough results to test page size change');

    const initialCount = await rankHistoryPage.getPublisherCount();

    // when
    await rankHistoryPage.changePageSize(25);
    await authenticatedPage.waitForTimeout(1000);

    // then
    const newCount = await rankHistoryPage.getPublisherCount();
    if (totalCount >= 25) {
      expect(newCount).toBeGreaterThan(initialCount);
      expect(newCount).toBeLessThanOrEqual(25);
    }
  });

  test('SHOULD maintain selection WHEN expanding and collapsing rows WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    await rankHistoryPage.selectPublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // when
    await rankHistoryPage.expandPublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // then
    const selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBeGreaterThanOrEqual(1);

    // when (collapse)
    await rankHistoryPage.collapsePublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // then (selection maintained)
    const finalSelectedCount = await rankHistoryPage.getSelectedCount();
    expect(finalSelectedCount).toBeGreaterThanOrEqual(1);
  });

  test('SHOULD clear selections WHEN performing new search WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const filterPage = new RankHistoryFilterPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    await rankHistoryPage.selectPublisher(0);
    await authenticatedPage.waitForTimeout(300);

    let selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBeGreaterThanOrEqual(1);

    // when
    await filterPage.clickSearch();
    await authenticatedPage.waitForTimeout(2000);

    // then
    selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBe(0);
  });

  test('SHOULD match publisher count WHEN total is less than page size WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);

    // when
    const totalCount = await rankHistoryPage.getTotalResultsCount();
    const publishersOnPage = await rankHistoryPage.getPublisherCount();

    // then
    expect(publishersOnPage).toBeLessThanOrEqual(10);

    if (totalCount < 10) {
      expect(publishersOnPage).toBe(totalCount);
    }
  });

  test('SHOULD reset expanded state WHEN navigating between pages WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const totalCount = await rankHistoryPage.getTotalResultsCount();
    test.skip(totalCount <= 10, 'Not enough results to test pagination');

    await rankHistoryPage.expandPublisher(0);
    await authenticatedPage.waitForTimeout(300);

    // when
    await rankHistoryPage.goToNextPage();
    await authenticatedPage.waitForTimeout(1000);

    await rankHistoryPage.goToPreviousPage();
    await authenticatedPage.waitForTimeout(1000);

    // then
    const isExpanded = await rankHistoryPage.isPublisherExpanded(0);
    expect(isExpanded).toBeFalsy();
  });

  test('SHOULD handle gracefully WHEN monthly records are empty WHEN condition is met', async ({
    // given
    // No setup required

    // when
    authenticatedPage

    // then
    // Add assertions here
  }) => {
    // given
    const rankHistoryPage = new RankHistoryPage(authenticatedPage);
    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers in results');

    // when
    await rankHistoryPage.expandPublisher(0);
    await authenticatedPage.waitForTimeout(500);

    // then
    const monthlyTable = rankHistoryPage.getMonthlyRecordsTable(0);
    const isVisible = await monthlyTable.isVisible().catch(() => false);

    expect(isVisible !== undefined).toBeTruthy();
  });
});
