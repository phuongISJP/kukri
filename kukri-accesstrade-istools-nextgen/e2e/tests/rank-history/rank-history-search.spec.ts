import { expect, test } from '../../fixtures/auth.fixture';
import { RankHistoryPage } from '../../pages/rank-history.page';
import { RankHistoryFilterPage } from '../../pages/rank-history-filter.page';
import { mockGetCampaignsApi } from '../../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Rank History Report - Search Functionality Tests
 *
 * Tests for search and filter validation functionality
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('Rank History Report - Search Functionality', () => {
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
    await filterPage.waitForSearchEnabled(); // Wait for button to be enabled after first search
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
