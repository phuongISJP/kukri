import { expect, Locator, Page } from '@playwright/test';

/**
 * Page Object Model for Click Session page
 * Provides methods to interact with session search and results
 */
export class ClickSessionPage {
  readonly page: Page;

  // Main elements
  readonly pageTitle: Locator;
  readonly filterPanel: Locator;
  readonly searchCriteria: Locator;

  // Filter form elements
  readonly campaignSelect: Locator;
  readonly sessionIdsTextarea: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;

  // Results table
  readonly resultsTable: Locator;
  readonly tableRows: Locator;
  readonly tableHeaders: Locator;
  readonly resultsHeader: Locator;

  // Status elements
  readonly loadingSpinner: Locator;
  readonly emptyState: Locator;
  readonly errorMessage: Locator;

  // Session ID counter
  readonly sessionIdCounter: Locator;

  constructor(page: Page) {
    this.page = page;

    // Main elements
    this.pageTitle = page.locator('h1:has-text("Click Session")');
    this.filterPanel = page.locator('[data-testid="session-filter-panel"]').or(
      page.locator('div:has(h3:has-text("Search Criteria"))')
    );
    this.searchCriteria = page.locator('h3:has-text("Search Criteria")');

    // Filter form
    this.campaignSelect = page.locator('.campaign-select__control').first();
    this.sessionIdsTextarea = page.locator('#sessionIds');
    this.searchButton = page.locator('button[type="submit"]:has-text("Search")');
    this.resetButton = page.locator('button[type="button"]:has-text("Reset")');

    // Results table
    this.resultsTable = page.locator('table').first();
    this.tableRows = page.locator('tbody tr').filter({
      hasNot: page.locator('td[colspan]')
    });
    this.tableHeaders = page.locator('thead th');
    this.resultsHeader = page.locator('h3:has-text("Search Results")');

    // Status elements
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]').or(
      page.locator('text=Searching sessions')
    );
    this.emptyState = page.locator('h3:has-text("No results found")');
    this.errorMessage = page.locator('text=Failed to load sessions');

    // Counter
    this.sessionIdCounter = page.locator('text=/\\d+\\s*\\/\\s*100/');
  }

  /**
   * Navigate to Click Session page
   */
  async goto() {
    await this.page.goto('/istools/click-session', { 
      waitUntil: 'domcontentloaded',
      timeout: 60000 
    });
    
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/istools/click-session')) {
      console.log(`Navigation failed. Expected URL to contain '/istools/click-session', but got: ${currentUrl}`);
      await this.page.goto('/istools/click-session', { 
        waitUntil: 'domcontentloaded',
        timeout: 60000 
      });
    }
  }

  /**
   * Wait for page to load
   */
  async waitForLoad() {
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/istools/click-session')) {
      console.log(`Wrong page detected. Current URL: ${currentUrl}`);
      await this.page.goto('/istools/click-session', { 
        waitUntil: 'domcontentloaded',
        timeout: 60000 
      });
    }

    try {
      await expect(this.pageTitle).toBeVisible({ timeout: 30000 });
    } catch (error) {
      const errorElement = this.page.locator('text=Error');
      const loadingElement = this.page.locator('[data-testid="loading-spinner"]');

      console.log('Page title not found, checking for error or loading states...');

      if (await errorElement.isVisible({ timeout: 1000 }).catch(() => false)) {
        throw new Error('Page loaded with error state');
      }

      if (await loadingElement.isVisible({ timeout: 1000 }).catch(() => false)) {
        console.log('Loading spinner found, waiting for it to disappear...');
        await expect(loadingElement).toBeHidden({ timeout: 20000 });
        await expect(this.pageTitle).toBeVisible({ timeout: 10000 });
      } else {
        throw error;
      }
    }

    // Verify filter panel is visible
    try {
      await expect(this.searchCriteria).toBeVisible({ timeout: 10000 });
    } catch (error) {
      console.log('Search criteria panel not found');
    }
  }

  /**
   * Select campaign from dropdown
   */
  async selectCampaign(searchText: string, selectFirst: boolean = true) {
    // Wait for the control (the clickable part of react-select)
    const control = this.page.locator('.campaign-select__control').first();
    await control.waitFor({ state: 'visible', timeout: 15000 });
    
    // Wait a bit for the async select to finish loading initial campaigns
    await this.page.waitForTimeout(1500);
    
    // Click on the control to open the dropdown
    await control.click();
    await this.page.waitForTimeout(500);

    // Type into the focused input (react-select focuses it automatically)
    await this.page.keyboard.type(searchText);
    await this.page.waitForTimeout(1000);

    if (selectFirst) {
      const firstOption = this.page.locator('.campaign-select__option').first();
      await firstOption.waitFor({ state: 'visible', timeout: 5000 });
      await firstOption.click();
      await this.page.waitForTimeout(500);
    }
  }

  /**
   * Fill session IDs (one per line)
   */
  async fillSessionIds(sessionIds: string[]) {
    const text = sessionIds.join('\n');
    await this.sessionIdsTextarea.fill(text);
    await this.page.waitForTimeout(300);
  }

  /**
   * Click search button
   */
  async clickSearch() {
    await this.searchButton.waitFor({ state: 'visible', timeout: 5000 });
    const isEnabled = await this.searchButton.isEnabled();
    if (!isEnabled) {
      throw new Error('Search button is disabled');
    }
    await this.searchButton.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Click reset button
   */
  async clickReset() {
    await this.resetButton.waitFor({ state: 'visible', timeout: 5000 });
    await this.resetButton.click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Check if search button is enabled
   */
  async isSearchEnabled(): Promise<boolean> {
    try {
      return await this.searchButton.isEnabled({ timeout: 2000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if results are shown
   */
  async hasResults(): Promise<boolean> {
    try {
      const count = await this.tableRows.count();
      return count > 0;
    } catch {
      return false;
    }
  }

  /**
   * Get number of session results
   */
  async getResultsCount(): Promise<number> {
    try {
      return await this.tableRows.count();
    } catch {
      return 0;
    }
  }

  /**
   * Check if loading state is shown
   */
  async isLoading(): Promise<boolean> {
    try {
      return await this.loadingSpinner.isVisible({ timeout: 1000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if empty state is shown
   */
  async isEmptyStateShown(): Promise<boolean> {
    try {
      return await this.emptyState.isVisible({ timeout: 2000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if error message is shown
   */
  async isErrorShown(): Promise<boolean> {
    try {
      return await this.errorMessage.isVisible({ timeout: 2000 });
    } catch {
      return false;
    }
  }

  /**
   * Get session row by index
   */
  getSessionRow(index: number): Locator {
    return this.tableRows.nth(index);
  }

  /**
   * Get session data from row
   */
  async getSessionData(index: number): Promise<{
    sessionId: string;
    rk: string;
    siteId: string;
    creativeId: string;
    clickTime: string;
  }> {
    const row = this.getSessionRow(index);
    const cells = row.locator('td');

    return {
      sessionId: (await cells.nth(1).textContent() || '').trim(),
      rk: (await cells.nth(2).textContent() || '').trim(),
      siteId: (await cells.nth(3).textContent() || '').trim(),
      creativeId: (await cells.nth(4).textContent() || '').trim(),
      clickTime: (await cells.nth(5).textContent() || '').trim(),
    };
  }

  /**
   * Expand session details by index
   */
  async expandSessionDetails(index: number) {
    const row = this.getSessionRow(index);
    const expandButton = row.locator('button').first();
    
    const isVisible = await expandButton.isVisible().catch(() => false);
    if (isVisible) {
      await expandButton.click();
      await this.page.waitForTimeout(300);
    }
  }

  /**
   * Check if session has additional parameters
   */
  async hasAdditionalParameters(index: number): Promise<boolean> {
    const row = this.getSessionRow(index);
    const paramsCell = row.locator('td').last();
    const noParams = await paramsCell.locator('text=No parameters').isVisible().catch(() => false);
    return !noParams;
  }

  /**
   * Get session ID counter value
   */
  async getSessionIdCount(): Promise<{ current: number; max: number }> {
    try {
      const text = await this.sessionIdCounter.textContent();
      const match = text?.match(/(\d+)\s*\/\s*(\d+)/);
      if (match) {
        return {
          current: parseInt(match[1]),
          max: parseInt(match[2]),
        };
      }
    } catch {
      // Counter not visible or not found
    }
    return { current: 0, max: 100 };
  }

  /**
   * Verify form is reset
   */
  async verifyFormReset(): Promise<boolean> {
    const sessionIdsValue = await this.sessionIdsTextarea.inputValue();
    return sessionIdsValue === '';
  }

  /**
   * Get form values
   */
  async getFormValues(): Promise<{
    sessionIds: string;
  }> {
    return {
      sessionIds: await this.sessionIdsTextarea.inputValue(),
    };
  }

  /**
   * Check if campaign is required (validation message)
   */
  async hasCampaignRequiredError(): Promise<boolean> {
    const errorText = this.page.locator('text=Campaign selection is required');
    const infoText = this.page.locator('text=Campaign and session IDs required');
    try {
      return (
        (await errorText.isVisible({ timeout: 1000 })) ||
        (await infoText.isVisible({ timeout: 1000 }))
      );
    } catch {
      return false;
    }
  }

  /**
   * Check if session IDs are required
   */
  async hasSessionIdsRequiredError(): Promise<boolean> {
    const errorText = this.page.locator('text=Session IDs are required');
    try {
      return await errorText.isVisible({ timeout: 1000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if session IDs exceed maximum
   */
  async hasSessionIdsMaxError(): Promise<boolean> {
    const errorText = this.page.locator('text=/Maximum.*session IDs allowed/i');
    try {
      return await errorText.isVisible({ timeout: 1000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if duplicate session IDs error is shown
   */
  async hasDuplicateSessionIdsError(): Promise<boolean> {
    const errorText = this.page.locator('text=/Duplicate session IDs/i');
    try {
      return await errorText.isVisible({ timeout: 1000 });
    } catch {
      return false;
    }
  }
}
