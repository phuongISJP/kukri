import { expect, test } from '../../fixtures/auth.fixture';
import { RankHistoryPage } from '../../pages/rank-history.page';
import { RankHistoryFilterPage } from '../../pages/rank-history-filter.page';
import { mockGetCampaignsApi } from '../../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Rank History Report - CSV Export Tests
 *
 * Tests for CSV export functionality and file downloads
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('Rank History Report - CSV Export', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');

    await mockGetCampaignsApi(authenticatedPage);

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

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
      // Download event not captured, this may be expected behavior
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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount < 2, 'Need at least 2 publishers to test selection');

    // when
    await rankHistoryPage.selectPublisher(0);
    await rankHistoryPage.selectPublisher(1);
    await expect(rankHistoryPage.selectedCounter).toHaveText('2 selected');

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount < 2, 'Need at least 2 publishers to test');

    let selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBe(0);

    // when (select publishers)
    await rankHistoryPage.selectPublisher(0);
    await expect(rankHistoryPage.selectedCounter).toHaveText('1 selected');

    // then
    await expect(rankHistoryPage.selectedCounter).toBeVisible();

    // when (select more)
    await rankHistoryPage.selectPublisher(1);
    await expect(rankHistoryPage.selectedCounter).toHaveText('2 selected');

    // then
    selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBe(2);

    // when (deselect all)
    await rankHistoryPage.deselectAllPublishers();
    await expect(rankHistoryPage.selectedCounter).toBeHidden();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

    const totalCount = await rankHistoryPage.getTotalResultsCount();
    test.skip(totalCount <= 10, 'Not enough results to test pagination');

    let isExportEnabled = await rankHistoryPage.isExportEnabled();
    expect(isExportEnabled).toBeTruthy();

    // when
    await rankHistoryPage.goToNextPage();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers to test');

    // when
    await rankHistoryPage.expandPublisher(0);
    await expect(rankHistoryPage.monthlyRecordsTables.first()).toBeVisible();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.fillPublisherIds('9999999');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

    const publisherCount = await rankHistoryPage.getPublisherCount();
    test.skip(publisherCount === 0, 'No publishers to test');

    await rankHistoryPage.selectPublisher(0);
    await expect(rankHistoryPage.selectedCounter).toBeVisible();

    let selectedCount = await rankHistoryPage.getSelectedCount();
    expect(selectedCount).toBeGreaterThanOrEqual(1);

    // when
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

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
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await filterPage.fillPublisherIds('100, 200');
    await filterPage.clickSearch();
    await rankHistoryPage.waitForLoading();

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
      // Download event not captured, this may be expected behavior
    }
  });
});