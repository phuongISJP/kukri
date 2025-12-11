import {expect, Locator, Page} from '@playwright/test';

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
    
    // Type slowly to ensure API call is triggered
    await this.campaignInput.pressSequentially(searchTerm, { delay: 100 });
    
    // Wait longer for API response and dropdown
    await this.page.waitForTimeout(2000);

    // Wait for dropdown options - try multiple selectors for React Select
    const optionSelectors = [
      '[class*="option"]',
      '[id^="react-select"][id$="option"]',
      'div[role="option"]',
      '[class*="menu"] > div > div'
    ];

    let optionLocator;
    for (const selector of optionSelectors) {
      const locator = this.page.locator(selector).first();
      try {
        await locator.waitFor({ state: 'visible', timeout: 5000 });
        optionLocator = locator;
        console.log(`Found option with selector: ${selector}`);
        break;
      } catch (e) {
        console.log(`Option not found with selector: ${selector}`);
        continue;
      }
    }

    if (selectFirst && optionLocator) {
      await optionLocator.click();
      console.log('Clicked option, waiting for form validation...');
      
      // Wait for the selection to register and form validation to update
      await this.page.waitForTimeout(2000);
      
      // Verify the campaign was selected by checking if search button is enabled
      // Use longer timeout as campaign selection may trigger API calls
      await this.waitForSearchEnabled(20000);
    } else if (selectFirst) {
      console.error('No option found to select');
      throw new Error(`No dropdown option found with search term: ${searchTerm}`);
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
   * Wait for search button to be enabled
   */
  async waitForSearchEnabled(timeout: number = 10000) {
    await this.searchButton.waitFor({ state: 'visible', timeout });
    
    // Wait for button to be enabled with better error handling
    try {
      await this.page.waitForFunction(
        () => {
          const button = document.querySelector('[data-testid="rank-history-search-button"]') || 
                         document.querySelector('button[type="submit"]:has-text("Search")');
          return button && !button.hasAttribute('disabled') && !(button as HTMLButtonElement).disabled;
        },
        { timeout }
      );
    } catch (error) {
      // Log button state for debugging
      const isDisabled = await this.searchButton.isDisabled();
      const isVisible = await this.searchButton.isVisible().catch(() => false);
      console.error(`Search button still disabled after ${timeout}ms. Current state: disabled=${isDisabled}, visible=${isVisible}`);
      throw error;
    }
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
    await expect(this.publisherIdsInput).toBeEmpty();
    await expect(this.siteIdsInput).toBeEmpty();
    await expect(this.rankInput).toBeEmpty();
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