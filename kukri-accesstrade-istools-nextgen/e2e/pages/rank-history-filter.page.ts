import {Locator, Page} from '@playwright/test';

/**
 * Page Object Model for Rank History Report Filter Panel
 */
export class RankHistoryFilterPage {
  readonly page: Page;

  // Filter panel
  readonly filterPanel: Locator;
  readonly filterTitle: Locator;

  // Form inputs
  readonly dateRangeInput: Locator;
  readonly campaignInput: Locator;
  readonly campaignDropdown: Locator;
  readonly countrySelect: Locator;
  readonly publisherIdsInput: Locator;
  readonly siteIdsInput: Locator;
  readonly rankInput: Locator;

  // Action buttons
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // Validation messages
  readonly campaignRequiredError: Locator;
  readonly publisherIdsError: Locator;
  readonly siteIdsError: Locator;
  readonly rankError: Locator;

  // Info messages
  readonly campaignRequiredInfo: Locator;
  readonly searchErrorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Filter panel
    this.filterPanel = page.locator('form').first();
    this.filterTitle = page.locator('h3:has-text("Search Criteria")');

    // Form inputs
    this.dateRangeInput = page.locator('[data-testid="rank-history-date-range-range-picker"]').or(
      page.locator('input[placeholder*="date range"]').or(
        page.locator('label:has-text("Date Range")').locator('+ *').locator('input')
      )
    );
    this.campaignInput = page.locator('#campaignId').or(
      page.locator('label:has-text("Campaign")').locator('+ *').locator('input')
    );
    this.campaignDropdown = page.locator('[class*="menu"]').or(page.locator('[class*="option"]'));
    this.countrySelect = page.locator('#country').or(
      page.locator('label:has-text("Country")').locator('+ *').locator('select, input')
    );
    this.publisherIdsInput = page.locator('#publisherIds');
    this.siteIdsInput = page.locator('#siteIds');
    this.rankInput = page.locator('#rank');

    // Action buttons
    this.searchButton = page.locator('[data-testid="rank-history-search-button"]').or(page.locator('button[type="submit"]:has-text("Search")'));
    this.resetButton = page.locator('button:has-text("Reset")');

    // Validation messages
    this.campaignRequiredError = page.locator('text=Campaign selection is required');
    this.publisherIdsError = page.locator('label:has-text("Publisher ID")').locator('+ * + *').locator('text=/Publisher IDs/');
    this.siteIdsError = page.locator('label:has-text("Site ID")').locator('+ * + *').locator('text=/Site IDs/');
    this.rankError = page.locator('label:has-text("Rank")').locator('+ * + *').locator('text=/rank/i');

    // Info messages
    this.campaignRequiredInfo = page.locator('text=Campaign selection required');
    this.searchErrorMessage = page.locator('.bg-red-50').or(page.locator('[role="alert"]'));
  }

  /**
   * Fill date range (expects month range format YYYY-MM)
   */
  async fillDateRange(startMonth: string, endMonth: string) {
    // Click to open date picker
    await this.dateRangeInput.click();

    // This is a simplified approach - actual implementation depends on the date picker UI
    // For now, we'll just type the values
    await this.dateRangeInput.fill(`${startMonth} - ${endMonth}`);

    // Click outside to close picker
    await this.filterTitle.click();
  }

  /**
   * Search and select campaign
   */
  async selectCampaign(searchTerm: string, selectFirst: boolean = true) {
    // Clear and type in campaign input
    await this.campaignInput.click();
    await this.campaignInput.fill('');
    await this.campaignInput.fill(searchTerm);

    // Wait for dropdown options
    await this.page.waitForTimeout(1000); // Wait for async search

    if (selectFirst) {
      // Select first option
      const firstOption = this.page.locator('[class*="option"]').first();
      if (await firstOption.isVisible({ timeout: 2000 }).catch(() => false)) {
        await firstOption.click();
      }
    }
  }

  /**
   * Select country
   */
  async selectCountry(countryCode: string) {
    await this.countrySelect.selectOption(countryCode);
  }

  /**
   * Fill publisher IDs (comma-separated)
   */
  async fillPublisherIds(ids: string) {
    await this.publisherIdsInput.fill(ids);
  }

  /**
   * Fill site IDs (comma-separated)
   */
  async fillSiteIds(ids: string) {
    await this.siteIdsInput.fill(ids);
  }

  /**
   * Fill rank values (comma-separated)
   */
  async fillRank(ranks: string) {
    await this.rankInput.fill(ranks);
  }

  /**
   * Click search button
   */
  async clickSearch() {
    await this.searchButton.click();
  }

  /**
   * Click reset button
   */
  async clickReset() {
    await this.resetButton.click();
  }

  /**
   * Check if search button is enabled
   */
  async isSearchEnabled(): Promise<boolean> {
    return await this.searchButton.isEnabled();
  }

  /**
   * Check if campaign required error is shown
   */
  async hasCampaignRequiredError(): Promise<boolean> {
    return await this.campaignRequiredError.isVisible().catch(() => false);
  }

  /**
   * Check if publisher IDs validation error is shown
   */
  async hasPublisherIdsError(): Promise<boolean> {
    return await this.publisherIdsError.isVisible().catch(() => false);
  }

  /**
   * Check if site IDs validation error is shown
   */
  async hasSiteIdsError(): Promise<boolean> {
    return await this.siteIdsError.isVisible().catch(() => false);
  }

  /**
   * Check if rank validation error is shown
   */
  async hasRankError(): Promise<boolean> {
    return await this.rankError.isVisible().catch(() => false);
  }

  /**
   * Check if any validation error is shown
   */
  async hasValidationError(): Promise<boolean> {
    return (
      (await this.hasCampaignRequiredError()) ||
      (await this.hasPublisherIdsError()) ||
      (await this.hasSiteIdsError()) ||
      (await this.hasRankError())
    );
  }

  /**
   * Get search error message
   */
  async getSearchError(): Promise<string> {
    return await this.searchErrorMessage.textContent() || '';
  }

  /**
   * Fill complete search form
   */
  async fillSearchForm(data: {
    startMonth?: string;
    endMonth?: string;
    campaignSearch?: string;
    country?: string;
    publisherIds?: string;
    siteIds?: string;
    rank?: string;
  }) {
    if (data.startMonth && data.endMonth) {
      await this.fillDateRange(data.startMonth, data.endMonth);
    }

    if (data.campaignSearch) {
      await this.selectCampaign(data.campaignSearch);
    }

    if (data.country) {
      await this.selectCountry(data.country);
    }

    if (data.publisherIds) {
      await this.fillPublisherIds(data.publisherIds);
    }

    if (data.siteIds) {
      await this.fillSiteIds(data.siteIds);
    }

    if (data.rank) {
      await this.fillRank(data.rank);
    }
  }

  /**
   * Fill form and submit search
   */
  async searchWithFilters(data: {
    startMonth?: string;
    endMonth?: string;
    campaignSearch?: string;
    country?: string;
    publisherIds?: string;
    siteIds?: string;
    rank?: string;
  }) {
    await this.fillSearchForm(data);
    await this.clickSearch();
  }

  /**
   * Reset form to default values
   */
  async resetForm() {
    await this.clickReset();
    await this.page.waitForTimeout(300); // Wait for form to reset
  }

  /**
   * Get current form values
   */
  async getFormValues(): Promise<{
    publisherIds: string;
    siteIds: string;
    rank: string;
  }> {
    return {
      publisherIds: await this.publisherIdsInput.inputValue(),
      siteIds: await this.siteIdsInput.inputValue(),
      rank: await this.rankInput.inputValue(),
    };
  }

  /**
   * Verify form is reset to defaults
   */
  async verifyFormReset(): Promise<boolean> {
    const values = await this.getFormValues();
    return (
      values.publisherIds === '' &&
      values.siteIds === '' &&
      values.rank === ''
    );
  }

  /**
   * Check if campaign required info is shown
   */
  async hasCampaignRequiredInfo(): Promise<boolean> {
    return await this.campaignRequiredInfo.isVisible().catch(() => false);
  }
}
