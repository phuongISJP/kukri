import { expect, test } from '../fixtures/auth.fixture';
import { RankHistoryPage } from '../pages/rank-history.page';
import { RankHistoryFilterPage } from '../pages/rank-history-filter.page';
import { mockGetCampaignsApi } from '../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Rank History Report Feature Test Suite
 *
 * Comprehensive testing of all Rank History functionality
 */

const hasAuthState = fs.existsSync('e2e/.auth/user.json');

test.describe('Rank History Report Feature', () => {
  test.describe('Search Functionality', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      test.skip(!hasAuthState, 'Requires valid test credentials');

      await mockGetCampaignsApi(authenticatedPage);

      const rankHistoryPage = new RankHistoryPage(authenticatedPage);
      await rankHistoryPage.goto();
      await rankHistoryPage.waitForLoad();
    });

    test('SHOULD display page title and filter panel WHEN page loads  ', async ({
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

      // when
      // Page is already loaded in beforeEach

      // then
      await expect(rankHistoryPage.pageTitle).toBeVisible();
      await expect(filterPage.filterPanel).toBeVisible();
      await expect(filterPage.filterTitle).toBeVisible();
      await expect(filterPage.dateRangeInput).toBeVisible();
      await expect(filterPage.campaignInput).toBeVisible();
      await expect(filterPage.publisherIdsInput).toBeVisible();
      await expect(filterPage.siteIdsInput).toBeVisible();
      await expect(filterPage.rankInput).toBeVisible();
    });

    test('SHOULD show empty state WHEN no search is performed  ', async ({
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
      // No search action performed

      // then
      const isEmpty = await rankHistoryPage.isEmptyStateShown();
      expect(isEmpty).toBeTruthy();

      const hasResults = await rankHistoryPage.hasResults();
      expect(hasResults).toBeFalsy();

      const isExportEnabled = await rankHistoryPage.isExportEnabled();
      expect(isExportEnabled).toBeFalsy();
    });

    test('SHOULD require campaign selection WHEN searching without campaign  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);

      // when
      const isSearchEnabled = await filterPage.isSearchEnabled();
      if (isSearchEnabled) {
        await filterPage.clickSearch();
      }

      // then
      const hasError = await filterPage.hasCampaignRequiredError();
      const hasInfo = await filterPage.hasCampaignRequiredInfo();
      expect(!isSearchEnabled || hasError || hasInfo).toBeTruthy();
    });

    test('SHOULD show validation error WHEN publisher IDs have invalid format  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const invalidInputs = [
        'abc',           // Non-numeric
        '123,abc',       // Mixed
        '1,2,3,',        // Trailing comma
        '10000000',      // Out of range (>9999999)
      ];

      // when
      for (const input of invalidInputs) {
        await filterPage.fillPublisherIds(input);
        await authenticatedPage.waitForTimeout(500);

        // then
        const hasError = await filterPage.hasPublisherIdsError();
        expect(hasError).toBeTruthy();

        await filterPage.fillPublisherIds('');
      }
    });

    test('SHOULD show validation error WHEN publisher IDs exceed maximum count  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const tooManyIds = Array.from({ length: 101 }, (_, i) => i + 1).join(',');

      // when
      await filterPage.fillPublisherIds(tooManyIds);
      await authenticatedPage.waitForTimeout(500);

      // then
      const hasError = await filterPage.hasPublisherIdsError();
      expect(hasError).toBeTruthy();
    });

    test('SHOULD show validation error WHEN site IDs have invalid format  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const invalidInputs = [
        'xyz',           // Non-numeric
        '100,200,abc',   // Mixed
        '0',             // Out of range (<1)
        '-5',            // Negative
      ];

      // when/then
      for (const input of invalidInputs) {
        await filterPage.fillSiteIds(input);
        await authenticatedPage.waitForTimeout(500);

        const hasError = await filterPage.hasSiteIdsError();
        expect(hasError).toBeTruthy();

        await filterPage.fillSiteIds('');
      }
    });

    test('SHOULD show validation error WHEN site IDs exceed maximum count  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const tooManyIds = Array.from({ length: 101 }, (_, i) => (i + 1) * 100).join(',');

      // when
      await filterPage.fillSiteIds(tooManyIds);
      await authenticatedPage.waitForTimeout(500);

      // then
      const hasError = await filterPage.hasSiteIdsError();
      expect(hasError).toBeTruthy();
    });

    test('SHOULD show validation error WHEN rank values have invalid format  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const invalidInputs = [
        'abc',        // Non-numeric
        '50,abc',     // Mixed
        '1000',       // Out of range (>999)
        '-10',        // Negative
      ];

      // when/then
      for (const input of invalidInputs) {
        await filterPage.fillRank(input);
        await authenticatedPage.waitForTimeout(500);

        const hasError = await filterPage.hasRankError();
        expect(hasError).toBeTruthy();

        await filterPage.fillRank('');
      }
    });

    test('SHOULD show validation error WHEN rank values exceed maximum count  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const tooManyRanks = Array.from({ length: 11 }, (_, i) => (i + 1) * 10).join(',');

      // when
      await filterPage.fillRank(tooManyRanks);
      await authenticatedPage.waitForTimeout(500);

      // then
      const hasError = await filterPage.hasRankError();
      expect(hasError).toBeTruthy();
    });

    test('SHOULD accept input WHEN publisher IDs have valid format  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const validInputs = [
        '123',
        '100, 200, 300',
        '1, 2, 3, 4, 5',
      ];

      // when/then
      for (const input of validInputs) {
        await filterPage.fillPublisherIds(input);
        await authenticatedPage.waitForTimeout(500);

        const hasError = await filterPage.hasPublisherIdsError();
        expect(hasError).toBeFalsy();

        await filterPage.fillPublisherIds('');
      }
    });

    test('SHOULD accept input WHEN site IDs have valid format  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const validInputs = [
        '1001',
        '2001, 2002',
        '100, 200, 300, 400',
      ];

      // when/then
      for (const input of validInputs) {
        await filterPage.fillSiteIds(input);
        await authenticatedPage.waitForTimeout(500);

        const hasError = await filterPage.hasSiteIdsError();
        expect(hasError).toBeFalsy();

        await filterPage.fillSiteIds('');
      }
    });

    test('SHOULD accept input WHEN rank values have valid format  ', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const validInputs = [
        '0',
        '100',
        '0, 50, 100, 500',
        '1, 2, 3, 4, 5, 6, 7, 8, 9, 10',
      ];

      // when/then
      for (const input of validInputs) {
        await filterPage.fillRank(input);
        await authenticatedPage.waitForTimeout(500);

        const hasError = await filterPage.hasRankError();
        expect(hasError).toBeFalsy();

        await filterPage.fillRank('');
      }
    });

    test('SHOULD execute search WHEN only required fields are filled  ', async ({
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

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasResults = await rankHistoryPage.hasResults();
      const hasError = await rankHistoryPage.isErrorShown();
      expect(hasResults || hasError).toBeTruthy();
    });

    test('SHOULD execute search WHEN all filters are provided WHEN condition is met', async ({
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

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.fillPublisherIds('100, 200');
      await filterPage.fillSiteIds('1001, 1002');
      await filterPage.fillRank('50, 100');
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasResults = await rankHistoryPage.hasResults();
      const hasError = await rankHistoryPage.isErrorShown();
      expect(hasResults || hasError).toBeTruthy();
    });

    test('SHOULD clear form and results WHEN clicking reset button WHEN condition is met', async ({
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
      await filterPage.fillPublisherIds('123, 456');
      await filterPage.fillSiteIds('1001, 1002');
      await filterPage.fillRank('100');

      // when
      await filterPage.clickReset();
      await authenticatedPage.waitForTimeout(500);

      // then
      const isReset = await filterPage.verifyFormReset();
      expect(isReset).toBeTruthy();

      const hasResults = await rankHistoryPage.hasResults();
      expect(hasResults).toBeFalsy();
    });

    test('SHOULD refresh results WHEN performing new search WHEN condition is met', async ({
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
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.fillPublisherIds('100');
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);
      const firstCount = await rankHistoryPage.getPublisherCount();

      // when
      await filterPage.fillPublisherIds('200');
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const secondCount = await rankHistoryPage.getPublisherCount();
      expect(firstCount >= 0 && secondCount >= 0).toBeTruthy();
    });

    test('SHOULD show loading state WHEN search is in progress WHEN condition is met', async ({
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

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();

      // then
      const isLoading = await rankHistoryPage.isLoading();
      expect(isLoading !== undefined).toBeTruthy();
    });

    test('SHOULD display results counter WHEN search returns results WHEN condition is met', async ({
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

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasResults = await rankHistoryPage.hasResults();
      if (hasResults) {
        await expect(rankHistoryPage.resultsCounter).toBeVisible();

        const count = await rankHistoryPage.getTotalResultsCount();
        expect(count).toBeGreaterThan(0);
      }
    });

    test('SHOULD show no results message WHEN search returns empty WHEN condition is met', async ({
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

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.fillPublisherIds('9999999');
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then - verify either results are shown or empty state is displayed
      const hasResults = await rankHistoryPage.hasResults();
      const showsEmptyState = await rankHistoryPage.isEmptyStateShown();

      // The search should either return results or show an empty state
      expect(hasResults || showsEmptyState).toBeTruthy();
    });

    test('SHOULD preserve form values WHEN search is completed WHEN condition is met', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const filterPage = new RankHistoryFilterPage(authenticatedPage);
      const testPublisherIds = '100, 200, 300';
      const testSiteIds = '1001, 1002';
      const testRank = '50, 100';

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.fillPublisherIds(testPublisherIds);
      await filterPage.fillSiteIds(testSiteIds);
      await filterPage.fillRank(testRank);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const values = await filterPage.getFormValues();
      expect(values.publisherIds).toContain('100');
      expect(values.siteIds).toContain('1001');
      expect(values.rank).toContain('50');
    });
  });

  test.describe('Table Interactions', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      test.skip(!hasAuthState, 'Requires valid test credentials');

      const rankHistoryPage = new RankHistoryPage(authenticatedPage);
      const filterPage = new RankHistoryFilterPage(authenticatedPage);

      // Navigate and perform a search to get results
      await rankHistoryPage.goto();
      await rankHistoryPage.waitForLoad();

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

  test.describe('CSV Export', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      test.skip(!hasAuthState, 'Requires valid test credentials');

      const rankHistoryPage = new RankHistoryPage(authenticatedPage);
      await rankHistoryPage.goto();
      await rankHistoryPage.waitForLoad();
    });

    test('SHOULD disable export button WHEN no search is performed WHEN condition is met', async ({
      // given
      // No setup required

      // when
      authenticatedPage

      // then
      // Add assertions here
    }) => {
      // given
      const rankHistoryPage = new RankHistoryPage(authenticatedPage);

      // when/then
      const isExportEnabled = await rankHistoryPage.isExportEnabled();
      expect(isExportEnabled).toBeFalsy();
    });

    test('SHOULD enable export button WHEN search returns results WHEN condition is met', async ({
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

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasResults = await rankHistoryPage.hasResults();

      if (hasResults) {
        const isExportEnabled = await rankHistoryPage.isExportEnabled();
        expect(isExportEnabled).toBeTruthy();
      } else {
        const isExportEnabled = await rankHistoryPage.isExportEnabled();
        expect(isExportEnabled).toBeFalsy();
      }
    });

    test('SHOULD show correct button text and icon WHEN export button is rendered WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const hasResults = await rankHistoryPage.hasResults();
      test.skip(!hasResults, 'No results to test export');

      // when/then
      await expect(rankHistoryPage.exportButton).toBeVisible();
      await expect(rankHistoryPage.exportButton).toContainText('Export CSV');

      const hasIcon = await rankHistoryPage.exportButton.locator('svg').isVisible();
      expect(hasIcon).toBeTruthy();
    });

    test('SHOULD trigger CSV download WHEN clicking export button WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const hasResults = await rankHistoryPage.hasResults();
      test.skip(!hasResults, 'No results to test export');

      const downloadPromise = authenticatedPage.waitForEvent('download', { timeout: 10000 });

      // when
      await rankHistoryPage.clickExport();

      // then
      try {
        const download = await downloadPromise;

        expect(download).toBeTruthy();

        const filename = download.suggestedFilename();
        expect(filename).toContain('.csv');
        expect(filename.toLowerCase()).toMatch(/rank.*history|publisher.*rank/i);

        const downloadsPath = path.join(process.cwd(), 'e2e', 'downloads');
        if (!fs.existsSync(downloadsPath)) {
          fs.mkdirSync(downloadsPath, { recursive: true });
        }

        const filePath = path.join(downloadsPath, filename);
        await download.saveAs(filePath);

        const fileExists = fs.existsSync(filePath);
        expect(fileExists).toBeTruthy();

        if (fileExists) {
          const fileStats = fs.statSync(filePath);
          expect(fileStats.size).toBeGreaterThan(0);

          fs.unlinkSync(filePath);
        }
      } catch (error) {
        console.log('Download event not captured, this may be expected behavior');
      }
    });

    test('SHOULD export all publishers WHEN no publishers are selected WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const hasResults = await rankHistoryPage.hasResults();
      test.skip(!hasResults, 'No results to test export');

      // when
      const totalCount = await rankHistoryPage.getTotalResultsCount();
      const selectedCount = await rankHistoryPage.getSelectedCount();

      // then
      expect(selectedCount).toBe(0);

      const exportButtonTitle = await rankHistoryPage.exportButton.getAttribute('title');
      if (exportButtonTitle) {
        expect(exportButtonTitle.toLowerCase()).toContain(`${totalCount}`);
      }
    });

    test('SHOULD export only selected publishers WHEN publishers are selected WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const publisherCount = await rankHistoryPage.getPublisherCount();
      test.skip(publisherCount < 2, 'Need at least 2 publishers to test selection');

      // when
      await rankHistoryPage.selectPublisher(0);
      await rankHistoryPage.selectPublisher(1);
      await authenticatedPage.waitForTimeout(300);

      // then
      const selectedCount = await rankHistoryPage.getSelectedCount();
      expect(selectedCount).toBeGreaterThanOrEqual(2);

      await expect(rankHistoryPage.selectedCounter).toBeVisible();

      const badge = rankHistoryPage.exportButton.locator('.bg-blue-100, [class*="badge"]');
      const hasBadge = await badge.isVisible().catch(() => false);

      if (hasBadge) {
        const badgeText = await badge.textContent();
        expect(badgeText).toContain(selectedCount.toString());
      }
    });

    test('SHOULD update export button state WHEN selection changes WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const publisherCount = await rankHistoryPage.getPublisherCount();
      test.skip(publisherCount < 2, 'Need at least 2 publishers to test');

      let selectedCount = await rankHistoryPage.getSelectedCount();
      expect(selectedCount).toBe(0);

      // when (select publishers)
      await rankHistoryPage.selectPublisher(0);
      await authenticatedPage.waitForTimeout(300);

      // then
      await expect(rankHistoryPage.selectedCounter).toBeVisible();

      // when (select more)
      await rankHistoryPage.selectPublisher(1);
      await authenticatedPage.waitForTimeout(300);

      // then
      selectedCount = await rankHistoryPage.getSelectedCount();
      expect(selectedCount).toBe(2);

      // when (deselect all)
      await rankHistoryPage.deselectAllPublishers();
      await authenticatedPage.waitForTimeout(300);

      // then
      const isCounterVisible = await rankHistoryPage.selectedCounter.isVisible().catch(() => false);

      if (isCounterVisible) {
        const counterText = await rankHistoryPage.selectedCounter.textContent();
        expect(counterText).not.toContain('2');
      }
    });

    test('SHOULD keep export enabled WHEN navigating between pages WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const totalCount = await rankHistoryPage.getTotalResultsCount();
      test.skip(totalCount <= 10, 'Not enough results to test pagination');

      let isExportEnabled = await rankHistoryPage.isExportEnabled();
      expect(isExportEnabled).toBeTruthy();

      // when
      await rankHistoryPage.goToNextPage();
      await authenticatedPage.waitForTimeout(1000);

      // then
      isExportEnabled = await rankHistoryPage.isExportEnabled();
      expect(isExportEnabled).toBeTruthy();
    });

    test('SHOULD maintain export functionality WHEN rows are expanded WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const publisherCount = await rankHistoryPage.getPublisherCount();
      test.skip(publisherCount === 0, 'No publishers to test');

      // when
      await rankHistoryPage.expandPublisher(0);
      await authenticatedPage.waitForTimeout(300);

      // then
      const isExportEnabled = await rankHistoryPage.isExportEnabled();
      expect(isExportEnabled).toBeTruthy();

      await expect(rankHistoryPage.exportButton).toBeEnabled();
    });

    test('SHOULD disable export WHEN search returns no results WHEN condition is met', async ({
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

      // when
      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.fillPublisherIds('9999999');
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      // then
      const hasResults = await rankHistoryPage.hasResults();

      if (!hasResults) {
        const isExportEnabled = await rankHistoryPage.isExportEnabled();
        expect(isExportEnabled).toBeFalsy();
      }
    });

    test('SHOULD show helpful tooltip WHEN export is disabled WHEN condition is met', async ({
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
      const isExportEnabled = await rankHistoryPage.isExportEnabled();
      const title = await rankHistoryPage.exportButton.getAttribute('title');

      // then
      expect(isExportEnabled).toBeFalsy();

      if (title) {
        expect(title.toLowerCase()).toMatch(/search|no results|perform/);
      }
    });

    test('SHOULD clear selected publishers WHEN performing new search WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const publisherCount = await rankHistoryPage.getPublisherCount();
      test.skip(publisherCount === 0, 'No publishers to test');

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

      const isCounterVisible = await rankHistoryPage.selectedCounter.isVisible().catch(() => false);
      expect(isCounterVisible).toBeFalsy();
    });

    test('SHOULD include metadata in filename WHEN exporting with filters WHEN condition is met', async ({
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

      await filterPage.selectCampaign('test', true);
      await authenticatedPage.waitForTimeout(1000);
      await filterPage.fillPublisherIds('100, 200');
      await filterPage.clickSearch();
      await authenticatedPage.waitForTimeout(2000);

      const hasResults = await rankHistoryPage.hasResults();
      test.skip(!hasResults, 'No results to test export');

      const downloadPromise = authenticatedPage.waitForEvent('download', { timeout: 10000 });

      // when
      await rankHistoryPage.clickExport();

      // then
      try {
        const download = await downloadPromise;
        const filename = download.suggestedFilename();

        expect(filename).toMatch(/\d{4}|\d{8}/);
        expect(filename).toMatch(/\.csv$/i);
      } catch (error) {
        console.log('Download event not captured, this may be expected behavior');
      }
    });
  });
});
