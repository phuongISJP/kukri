import {expect, Locator, Page} from '@playwright/test';

/**
 * Page Object Model for CFD Filter Panel
 */
export class CFDFilterPanelPage {
  readonly page: Page;

  // Panel container
  readonly filterPanel: Locator;
  readonly panelTitle: Locator;

  // Filter fields
  readonly configLevelSelect: Locator;
  readonly campaignSelect: Locator;
  readonly siteIdsInput: Locator;
  readonly statusSelect: Locator;

  // Action buttons
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // Validation errors
  readonly siteIdsError: Locator;

  // Search error
  readonly searchError: Locator;

  constructor(page: Page) {
    this.page = page;

    // Panel
    this.filterPanel = page.locator('[data-testid="cfd-filter-panel"]');
    this.panelTitle = page.locator('h3:has-text("Filter Criteria")');

    // Fields
    this.configLevelSelect = page.locator('#configLevel').or(page.locator('label:has-text("Configuration Level") ~ div'));
    this.campaignSelect = page.locator('#campaignId').or(page.locator('label:has-text("Campaign") ~ div'));
    this.siteIdsInput = page.locator('#siteIds');
    this.statusSelect = page.locator('#status').or(page.locator('label:has-text("Status") ~ div'));

    // Buttons
    this.searchButton = page.locator('button:has-text("Search")');
    this.resetButton = page.locator('button:has-text("Reset")');

    // Errors
    this.siteIdsError = page.locator('#siteIds ~ [class*="error"]').or(page.locator('label:has-text("Site ID") ~ div [class*="error"]'));
    this.searchError = page.locator('[class*="error"]:has-text("Search Error")');
  }

  /**
   * Wait for filter panel to be visible
   */
  async waitForLoad() {
    await expect(this.filterPanel).toBeVisible({ timeout: 5000 });
  }

  /**
   * Select configuration level
   */
  async selectConfigLevel(level: 'ALL' | 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE') {
    // React-select component - click the control to open dropdown
    const selectControl = this.page.locator('#configLevel').locator('..').locator('[class*="control"]').first();
    await selectControl.waitFor({ state: 'visible', timeout: 5000 });
    await selectControl.click();
    await this.page.waitForTimeout(800);

    // Click the option from the menu (react-select renders in portal)
    const displayText = level === 'CAMPAIGN_SITE' ? 'Campaign Site' : level.charAt(0) + level.slice(1).toLowerCase();

    // Try multiple selector strategies for react-select options
    const optionSelectors = [
      `[class*="react-select__option"]:has-text("${displayText}")`,
      `div[role="option"]:has-text("${displayText}")`,
      `[class*="option"]:has-text("${displayText}")`,
      `div:has-text("${displayText}"):visible`,
    ];

    let optionClicked = false;
    for (const selector of optionSelectors) {
      try {
        const option = this.page.locator(selector).first();
        const isVisible = await option.isVisible({ timeout: 2000 }).catch(() => false);

        if (isVisible) {
          await option.click({ timeout: 3000 });
          optionClicked = true;
          break;
        }
      } catch {
        continue;
      }
    }

    if (!optionClicked) {
      throw new Error(`Could not find or click config level option: ${displayText}`);
    }

    // Wait for selection to complete
    await this.page.waitForTimeout(500);
  }

  /**
   * Select campaign from async select
   */
  async selectCampaign(campaignName: string) {
    await this.campaignSelect.click();
    await this.page.waitForTimeout(500);
    await this.page.locator(`text="${campaignName}"`).click();
  }

  /**
   * Type to search campaigns
   */
  async searchCampaign(searchText: string) {
    const input = this.campaignSelect.locator('input');
    await input.waitFor({ state: 'visible', timeout: 5000 });

    // Click input to focus and open dropdown
    await input.click();
    await this.page.waitForTimeout(500);

    // Clear any existing value and type the search text
    await input.clear();
    await input.fill(searchText);

    // Wait for API response and options to load
    await this.page.waitForResponse(
      response => response.url().includes('/api/campaigns') && response.status() === 200,
      { timeout: 10000 }
    ).catch(() => console.warn('Campaign API response timeout'));

    // Wait for options to appear in the dropdown
    await this.page.waitForTimeout(1000);

    // Wait for at least one option to appear with multiple selectors
    const optionSelectors = [
      '[class*="react-select__option"]',
      '[class*="option"]:visible',
      'div[role="option"]'
    ];

    let optionsFound = false;
    for (const selector of optionSelectors) {
      try {
        await this.page.waitForSelector(selector, { timeout: 3000 });
        optionsFound = true;
        console.log(`Campaign options found with selector: ${selector}`);
        break;
      } catch {
        continue;
      }
    }

    if (!optionsFound) {
      console.warn('No campaign options appeared after search');
    }
  }

  /**
   * Select first campaign option from dropdown (after typing search)
   * This handles react-select option selection properly
   */
  async selectFirstCampaignOption() {
    // Wait for options to render
    await this.page.waitForTimeout(1000);

    // Try multiple possible selectors for react-select options
    const optionSelectors = [
      'div[id*="react-select"][id*="option-0"]',  // First option by ID
      '[class*="react-select__option"]:first-child',  // First option by class
      'div[role="option"]:visible',  // By ARIA role
      '[class*="option"]:not([class*="placeholder"]):not([class*="input"]):visible',  // Generic option
      '[class*="option"]:visible',  // Any visible option
    ];

    let optionClicked = false;

    for (const selector of optionSelectors) {
      try {
        const option = this.page.locator(selector).first();
        const isVisible = await option.isVisible({ timeout: 3000 }).catch(() => false);

        if (isVisible) {
          await option.click({ timeout: 3000 });
          optionClicked = true;
          console.log(`Successfully clicked campaign option with selector: ${selector}`);
          break;
        }
      } catch (e) {
        // Try next selector
        continue;
      }
    }

    if (!optionClicked) {
      console.warn('No campaign options found to click in filter panel, trying keyboard navigation');

      // Fallback: Use keyboard navigation
      try {
        const input = this.campaignSelect.locator('input');
        await input.focus();
        await this.page.keyboard.press('ArrowDown');
        await this.page.waitForTimeout(300);
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(1000);
        optionClicked = true;
        console.log('Successfully selected campaign using keyboard navigation');
      } catch (error) {
        console.warn('Keyboard navigation also failed:', error);
        return false;
      }
    }

    // Wait for selection to complete
    await this.page.waitForTimeout(1000);

    return optionClicked;
  }

  /**
   * Clear campaign selection
   */
  async clearCampaign() {
    // Try multiple approaches to clear the campaign selection
    const clearSelectors = [
      '[class*="clear"]',
      'svg[class*="clear"]',
      '[class*="indicator"][class*="clear"]',
      '[aria-label*="clear"]',
      '[title*="clear"]'
    ];

    let cleared = false;
    for (const selector of clearSelectors) {
      try {
        const clearButton = this.campaignSelect.locator(selector);
        if (await clearButton.isVisible({ timeout: 1000 })) {
          await clearButton.click();
          cleared = true;
          break;
        }
      } catch {
        continue;
      }
    }

    if (!cleared) {
      // Fallback: clear the input field directly
      try {
        const input = this.campaignSelect.locator('input');
        await input.clear();
        await input.fill('');
        await this.page.keyboard.press('Escape'); // Close dropdown
        cleared = true;
      } catch {
        console.warn('Could not clear campaign selection');
      }
    }

    if (cleared) {
      await this.page.waitForTimeout(500);
    }
  }

  /**
   * Fill site IDs
   */
  async fillSiteIds(siteIds: string | number[]) {
    const value = Array.isArray(siteIds) ? siteIds.join(', ') : siteIds;
    await this.siteIdsInput.fill(value);
  }

  /**
   * Clear site IDs
   */
  async clearSiteIds() {
    await this.siteIdsInput.fill('');
  }

  /**
   * Select status filter
   */
  async selectStatus(status: 'ALL' | 'ENABLE' | 'DISABLE') {
    // React-select component - click the control to open dropdown
    const selectControl = this.page.locator('#status').locator('..').locator('[class*="control"]').first();
    await selectControl.waitFor({ state: 'visible', timeout: 5000 });
    await selectControl.click();
    await this.page.waitForTimeout(800);

    // Click the option from the menu
    const displayText = status.charAt(0) + status.slice(1).toLowerCase();

    // Try multiple selector strategies for react-select options
    const optionSelectors = [
      `[class*="react-select__option"]:has-text("${displayText}")`,
      `div[role="option"]:has-text("${displayText}")`,
      `[class*="option"]:has-text("${displayText}")`,
      `div:has-text("${displayText}"):visible`,
    ];

    let optionClicked = false;
    for (const selector of optionSelectors) {
      try {
        const option = this.page.locator(selector).first();
        const isVisible = await option.isVisible({ timeout: 2000 }).catch(() => false);

        if (isVisible) {
          await option.click({ timeout: 3000 });
          optionClicked = true;
          break;
        }
      } catch {
        continue;
      }
    }

    if (!optionClicked) {
      throw new Error(`Could not find or click status option: ${displayText}`);
    }

    // Wait for selection to complete
    await this.page.waitForTimeout(500);
  }

  /**
   * Click Search button
   */
  async clickSearch() {
    // Wait for search button to be enabled
    await this.page.waitForFunction(
      () => {
        const button = document.querySelector('button:has-text("Search")') as HTMLButtonElement;
        return button && !button.disabled;
      },
      { timeout: 10000 }
    ).catch(() => {
      console.log('Search button remained disabled, trying to click anyway');
    });

    // Wait for API response when clicking search
    const responsePromise = this.page.waitForResponse(
      response => response.url().includes('/api/click-flood-detection/rules') && response.status() === 200,
      { timeout: 15000 }
    ).catch(() => console.log('CFD rules API response timeout'));

    await this.searchButton.click({ force: true });

    // Wait for the API response
    await responsePromise;

    // Wait for UI to update
    await this.page.waitForLoadState('networkidle');

    // Additional wait for search results to render
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click Reset button
   */
  async clickReset() {
    await this.resetButton.click();
  }

  /**
   * Fill filter form with provided criteria
   */
  async fillFilters(criteria: {
    configLevel?: 'ALL' | 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
    campaignName?: string;
    siteIds?: string | number[];
    status?: 'ALL' | 'ENABLE' | 'DISABLE';
  }) {
    if (criteria.configLevel) {
      await this.selectConfigLevel(criteria.configLevel);
    }

    if (criteria.campaignName) {
      await this.selectCampaign(criteria.campaignName);
    }

    if (criteria.siteIds) {
      await this.fillSiteIds(criteria.siteIds);
    }

    if (criteria.status) {
      await this.selectStatus(criteria.status);
    }
  }

  /**
   * Search with provided filters
   */
  async searchWithFilters(criteria: {
    configLevel?: 'ALL' | 'GLOBAL' | 'CAMPAIGN' | 'CAMPAIGN_SITE';
    campaignName?: string;
    siteIds?: string | number[];
    status?: 'ALL' | 'ENABLE' | 'DISABLE';
  }) {
    await this.fillFilters(criteria);
    await this.clickSearch();
  }

  /**
   * Reset all filters
   */
  async resetAllFilters() {
    await this.clickReset();
  }

  /**
   * Check if search button is disabled
   */
  async isSearchDisabled(): Promise<boolean> {
    return await this.searchButton.isDisabled();
  }

  /**
   * Check if reset button is disabled
   */
  async isResetDisabled(): Promise<boolean> {
    return await this.resetButton.isDisabled();
  }

  /**
   * Check if site IDs has validation error
   */
  async hasSiteIdsError(): Promise<boolean> {
    return await this.siteIdsError.isVisible();
  }

  /**
   * Get site IDs validation error message
   */
  async getSiteIdsError(): Promise<string> {
    return (await this.siteIdsError.textContent()) || '';
  }

  /**
   * Check if search error is displayed
   */
  async hasSearchError(): Promise<boolean> {
    return await this.searchError.isVisible();
  }

  /**
   * Get search error message
   */
  async getSearchError(): Promise<string> {
    return (await this.searchError.textContent()) || '';
  }

  /**
   * Get current filter values
   */
  async getCurrentFilters(): Promise<{
    configLevel: string;
    campaign: string;
    siteIds: string;
    status: string;
  }> {
    return {
      configLevel: (await this.configLevelSelect.textContent()) || '',
      campaign: (await this.campaignSelect.textContent()) || '',
      siteIds: (await this.siteIdsInput.inputValue()) || '',
      status: (await this.statusSelect.textContent()) || '',
    };
  }

  /**
   * Wait for search to complete (loading state)
   */
  async waitForSearchComplete() {
    // Wait for search button to be enabled again
    await expect(this.searchButton).toBeEnabled({ timeout: 10000 });
    await this.page.waitForLoadState('networkidle');
  }
}
