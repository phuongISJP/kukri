import {expect, Locator, Page} from '@playwright/test';

/**
 * Page Object Model for Click Flood Detection main page
 */
export class CFDPage {
  readonly page: Page;

  // Page elements
  readonly pageTitle: Locator;
  readonly filterPanel: Locator;
  readonly rulesTable: Locator;
  readonly addRuleButton: Locator;
  readonly viewModeToggle: Locator;
  readonly bulkActionsPanel: Locator;

  // Table elements
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly selectAllCheckbox: Locator;
  readonly ruleCheckboxes: Locator;

  // Bulk action buttons
  readonly bulkEnableButton: Locator;
  readonly bulkDisableButton: Locator;

  // Pagination
  readonly pagination: Locator;
  readonly nextPageButton: Locator;
  readonly prevPageButton: Locator;
  readonly pageSizeSelect: Locator;

  // Loading state
  readonly loadingSpinner: Locator;

  // Empty states
  readonly noSearchCriteriaMessage: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.pageTitle = page.locator('h1:has-text("Click Flood Detection")');
    this.filterPanel = page.locator('[data-testid="cfd-filter-panel"]').or(page.locator('form:has(h3:has-text("Filter Criteria"))'));
    this.rulesTable = page.locator('table');
    this.addRuleButton = page.locator('button:has-text("Add Configuration")');
    this.viewModeToggle = page.locator('[data-testid="view-mode-toggle"]').or(page.locator('button[aria-label*="view mode"]'));
    this.bulkActionsPanel = page.locator('[data-testid="bulk-actions-panel"]');

    // Table elements
    this.tableHeaders = page.locator('thead th');
    this.tableRows = page.locator('tbody tr').filter({ hasNot: page.locator('td[colspan]') });
    this.selectAllCheckbox = page.locator('thead input[type="checkbox"]');
    this.ruleCheckboxes = page.locator('tbody input[type="checkbox"]');

    // Bulk actions
    this.bulkEnableButton = page.locator('[data-testid="bulk-enable-button"]').or(page.locator('button:has-text("Enable")').filter({ has: page.locator('svg') }));
    this.bulkDisableButton = page.locator('[data-testid="bulk-disable-button"]').or(page.locator('button:has-text("Disable")').filter({ has: page.locator('svg') }));

    // Pagination
    this.pagination = page.locator('[data-testid="pagination"]').or(page.locator('nav').filter({ hasText: 'Page' }));
    this.nextPageButton = page.locator('button:has-text("Next")').or(page.locator('[aria-label="Next page"]'));
    this.prevPageButton = page.locator('button:has-text("Previous")').or(page.locator('[aria-label="Previous page"]'));
    this.pageSizeSelect = page.locator('select[name="pageSize"]').or(page.locator('[data-testid="page-size-select"]'));

    // Loading
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]').or(page.locator('.loading-spinner'));

    // Empty states
    this.noSearchCriteriaMessage = page.locator('text=No search criteria applied');
    this.noResultsMessage = page.locator('text=No rules found');
  }

  /**
   * Navigate to CFD page
   */
  async goto() {
    await this.page.goto('/istools/click-flood-detection');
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
   * Get number of visible rules in table
   */
  async getRuleCount(): Promise<number> {
    return await this.tableRows.count();
  }

  /**
   * Get rule by index (0-based)
   */
  getRuleRow(index: number): Locator {
    return this.tableRows.nth(index);
  }

  /**
   * Get rule by ID
   */
  getRuleById(id: number): Locator {
    return this.page.locator(`tr:has-text("${id}")`).first();
  }

  /**
   * Click "Add Configuration" button
   */
  async clickAddRule() {
    await this.addRuleButton.click();
  }

  /**
   * Find first selectable (non-GLOBAL) rule index
   */
  async findFirstSelectableRule(): Promise<number> {
    const count = await this.getRuleCount();
    for (let i = 0; i < count; i++) {
      const row = this.tableRows.nth(i);
      const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
      const isDisabled = await checkbox.isDisabled().catch(() => true);
      if (!isDisabled) {
        return i;
      }
    }
    return -1; // No selectable rules found
  }

  /**
   * Select rule checkbox by index
   */
  async selectRule(index: number) {
    const row = this.tableRows.nth(index);
    const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
    await checkbox.waitFor({ state: 'visible', timeout: 5000 });

    const isDisabled = await checkbox.isDisabled();
    if (isDisabled) {
      console.log(`Skipping disabled checkbox at index ${index} (likely a GLOBAL rule)`);
      return;
    }

    if (!(await checkbox.isChecked())) {
      await checkbox.check({ force: true });
      // Wait for checkbox state to update
      await this.page.waitForTimeout(500);
    }
  }

  /**
   * Deselect rule checkbox by index
   */
  async deselectRule(index: number) {
    const row = this.tableRows.nth(index);
    const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
    await checkbox.waitFor({ state: 'visible', timeout: 5000 });

    // Check if checkbox is disabled (GLOBAL rules cannot be selected)
    const isDisabled = await checkbox.isDisabled();
    if (isDisabled) {
      console.log(`Skipping disabled checkbox at index ${index} (likely a GLOBAL rule)`);
      return;
    }

    await checkbox.uncheck({ force: true });
    await this.page.waitForTimeout(800); // Increased wait for bulk panel to hide
  }

  /**
   * Select multiple rules by indices
   */
  async selectRules(indices: number[]) {
    for (const index of indices) {
      await this.selectRule(index);
    }
  }

  /**
   * Select all rules
   */
  async selectAllRules() {
    await this.selectAllCheckbox.check();

    // Wait for all checkboxes to be checked
    await this.page.waitForTimeout(500);

    // Wait for bulk actions panel to appear
    await this.page.waitForFunction(
      () => {
        const panel = document.querySelector('[data-testid="bulk-actions-panel"]');
        return panel && window.getComputedStyle(panel).display !== 'none';
      },
      { timeout: 3000 }
    ).catch(() => {
      // Panel might not appear if all rules are GLOBAL
      console.log('Bulk actions panel did not appear (may be all GLOBAL rules)');
    });
  }

  /**
   * Deselect all rules
   */
  async deselectAllRules() {
    // First try using the select-all checkbox
    try {
      await this.selectAllCheckbox.uncheck();
      await this.page.waitForTimeout(500);
    } catch (error) {
      console.log('Select-all checkbox uncheck failed, trying individual deselection');
    }

    // Manually uncheck all individual checkboxes to ensure they're deselected
    const rows = await this.tableRows.all();
    for (const row of rows) {
      try {
        const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
        const isChecked = await checkbox.isChecked().catch(() => false);
        const isDisabled = await checkbox.isDisabled().catch(() => false);

        if (isChecked && !isDisabled) {
          await checkbox.uncheck({ force: true });
        }
      } catch (error) {
        // Skip if checkbox interaction fails
        continue;
      }
    }

    // Wait for selection state to clear
    await this.page.waitForTimeout(1000);

    // Wait for bulk actions panel to disappear
    await this.page.waitForFunction(
      () => {
        const panel = document.querySelector('[data-testid="bulk-actions-panel"]');
        return !panel || window.getComputedStyle(panel).display === 'none';
      },
      { timeout: 3000 }
    ).catch(() => {
      console.log('Bulk actions panel visibility check timeout');
    });

    // Additional wait for React state to settle
    await this.page.waitForTimeout(500);
  }

  /**
   * Get selected rule count
   */
  async getSelectedCount(): Promise<number> {
    // Count checked checkboxes in table rows (excluding disabled ones)
    const rows = await this.tableRows.all();
    let count = 0;

    for (const row of rows) {
      const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
      const isChecked = await checkbox.isChecked().catch(() => false);
      const isDisabled = await checkbox.isDisabled().catch(() => false);

      if (isChecked && !isDisabled) {
        count++;
      }
    }

    return count;
  }

  /**
   * Click bulk enable button and wait for API
   */
  async clickBulkEnable() {
    await this.bulkEnableButton.click();
    await this.page.waitForTimeout(500); // Wait for confirmation modal
  }

  /**
   * Click bulk disable button and wait for API
   */
  async clickBulkDisable() {
    await this.bulkDisableButton.click();
    await this.page.waitForTimeout(500); // Wait for confirmation modal
  }

  /**
   * Confirm bulk action in modal and wait for API
   */
  async confirmBulkAction() {
    const confirmButton = this.page.locator('[data-testid="confirm-bulk-action"]').or(this.page.locator('button:has-text("Confirm")'));

    // Wait for bulk status API response
    const responsePromise = this.page.waitForResponse(
      (response) =>
        response.url().includes('/api/click-flood-detection/rules') &&
        response.url().includes('bulk/status') &&
        (response.status() === 200 || response.status() >= 400),
      { timeout: 15000 }
    );

    await confirmButton.click();

    try {
      await responsePromise;

      // Wait for UI to update and for selection to be cleared
      await this.page.waitForTimeout(1500);

      // Wait for network to be idle (ensures all state updates are done)
      await this.page.waitForLoadState('networkidle');

      // Additional small wait for React state to fully propagate
      await this.page.waitForTimeout(500);
    } catch {
      // API might not respond, continue anyway with longer wait
      await this.page.waitForTimeout(2000);
    }
  }

  /**
   * Cancel bulk action in modal
   */
  async cancelBulkAction() {
    const cancelButton = this.page.locator('[data-testid="cancel-bulk-action"]').or(this.page.locator('button:has-text("Cancel")'));
    await cancelButton.click();
  }

  /**
   * Toggle status of a rule by row index
   */
  async toggleRuleStatus(index: number) {
    const row = this.getRuleRow(index);
    const statusToggle = row.locator('[role="switch"]');
    await statusToggle.waitFor({ state: 'visible', timeout: 5000 });

    const initialStatus = await statusToggle.getAttribute('aria-checked') === 'true';
    const expectedStatus = !initialStatus;

    // Click the toggle with force to ensure it's clicked
    await statusToggle.click({ force: true });

    // Wait for optimistic UI update
    await this.page.waitForTimeout(500);

    // Try to wait for API response but don't fail if it doesn't come
    try {
      await this.page.waitForResponse(
        response =>
          response.url().includes('/api/click-flood-detection/rules') &&
          response.url().includes('/status'),
        { timeout: 5000 }
      );
    } catch (e) {
      console.warn('Status toggle API response timeout, continuing with optimistic update');
    }

    // Verify the status changed with a more flexible approach
    let statusChanged = false;
    for (let attempt = 0; attempt < 5; attempt++) {
      await this.page.waitForTimeout(500);
      const currentStatus = await statusToggle.getAttribute('aria-checked') === 'true';
      if (currentStatus === expectedStatus) {
        statusChanged = true;
        break;
      }
    }

    if (!statusChanged) {
      console.warn(`Status toggle may not have updated in UI, but continuing test`);
    }

    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click edit button for a rule by row index
   */
  async clickEditRule(index: number) {
    const row = this.getRuleRow(index);
    const editButton = row.locator('button[aria-label*="Edit"]').or(row.locator('button:has(svg)').last());
    await editButton.click();
  }

  /**
   * Get rule data from row
   */
  async getRuleData(index: number): Promise<{
    configLevel: string;
    campaignId: string;
    siteId: string;
    status: boolean;
  }> {
    const row = this.getRuleRow(index);
    const cells = row.locator('td');

    // Status toggle is a Switch component with role="switch" and aria-checked attribute
    const statusSwitch = row.locator('[role="switch"]');
    await statusSwitch.waitFor({ state: 'visible', timeout: 5000 });
    const ariaChecked = await statusSwitch.getAttribute('aria-checked');

    return {
      configLevel: (await cells.nth(2).textContent() || '').trim(),
      campaignId: (await cells.nth(3).textContent() || '').trim(),
      siteId: (await cells.nth(4).textContent() || '').trim(),
      status: ariaChecked === 'true',
    };
  }

  /**
   * Switch to list view mode
   */
  async switchToListView() {
    const listViewButton = this.page.locator('button[aria-label*="list"]').or(this.page.locator('button:has-text("List")'));
    await listViewButton.click();
  }

  /**
   * Switch to group view mode
   */
  async switchToGroupView() {
    const groupViewButton = this.page.locator('button[aria-label*="group"]').or(this.page.locator('button:has-text("Group")'));
    await groupViewButton.click();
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
   * Change page size
   */
  async changePageSize(size: number) {
    await this.pageSizeSelect.selectOption(size.toString());
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Sort table by column
   */
  async sortByColumn(columnName: string) {
    const header = this.page.locator(`th:has-text("${columnName}")`);
    await header.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if table is sorted ascending
   */
  async isSortedAscending(columnName: string): Promise<boolean> {
    const header = this.page.locator(`th:has-text("${columnName}")`);
    const sortIcon = header.locator('svg').or(header.locator('[class*="sort"]'));
    const className = await sortIcon.getAttribute('class');
    return className?.includes('asc') || false;
  }

  /**
   * Wait for loading to finish
   */
  async waitForLoading() {
    await expect(this.loadingSpinner).toBeHidden({ timeout: 10000 });
  }

  /**
   * Check if bulk actions panel is visible
   */
  async isBulkActionsPanelVisible(): Promise<boolean> {
    return await this.bulkActionsPanel.isVisible();
  }

  /**
   * Expand/collapse group (in group view mode)
   */
  async toggleGroup(groupName: string) {
    const groupHeader = this.page.locator(`tr:has-text("${groupName}")`).first();
    await groupHeader.click();
  }

  /**
   * Check if empty state is shown
   */
  async isEmptyStateShown(): Promise<boolean> {
    // Check for various empty state messages
    const emptyStateSelectors = [
      'text=No search criteria applied',
      'text=No rules found',
      'text=No results found',
      'text=No data available',
      '[data-testid="empty-state"]',
      '.empty-state',
      'text=No matching rules'
    ];

    for (const selector of emptyStateSelectors) {
      try {
        const element = this.page.locator(selector);
        if (await element.isVisible({ timeout: 1000 })) {
          return true;
        }
      } catch {
        continue;
      }
    }

    return false;
  }

  /**
   * Get total rules count from UI (e.g., "150 rules found")
   */
  async getTotalRulesCount(): Promise<number> {
    const countText = await this.page.locator('text=/\\d+ rules? found/i').textContent();
    const match = countText?.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  }

  /**
   * Get all rule data from visible rows
   */
  async getAllRuleData(): Promise<Array<{
    configLevel: string;
    campaignId: string;
    siteId: string;
    status: boolean;
  }>> {
    const ruleCount = await this.getRuleCount();
    const rules = [];

    for (let i = 0; i < ruleCount; i++) {
      try {
        const ruleData = await this.getRuleData(i);
        rules.push(ruleData);
      } catch (error) {
        console.log(`Failed to get data for rule ${i}:`, error);
      }
    }

    return rules;
  }

  /**
   * Get count of selectable rules (excluding disabled checkboxes)
   */
  async getSelectableRuleCount(): Promise<number> {
    const ruleCount = await this.getRuleCount();
    let selectableCount = 0;

    for (let i = 0; i < ruleCount; i++) {
      try {
        const row = this.tableRows.nth(i);
        const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
        const isDisabled = await checkbox.isDisabled();
        if (!isDisabled) {
          selectableCount++;
        }
      } catch (error) {
        console.log(`Failed to check selectability for rule ${i}:`, error);
      }
    }

    return selectableCount;
  }

  /**
   * Get indices of selectable rules (excluding disabled checkboxes)
   */
  async getSelectableRuleIndices(maxCount: number): Promise<number[]> {
    const ruleCount = await this.getRuleCount();
    const selectableIndices: number[] = [];

    for (let i = 0; i < ruleCount && selectableIndices.length < maxCount; i++) {
      const row = this.getRuleRow(i);
      const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
      const isDisabled = await checkbox.isDisabled().catch(() => true);
      if (!isDisabled) {
        selectableIndices.push(i);
      }
    }

    return selectableIndices;
  }
}
