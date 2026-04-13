import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for Postback Monitoring Dashboard
 */
export class PostbackMonitoringPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly searchCriteriaHeading: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly siteIdsInput: Locator;
  readonly searchButton: Locator;
  readonly initialMessage: Locator;
  readonly searchingText: Locator;
  readonly loadingSpinner: Locator;
  readonly loadingMessage: Locator;
  readonly emptyStateMessage: Locator;
  readonly emptyStateIcon: Locator;
  readonly emptyStateSuggestion: Locator;
  readonly actionBarMessage: Locator;
  readonly dataTable: Locator;
  readonly errorMessage: Locator;
  
  // Date Range Picker
  readonly dateRangePicker: Locator;
  readonly dateRangePickerButton: Locator;
  
  // Failed Postback Details Dialog
  readonly failedPostbackDialog: Locator;
  readonly failedPostbackDialogTitle: Locator;
  readonly failedPostbackDialogClose: Locator;
  readonly failedPostbackDialogContent: Locator;
  readonly failedPostbackPagination: Locator;
  readonly failedPostbackPreviousButton: Locator;
  readonly failedPostbackNextButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.getByRole('heading', { name: 'Postback Monitoring Dashboard' });
    this.searchCriteriaHeading = page.getByText('Search Criteria');
    this.fromDateInput = page.locator('#reportDateFrom');
    this.toDateInput = page.locator('#reportDateTo');
    this.siteIdsInput = page.locator('#siteIds');
    this.searchButton = page.getByRole('button', { name: /search/i });
    
    // Initial state
    this.initialMessage = page.getByText(/Set your filters and click "Search" to view postback metrics/i);
    
    // Loading state
    this.searchingText = page.getByText('Searching...');
    this.loadingSpinner = page.getByText(/Loading postback metrics.../i);
    this.loadingMessage = page.getByText(/Loading postback metrics.../i);
    
    // Empty state
    this.emptyStateMessage = page.getByText(/No postback data available/i);
    this.emptyStateIcon = page.locator('svg').filter({ hasText: '' }).first();
    this.emptyStateSuggestion = page.getByText(/Try adjusting your date range or site IDs to find data/i);
    
    // Action bar
    this.actionBarMessage = page.locator('span.text-sm.text-gray-600').first();
    
    // Data display
    this.dataTable = page.locator('table');
    this.errorMessage = page.getByText(/Error Loading Data/i);
    
    // Date Range Picker
    this.dateRangePicker = page.locator('button:has-text("Select date range"), button:has-text("~")').first();
    this.dateRangePickerButton = page.locator('button:has-text("Select date range"), button:has-text("~")').first();
    
    // Failed Postback Details Dialog
    this.failedPostbackDialog = page.getByRole('dialog');
    this.failedPostbackDialogTitle = page.getByText('Failed Postback Details');
    this.failedPostbackDialogClose = page.getByRole('button', { name: /close/i });
    this.failedPostbackDialogContent = page.locator('[role="dialog"] .space-y-4');
    this.failedPostbackPagination = page.locator('.flex.items-center.justify-between.mt-4');
    this.failedPostbackPreviousButton = page.getByRole('button', { name: /previous/i });
    this.failedPostbackNextButton = page.getByRole('button', { name: /next/i });
  }

  async navigate() {
    await this.page.goto('/istools/postback-monitoring');
  }

  async waitForLoad() {
    await this.pageTitle.waitFor({ state: 'visible', timeout: 10000 });
  }

  async fillSearchFilters(fromDate: string, toDate: string, siteIds?: string) {
    await this.fromDateInput.fill(fromDate);
    await this.toDateInput.fill(toDate);
    if (siteIds) {
      await this.siteIdsInput.fill(siteIds);
    }
  }

  async clickSearch() {
    await this.searchButton.click();
  }

  async search(fromDate: string, toDate: string, siteIds?: string) {
    await this.fillSearchFilters(fromDate, toDate, siteIds);
    await this.clickSearch();
  }

  async waitForSearchComplete(timeout = 10000) {
    // Wait for loading to disappear
    await this.page.waitForTimeout(500); // Small delay to ensure loading starts
    await this.loadingSpinner.waitFor({ state: 'hidden', timeout });
  }

  async getActionBarText(): Promise<string | null> {
    return await this.actionBarMessage.textContent();
  }

  async isEmptyStateVisible(): Promise<boolean> {
    return await this.emptyStateMessage.isVisible();
  }

  async isLoadingVisible(): Promise<boolean> {
    return await this.loadingSpinner.isVisible();
  }

  async isDataTableVisible(): Promise<boolean> {
    return await this.dataTable.isVisible();
  }

  // ========================================================================
  // Date Range Picker Methods
  // ========================================================================

  async openDateRangePicker(): Promise<void> {
    await this.dateRangePickerButton.click();
  }

  async selectPredefinedRange(rangeName: 'Today' | 'Yesterday' | 'Last 7 Days' | 'Last 30 Days' | 'This Month' | 'Last Month'): Promise<void> {
    await this.openDateRangePicker();
    await this.page.getByText(rangeName, { exact: true }).click();
  }

  async getDateRangeValue(): Promise<string | null> {
    return await this.dateRangePickerButton.textContent();
  }

  async clearDateRange(): Promise<void> {
    await this.openDateRangePicker();
    await this.page.getByRole('button', { name: /clear/i }).click();
  }

  // ========================================================================
  // Failed Postback Details Methods
  // ========================================================================

  async clickFailedPostbackRow(rowIndex: number = 0): Promise<void> {
    const rows = await this.dataTable.locator('tbody tr').all();
    if (rows[rowIndex]) {
      await rows[rowIndex].click();
    }
  }

  async clickFailedPostbackRowByFailureRate(): Promise<void> {
    // Find the first row with failure rate > 0%
    const rows = await this.dataTable.locator('tbody tr').all();
    for (const row of rows) {
      const rowText = await row.textContent();
      if (rowText && rowText.includes('%') && !rowText.includes('0.00%')) {
        await row.click();
        break;
      }
    }
  }

  async isFailedPostbackDialogOpen(): Promise<boolean> {
    return await this.failedPostbackDialog.isVisible();
  }

  async closeFailedPostbackDialog(): Promise<void> {
    await this.failedPostbackDialogClose.click();
  }

  async getFailedPostbackCount(): Promise<number> {
    const cards = await this.failedPostbackDialogContent.locator('.bg-white.border').all();
    return cards.length;
  }

  async getFailedPostbackDetails(index: number = 0): Promise<{
    conversionId: string;
    postbackUrl: string;
    errorMessage: string;
    retryCount: string;
  } | null> {
    const cards = await this.failedPostbackDialogContent.locator('.bg-white.border').all();
    if (!cards[index]) return null;

    const card = cards[index];
    const conversionId = await card.locator('.font-semibold.text-primary').first().textContent();
    const postbackUrl = await card.locator('.break-all.text-sm').first().textContent();
    const errorMessage = await card.locator('.text-red-600').first().textContent();
    const retryCount = await card.locator('.font-semibold.text-orange-600').first().textContent();

    return {
      conversionId: conversionId || '',
      postbackUrl: postbackUrl || '',
      errorMessage: errorMessage || '',
      retryCount: retryCount || '',
    };
  }

  async getCurrentPage(): Promise<string | null> {
    return await this.failedPostbackPagination.locator('span').first().textContent();
  }

  async clickNextPage(): Promise<void> {
    await this.failedPostbackNextButton.click();
  }

  async clickPreviousPage(): Promise<void> {
    await this.failedPostbackPreviousButton.click();
  }

  async isPreviousButtonDisabled(): Promise<boolean> {
    return await this.failedPostbackPreviousButton.isDisabled();
  }

  async isNextButtonDisabled(): Promise<boolean> {
    return await this.failedPostbackNextButton.isDisabled();
  }

  async hasEyeIconOnRow(rowIndex: number = 0): Promise<boolean> {
    const rows = await this.dataTable.locator('tbody tr').all();
    if (!rows[rowIndex]) return false;
    
    const eyeIcon = rows[rowIndex].locator('svg.lucide-eye');
    return await eyeIcon.isVisible();
  }

  async hasClickToViewText(rowIndex: number = 0): Promise<boolean> {
    const rows = await this.dataTable.locator('tbody tr').all();
    if (!rows[rowIndex]) return false;
    
    const text = await rows[rowIndex].textContent();
    return text?.includes('Click to view') || false;
  }
}
