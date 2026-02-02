import { expect, Locator, Page } from '@playwright/test';

/**
 * Page Object Model for Data Refresh Status page
 * Located at /istools/refresh-status
 */
export class RefreshStatusPage {
  readonly page: Page;

  // Page container
  readonly pageContainer: Locator;
  readonly pageTitle: Locator;

  // Summary cards
  readonly summaryTotal: Locator;
  readonly summaryDone: Locator;
  readonly summaryInProgress: Locator;
  readonly summaryPending: Locator;

  // Progress section
  readonly progressSection: Locator;
  readonly progressArc: Locator;
  readonly progressPercentageText: Locator;
  readonly currentProcessingInfo: Locator;
  readonly lastUpdatedInfo: Locator;

  // Tab buttons
  readonly tabConversionConfirmed: Locator;
  readonly tabConversionOccurred: Locator;
  readonly tabClickLog: Locator;

  // Month status table
  readonly monthStatusTable: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly noDataMessage: Locator;

  // Loading and error states
  readonly loadingSpinner: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Page container and title
    this.pageContainer = page.locator('[data-testid="page-container"]').or(page.locator('.min-h-screen')).or(page.locator('main'));
    this.pageTitle = page.locator('h1:has-text("Data Refresh Status")');

    // Summary cards - target by card header text
    this.summaryTotal = page.locator('div').filter({ has: page.locator('h4:text-is("Total")') }).locator('p').first();
    this.summaryDone = page.locator('div').filter({ has: page.locator('h4:text-is("Done")') }).locator('p').first();
    this.summaryInProgress = page.locator('div').filter({ has: page.locator('h4:text-is("In Progress")') }).locator('p').first();
    this.summaryPending = page.locator('div').filter({ has: page.locator('h4:text-is("Pending")') }).locator('p').first();

    // Progress section
    this.progressSection = page.locator('div').filter({ has: page.locator('h4:text-is("Progress")') });
    this.progressArc = page.locator('svg').filter({ has: page.locator('path[stroke="#1f7a4f"]') });
    this.progressPercentageText = page.locator('svg text').filter({ hasText: /%$/ }).first();
    this.currentProcessingInfo = page.locator('p:has-text("Current Processing:")');
    this.lastUpdatedInfo = page.locator('p:has-text("Last Updated:")');

    // Tab buttons
    this.tabConversionConfirmed = page.locator('button:has-text("Conversion Confirmed")');
    this.tabConversionOccurred = page.locator('button:has-text("Conversion Occurred")');
    this.tabClickLog = page.locator('button:has-text("Click Log")');

    // Month status table
    this.monthStatusTable = page.locator('table').first();
    this.tableHeaders = page.locator('thead th');
    this.tableRows = page.locator('tbody tr');
    this.noDataMessage = page.locator('p:has-text("No data available")');

    // Loading and error states
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]')
      .or(page.locator('.animate-spin'))
      .or(page.locator('text=Loading refresh status data...'));
    this.errorMessage = page.locator('div:has-text("Error:")').filter({ hasText: /^Error:/ });
  }

  /**
   * Navigate to the refresh status page
   */
  async navigate(): Promise<void> {
    await this.page.goto('/istools/refresh-status');
    await this.page.waitForLoadState('domcontentloaded');

    const currentUrl = this.page.url();
    if (!currentUrl.includes('/istools/refresh-status')) {
      console.log(`Navigation failed. Expected URL to contain '/istools/refresh-status', but got: ${currentUrl}`);
      await this.page.goto('/istools/refresh-status', { waitUntil: 'networkidle' });
    }
  }

  /**
   * Wait for the page to fully load
   */
  async waitForLoad(): Promise<void> {
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/istools/refresh-status')) {
      console.log(`Wrong page detected. Current URL: ${currentUrl}`);
      await this.page.goto('/istools/refresh-status', { waitUntil: 'networkidle' });
    }

    // Wait for loading spinner to disappear if present
    try {
      const spinnerVisible = await this.loadingSpinner.isVisible({ timeout: 2000 }).catch(() => false);
      if (spinnerVisible) {
        await expect(this.loadingSpinner).toBeHidden({ timeout: 15000 });
      }
    } catch (error) {
      // Loading spinner may not be visible, continue
    }

    // Wait for either page title or error/no-data message
    try {
      await expect(this.pageTitle).toBeVisible({ timeout: 15000 });
    } catch (error) {
      const errorVisible = await this.errorMessage.isVisible({ timeout: 1000 }).catch(() => false);
      if (errorVisible) {
        throw new Error('Page loaded with error state');
      }
      throw error;
    }

    await this.page.waitForLoadState('domcontentloaded');

    // Wait for content to appear (either table, no-data, or error)
    try {
      await Promise.race([
        expect(this.monthStatusTable).toBeVisible({ timeout: 5000 }),
        expect(this.noDataMessage).toBeVisible({ timeout: 5000 }),
        expect(this.errorMessage).toBeVisible({ timeout: 5000 }),
      ]);
    } catch (error) {
      // Check if data is still loading
      const spinnerVisible = await this.loadingSpinner.isVisible({ timeout: 1000 }).catch(() => false);
      if (spinnerVisible) {
        await expect(this.loadingSpinner).toBeHidden({ timeout: 15000 });
      }
    }
  }

  /**
   * Get summary card value by type
   * @param type - The type of summary: 'total' | 'done' | 'inProgress' | 'pending'
   */
  async getSummaryValue(type: 'total' | 'done' | 'inProgress' | 'pending'): Promise<number> {
    let locator: Locator;

    switch (type) {
      case 'total':
        locator = this.summaryTotal;
        break;
      case 'done':
        locator = this.summaryDone;
        break;
      case 'inProgress':
        locator = this.summaryInProgress;
        break;
      case 'pending':
        locator = this.summaryPending;
        break;
    }

    await locator.waitFor({ state: 'visible', timeout: 5000 });
    const text = await locator.textContent();
    return parseInt(text?.trim() || '0', 10);
  }

  /**
   * Get the progress percentage from the arc display
   */
  async getProgressPercentage(): Promise<number> {
    await this.progressPercentageText.waitFor({ state: 'visible', timeout: 5000 });
    const text = await this.progressPercentageText.textContent();
    // Extract number from text like "75%"
    const match = text?.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }

  /**
   * Click on a specific tab
   * @param tabName - The tab to click: 'conversionConfirmed' | 'conversionOccurred' | 'clickLog'
   */
  async clickTab(tabName: 'conversionConfirmed' | 'conversionOccurred' | 'clickLog'): Promise<void> {
    let tabLocator: Locator;

    switch (tabName) {
      case 'conversionConfirmed':
        tabLocator = this.tabConversionConfirmed;
        break;
      case 'conversionOccurred':
        tabLocator = this.tabConversionOccurred;
        break;
      case 'clickLog':
        tabLocator = this.tabClickLog;
        break;
    }

    await tabLocator.waitFor({ state: 'visible', timeout: 5000 });
    await tabLocator.click();
    // Wait for table content to update
    await this.page.waitForTimeout(300);
  }

  /**
   * Get the currently active tab
   */
  async getActiveTab(): Promise<'conversionConfirmed' | 'conversionOccurred' | 'clickLog'> {
    // Active tab has specific classes: bg-black/80 text-white
    const tabs = [
      { name: 'conversionConfirmed' as const, locator: this.tabConversionConfirmed },
      { name: 'conversionOccurred' as const, locator: this.tabConversionOccurred },
      { name: 'clickLog' as const, locator: this.tabClickLog },
    ];

    for (const tab of tabs) {
      const className = await tab.locator.getAttribute('class') || '';
      if (className.includes('bg-black') && className.includes('text-white')) {
        return tab.name;
      }
    }

    // Default to first tab
    return 'conversionConfirmed';
  }

  /**
   * Get the count badge value for a specific tab
   * @param tabName - The tab to get count for
   */
  async getTabCount(tabName: 'conversionConfirmed' | 'conversionOccurred' | 'clickLog'): Promise<number> {
    let tabLocator: Locator;

    switch (tabName) {
      case 'conversionConfirmed':
        tabLocator = this.tabConversionConfirmed;
        break;
      case 'conversionOccurred':
        tabLocator = this.tabConversionOccurred;
        break;
      case 'clickLog':
        tabLocator = this.tabClickLog;
        break;
    }

    const badge = tabLocator.locator('span.rounded-full');
    const isVisible = await badge.isVisible().catch(() => false);

    if (!isVisible) {
      return 0;
    }

    const text = await badge.textContent();
    if (text === '99+') {
      return 100; // Indicates 99+ items
    }
    return parseInt(text?.trim() || '0', 10);
  }

  /**
   * Get the number of rows in the month status table
   */
  async getTableRowCount(): Promise<number> {
    // Check if table is visible first
    const tableVisible = await this.monthStatusTable.isVisible({ timeout: 2000 }).catch(() => false);
    if (!tableVisible) {
      return 0;
    }

    return await this.tableRows.count();
  }

  /**
   * Get all month/status pairs from the table
   */
  async getMonthStatuses(): Promise<Array<{ month: string; status: string }>> {
    const rowCount = await this.getTableRowCount();
    const results: Array<{ month: string; status: string }> = [];

    for (let i = 0; i < rowCount; i++) {
      try {
        const row = this.tableRows.nth(i);
        const monthCell = row.locator('td').nth(0);
        const statusCell = row.locator('td').nth(1);

        const month = (await monthCell.textContent())?.trim() || '';
        const statusBadge = statusCell.locator('span');
        const status = (await statusBadge.textContent())?.trim() || '';

        results.push({ month, status });
      } catch (error) {
        console.log(`Error reading row ${i}: ${error}`);
        continue;
      }
    }

    return results;
  }

  /**
   * Get a specific table row by index
   */
  getTableRow(index: number): Locator {
    return this.tableRows.nth(index);
  }

  /**
   * Get the month value from a specific row
   */
  async getMonthFromRow(index: number): Promise<string> {
    const row = this.getTableRow(index);
    const monthCell = row.locator('td').nth(0);
    return (await monthCell.textContent())?.trim() || '';
  }

  /**
   * Get the status value from a specific row
   */
  async getStatusFromRow(index: number): Promise<string> {
    const row = this.getTableRow(index);
    const statusCell = row.locator('td').nth(1);
    const statusBadge = statusCell.locator('span');
    return (await statusBadge.textContent())?.trim() || '';
  }

  /**
   * Get the current processing info text
   */
  async getCurrentProcessingInfo(): Promise<string> {
    const isVisible = await this.currentProcessingInfo.isVisible({ timeout: 2000 }).catch(() => false);
    if (!isVisible) {
      return '';
    }

    const text = await this.currentProcessingInfo.textContent();
    // Extract the type and month from "Current Processing: Click Log - 2026/01"
    const match = text?.match(/Current Processing:\s*(.+)/);
    return match ? match[1].trim() : '';
  }

  /**
   * Get the last updated text
   */
  async getLastUpdated(): Promise<string> {
    const isVisible = await this.lastUpdatedInfo.isVisible({ timeout: 2000 }).catch(() => false);
    if (!isVisible) {
      return '';
    }

    const text = await this.lastUpdatedInfo.textContent();
    // Extract the date from "Last Updated: Jan 15, 2026"
    const match = text?.match(/Last Updated:\s*(.+)/);
    return match ? match[1].trim() : '';
  }

  /**
   * Check if the loading spinner is visible
   */
  async isLoading(): Promise<boolean> {
    return await this.loadingSpinner.isVisible({ timeout: 1000 }).catch(() => false);
  }

  /**
   * Check if there is an error state
   */
  async hasError(): Promise<boolean> {
    return await this.errorMessage.isVisible({ timeout: 1000 }).catch(() => false);
  }

  /**
   * Get the error message text if present
   */
  async getErrorMessage(): Promise<string> {
    const hasError = await this.hasError();
    if (!hasError) {
      return '';
    }
    return (await this.errorMessage.textContent())?.trim() || '';
  }

  /**
   * Check if no data message is shown
   */
  async isNoDataShown(): Promise<boolean> {
    return await this.noDataMessage.isVisible({ timeout: 1000 }).catch(() => false);
  }

  /**
   * Wait for loading to finish
   */
  async waitForLoading(): Promise<void> {
    await expect(this.loadingSpinner).toBeHidden({ timeout: 15000 });
  }

  /**
   * Check if page has data loaded
   */
  async hasData(): Promise<boolean> {
    const hasError = await this.hasError();
    const isNoData = await this.isNoDataShown();
    const tableRowCount = await this.getTableRowCount();

    return !hasError && !isNoData && tableRowCount > 0;
  }

  /**
   * Get all summary values at once
   */
  async getAllSummaryValues(): Promise<{
    total: number;
    done: number;
    inProgress: number;
    pending: number;
  }> {
    const [total, done, inProgress, pending] = await Promise.all([
      this.getSummaryValue('total'),
      this.getSummaryValue('done'),
      this.getSummaryValue('inProgress'),
      this.getSummaryValue('pending'),
    ]);

    return { total, done, inProgress, pending };
  }

  /**
   * Verify summary values are consistent
   * total should equal done + inProgress + pending
   */
  async verifySummaryConsistency(): Promise<boolean> {
    const summary = await this.getAllSummaryValues();
    return summary.total === summary.done + summary.inProgress + summary.pending;
  }

  /**
   * Get all tab counts at once
   */
  async getAllTabCounts(): Promise<{
    conversionConfirmed: number;
    conversionOccurred: number;
    clickLog: number;
  }> {
    const [conversionConfirmed, conversionOccurred, clickLog] = await Promise.all([
      this.getTabCount('conversionConfirmed'),
      this.getTabCount('conversionOccurred'),
      this.getTabCount('clickLog'),
    ]);

    return { conversionConfirmed, conversionOccurred, clickLog };
  }

  /**
   * Find rows with a specific status
   * @param status - The status to filter by: 'pending' | 'in-progress' | 'done'
   */
  async getRowsWithStatus(status: 'pending' | 'in-progress' | 'done'): Promise<number[]> {
    const rowCount = await this.getTableRowCount();
    const matchingIndices: number[] = [];

    const statusLabels: Record<string, string[]> = {
      'pending': ['Pending'],
      'in-progress': ['In Progress'],
      'done': ['Done'],
    };

    const expectedLabels = statusLabels[status];

    for (let i = 0; i < rowCount; i++) {
      try {
        const rowStatus = await this.getStatusFromRow(i);
        if (expectedLabels.some(label => rowStatus.includes(label))) {
          matchingIndices.push(i);
        }
      } catch (error) {
        continue;
      }
    }

    return matchingIndices;
  }

  /**
   * Check if a status badge exists in the table with given status
   */
  async hasStatusBadge(status: 'pending' | 'in-progress' | 'done'): Promise<boolean> {
    const statusConfig: Record<string, { label: string; bgClass: string }> = {
      'pending': { label: 'Pending', bgClass: 'bg-gray-100' },
      'in-progress': { label: 'In Progress', bgClass: 'bg-blue-100' },
      'done': { label: 'Done', bgClass: 'bg-green-100' },
    };

    const config = statusConfig[status];
    const badge = this.monthStatusTable.locator(`span:has-text("${config.label}")`);
    return await badge.first().isVisible({ timeout: 1000 }).catch(() => false);
  }
}
