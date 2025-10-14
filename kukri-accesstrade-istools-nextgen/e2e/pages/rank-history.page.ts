import {expect, Locator, Page} from '@playwright/test';

/**
 * Page Object Model for Rank History Report main page
 */
export class RankHistoryPage {
  readonly page: Page;

  // Page elements
  readonly pageTitle: Locator;
  readonly filterPanel: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly actionBar: Locator;
  readonly exportButton: Locator;

  // Table elements
  readonly resultsTable: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly selectAllCheckbox: Locator;
  readonly publisherCheckboxes: Locator;

  // Expandable rows
  readonly expandButtons: Locator;
  readonly monthlyRecordsTables: Locator;

  // Pagination
  readonly pagination: Locator;
  readonly nextPageButton: Locator;
  readonly prevPageButton: Locator;
  readonly pageSizeSelect: Locator;
  readonly pageInfo: Locator;

  // Loading state
  readonly loadingSpinner: Locator;

  // Empty states
  readonly noSearchMessage: Locator;
  readonly noResultsMessage: Locator;

  // Error states
  readonly errorMessage: Locator;

  // Results counter
  readonly resultsCounter: Locator;
  readonly selectedCounter: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.pageTitle = page.locator('h1:has-text("Rank History Report")');
    this.filterPanel = page.locator('form').first();
    this.searchButton = page.locator('button[type="submit"]:has-text("Search")');
    this.resetButton = page.locator('button:has-text("Reset")');
    this.actionBar = page.locator('div').filter({ hasText: 'publishers found' }).first();
    this.exportButton = page.locator('button:has-text("Export CSV")');

    // Table elements
    this.resultsTable = page.locator('table');
    this.tableHeaders = page.locator('thead th');
    this.tableRows = page.locator('tbody tr').filter({ hasNot: page.locator('td[colspan]') });
    this.selectAllCheckbox = page.locator('thead input[type="checkbox"]').first();
    this.publisherCheckboxes = page.locator('tbody tr').filter({ hasNot: page.locator('td[colspan]') }).locator('input[type="checkbox"]');

    // Expandable rows
    this.expandButtons = page.locator('tbody tr').filter({ hasNot: page.locator('td[colspan]') }).locator('button').first();
    this.monthlyRecordsTables = page.locator('tbody tr:has(td[colspan])');

    // Pagination
    this.pagination = page.locator('[data-testid="publisher-pagination"]').or(page.locator('nav').filter({ hasText: /Page|of/ }));
    this.nextPageButton = page.locator('[data-testid="publisher-pagination-next"]').or(page.locator('button:has-text("Next")').or(page.locator('button[aria-label*="next"]')));
    this.prevPageButton = page.locator('[data-testid="publisher-pagination-previous"]').or(page.locator('button:has-text("Previous")').or(page.locator('button[aria-label*="previous"]')));
    this.pageSizeSelect = page.locator('select').filter({ hasText: /10|25|50|100/ });
    this.pageInfo = page.locator('text=/Page \\d+ of \\d+/i');

    // Loading
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]').or(page.locator('.animate-spin'));

    // Empty states - more flexible selectors
    this.noSearchMessage = page.locator('text=/No search performed|Ready to search|Please enter search criteria|Start by entering/i')
      .or(page.locator('[data-testid="empty-state"]'))
      .or(page.locator('.empty-state'));
    this.noResultsMessage = page.locator('text=/No publishers found|No results found|No data available|No records/i')
      .or(page.locator('[data-testid="no-results"]'))
      .or(page.locator('.no-results'));

    // Error states
    this.errorMessage = page.locator('[role="alert"]').or(page.locator('.bg-red-50'));

    // Results counter
    this.resultsCounter = page.locator('text=/\\d+ publishers? found/i');
    this.selectedCounter = page.locator('text=/\\d+ selected/i');
  }

  /**
   * Navigate to Rank History Report page
   */
  async goto() {
    await this.page.goto('/istools/rank-history-report');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for page to load
   */
  async waitForLoad() {
    await expect(this.pageTitle).toBeVisible({ timeout: 10000 });
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get number of visible publisher rows in table
   */
  async getPublisherCount(): Promise<number> {
    try {
      return await this.tableRows.count();
    } catch {
      return 0;
    }
  }

  /**
   * Get publisher row by index (0-based)
   */
  getPublisherRow(index: number): Locator {
    return this.tableRows.nth(index);
  }

  /**
   * Get publisher row by ID
   */
  getPublisherById(publisherId: string): Locator {
    return this.tableRows.filter({ hasText: publisherId }).first();
  }

  /**
   * Select publisher checkbox by index
   */
  async selectPublisher(index: number) {
    const checkbox = this.tableRows.nth(index).locator('input[type="checkbox"]').first();
    await checkbox.check();
  }

  /**
   * Select multiple publishers by indices
   */
  async selectPublishers(indices: number[]) {
    for (const index of indices) {
      await this.selectPublisher(index);
    }
  }

  /**
   * Select all publishers
   */
  async selectAllPublishers() {
    await this.selectAllCheckbox.check();
  }

  /**
   * Deselect all publishers
   */
  async deselectAllPublishers() {
    await this.selectAllCheckbox.uncheck();
  }

  /**
   * Get selected publisher count
   */
  async getSelectedCount(): Promise<number> {
    const checkedBoxes = await this.publisherCheckboxes.filter({ hasText: '' }).evaluateAll(
      (checkboxes) => checkboxes.filter((cb: any) => (cb as HTMLInputElement).checked).length
    );
    return checkedBoxes;
  }

  /**
   * Expand publisher row to show monthly records
   */
  async expandPublisher(index: number) {
    const publisherData = await this.getPublisherData(index);
    const expandButton = this.page.locator(`[data-testid="publisher-expand-${publisherData.publisherId}"]`);
    await expandButton.click();
    await this.page.waitForTimeout(300); // Wait for expansion animation
  }

  /**
   * Collapse publisher row
   */
  async collapsePublisher(index: number) {
    const publisherData = await this.getPublisherData(index);
    const expandButton = this.page.locator(`[data-testid="publisher-expand-${publisherData.publisherId}"]`);
    await expandButton.click();
    await this.page.waitForTimeout(300); // Wait for collapse animation
  }

  /**
   * Check if publisher row is expanded
   */
  async isPublisherExpanded(index: number): Promise<boolean> {
    // Check if the next row (sibling) is a colspan row (expanded content)
    const expandedContent = this.tableRows.nth(index).locator('+ tr td[colspan]');
    return await expandedContent.isVisible().catch(() => false);
  }

  /**
   * Get monthly records table for expanded publisher
   */
  getMonthlyRecordsTable(publisherIndex: number): Locator {
    return this.tableRows.nth(publisherIndex).locator('+ tr table');
  }

  /**
   * Get publisher data from row
   */
  async getPublisherData(index: number): Promise<{
    publisherId: string;
    status: string;
    sitesCount: string;
    recentChanges: string;
  }> {
    const row = this.getPublisherRow(index);
    const cells = row.locator('td');

    return {
      publisherId: await cells.nth(2).textContent() || '',
      status: await cells.nth(3).textContent() || '',
      sitesCount: await cells.nth(4).textContent() || '',
      recentChanges: await cells.nth(5).textContent() || '',
    };
  }

  /**
   * Click export CSV button
   */
  async clickExport() {
    await this.exportButton.click();
  }

  /**
   * Check if export button is enabled
   */
  async isExportEnabled(): Promise<boolean> {
    return await this.exportButton.isEnabled();
  }

  /**
   * Navigate to next page
   */
  async goToNextPage() {
    await this.nextPageButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Navigate to previous page
   */
  async goToPreviousPage() {
    await this.prevPageButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if next page button is enabled
   */
  async isNextPageEnabled(): Promise<boolean> {
    return await this.nextPageButton.isEnabled();
  }

  /**
   * Check if previous page button is enabled
   */
  async isPreviousPageEnabled(): Promise<boolean> {
    return await this.prevPageButton.isEnabled();
  }

  /**
   * Change page size
   */
  async changePageSize(size: number) {
    await this.pageSizeSelect.selectOption(size.toString());
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get current page info (e.g., "Page 1 of 5")
   */
  async getPageInfo(): Promise<string> {
    return await this.pageInfo.textContent() || '';
  }

  /**
   * Get total results count from UI
   */
  async getTotalResultsCount(): Promise<number> {
    const countText = await this.resultsCounter.textContent().catch(() => '0');
    const match = countText?.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }

  /**
   * Wait for loading to finish
   */
  async waitForLoading() {
    await expect(this.loadingSpinner).toBeHidden({ timeout: 15000 });
  }

  /**
   * Check if empty state is shown
   */
  async isEmptyStateShown(): Promise<boolean> {
    // Check for various empty state indicators
    const hasNoSearchMessage = await this.noSearchMessage.isVisible().catch(() => false);
    const hasNoResultsMessage = await this.noResultsMessage.isVisible().catch(() => false);
    const hasNoTableRows = (await this.tableRows.count()) === 0;
    const hasNoResultsCounter = !(await this.resultsCounter.isVisible().catch(() => false));

    return hasNoSearchMessage || hasNoResultsMessage || (hasNoTableRows && hasNoResultsCounter);
  }

  /**
   * Check if error message is shown
   */
  async isErrorShown(): Promise<boolean> {
    return await this.errorMessage.isVisible().catch(() => false);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.errorMessage.textContent() || '';
  }

  /**
   * Check if results are displayed
   */
  async hasResults(): Promise<boolean> {
    const count = await this.getPublisherCount();
    return count > 0;
  }

  /**
   * Check if loading spinner is visible
   */
  async isLoading(): Promise<boolean> {
    return await this.loadingSpinner.isVisible().catch(() => false);
  }
}
