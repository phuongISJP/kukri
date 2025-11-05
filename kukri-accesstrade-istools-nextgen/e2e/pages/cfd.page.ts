import {expect, Locator, Page} from '@playwright/test';

export class CFDPage {
  readonly page: Page;

  readonly pageTitle: Locator;
  readonly filterPanel: Locator;
  readonly rulesTable: Locator;
  readonly addRuleButton: Locator;
  readonly viewModeToggle: Locator;
  readonly bulkActionsPanel: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly selectAllCheckbox: Locator;
  readonly ruleCheckboxes: Locator;
  readonly bulkEnableButton: Locator;
  readonly bulkDisableButton: Locator;
  readonly pagination: Locator;
  readonly nextPageButton: Locator;
  readonly prevPageButton: Locator;
  readonly pageSizeSelect: Locator;
  readonly loadingSpinner: Locator;
  readonly noSearchCriteriaMessage: Locator;
  readonly noResultsMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.pageTitle = page.locator('h1:has-text("Click Flood Detection")');
    this.filterPanel = page.locator('[data-testid="cfd-filter-panel"]').or(page.locator('form:has(h3:has-text("Filter Criteria"))'));
    this.rulesTable = page.locator('table').first();
    this.addRuleButton = page.locator('button:has-text("Add Configuration")');
    this.viewModeToggle = page.locator('[data-testid="view-mode-toggle"]').or(page.locator('button[aria-label*="view mode"]'));
    this.bulkActionsPanel = page.locator('[data-testid="bulk-actions-panel"]');

    this.tableHeaders = page.locator('thead th');
    this.tableRows = page.locator('tbody tr').filter({ hasNot: page.locator('td[colspan]') });
    this.selectAllCheckbox = page.locator('div.overflow-x-auto table thead input[type="checkbox"]').first();
    this.ruleCheckboxes = page.locator('input[type="checkbox"]').filter({ hasNot: page.locator('[disabled]') });

    this.bulkEnableButton = page.locator('[data-testid="bulk-enable-button"]').or(page.locator('button:has-text("Enable")').filter({ has: page.locator('svg') }));
    this.bulkDisableButton = page.locator('[data-testid="bulk-disable-button"]').or(page.locator('button:has-text("Disable")').filter({ has: page.locator('svg') }));

    this.pagination = page.locator('[data-testid="pagination"]').or(page.locator('nav').filter({ hasText: 'Page' }));
    this.nextPageButton = page.locator('button:has-text("Next")').or(page.locator('[aria-label="Next page"]'));
    this.prevPageButton = page.locator('button:has-text("Previous")').or(page.locator('[aria-label="Previous page"]'));
    this.pageSizeSelect = page.locator('select[name="pageSize"]').or(page.locator('[data-testid="page-size-select"]'));

    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]').or(page.locator('.loading-spinner'));

    this.noSearchCriteriaMessage = page.locator('text=No search criteria applied');
    this.noResultsMessage = page.locator('text=No configuration(s) found');
  }

  /**
   * Navigate to CFD page
   */
  async goto() {
    await this.page.goto('/istools/click-flood-detection');
    await this.page.waitForLoadState('networkidle');

    const currentUrl = this.page.url();
    if (!currentUrl.includes('/istools/click-flood-detection')) {
      console.log(`Navigation failed. Expected URL to contain '/istools/click-flood-detection', but got: ${currentUrl}`);
      await this.page.goto('/istools/click-flood-detection', { waitUntil: 'networkidle' });
    }
  }

  /**
   * Wait for page to load
   */
  async waitForLoad() {
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/istools/click-flood-detection')) {
      console.log(`Wrong page detected. Current URL: ${currentUrl}`);
      await this.page.goto('/istools/click-flood-detection', { waitUntil: 'networkidle' });
    }

    try {
      await expect(this.pageTitle).toBeVisible({ timeout: 15000 });
    } catch (error) {
      const errorElement = this.page.locator('text=Error Loading Configurations');
      const loadingElement = this.page.locator('[data-testid="loading-spinner"], .loading-spinner');

      console.log('Page title not found, checking for error or loading states...');

      if (await errorElement.isVisible({ timeout: 1000 }).catch(() => false)) {
        throw new Error('Page loaded with error state: Error Loading Configurations');
      }

      if (await loadingElement.isVisible({ timeout: 1000 }).catch(() => false)) {
        console.log('Loading spinner found, waiting for it to disappear...');
        await expect(loadingElement).toBeHidden({ timeout: 10000 });
        await expect(this.pageTitle).toBeVisible({ timeout: 5000 });
      } else {
        const anyH1 = await this.page.locator('h1').textContent();
        console.log('Any h1 found:', anyH1);
        console.log('Current URL:', this.page.url());

        throw error;
      }
    }

    await this.page.waitForLoadState('networkidle');

    try {
      await Promise.race([
        expect(this.rulesTable).toBeVisible({ timeout: 5000 }),
        expect(this.noSearchCriteriaMessage).toBeVisible({ timeout: 5000 }),
        expect(this.noResultsMessage).toBeVisible({ timeout: 5000 }),
      ]);
    } catch (error) {
      console.log('Neither table nor empty state found, checking if data is still loading...');
      const loadingElement = this.page.locator('[data-testid="loading-spinner"], .loading-spinner');
      if (await loadingElement.isVisible({ timeout: 1000 }).catch(() => false)) {
        await expect(loadingElement).toBeHidden({ timeout: 10000 });
        await Promise.race([
          expect(this.rulesTable).toBeVisible({ timeout: 3000 }),
          expect(this.noSearchCriteriaMessage).toBeVisible({ timeout: 3000 }),
          expect(this.noResultsMessage).toBeVisible({ timeout: 3000 }),
        ]).catch(() => {
          console.log('Warning: Neither table nor empty state visible after loading completed');
        });
      }
    }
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
    return -1;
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
      return;
    }

    if (!(await checkbox.isChecked())) {
      await checkbox.check({ force: true });
      await this.page.waitForTimeout(400);
      
      const isNowChecked = await checkbox.isChecked();
      if (!isNowChecked) {
        await checkbox.check({ force: true });
        await this.page.waitForTimeout(400);
      }
    }
  }

  /**
   * Deselect rule checkbox by index
   */
  async deselectRule(index: number) {
    const row = this.tableRows.nth(index);
    const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
    await checkbox.waitFor({ state: 'visible', timeout: 5000 });

    const isDisabled = await checkbox.isDisabled();
    if (isDisabled) {
      return;
    }

    const isChecked = await checkbox.isChecked();
    if (!isChecked) {
      return;
    }

    await checkbox.uncheck({ force: true });
    
    await this.page.waitForTimeout(200);
  }

  /**
   * Select multiple rules by indices
   */
  async selectRules(indices: number[]) {
    for (const index of indices) {
      await this.selectRule(index);
      await this.page.waitForTimeout(200);
    }
  }

  /**
   * Select all rules - automatically switches to List View
   */
  async selectAllRules() {
    await this.switchToListView();
    await this.page.waitForTimeout(500);

    await this.selectAllCheckbox.waitFor({ state: 'visible', timeout: 5000 });
    
    await expect(this.selectAllCheckbox).toBeEnabled({ timeout: 10000 });

    await this.selectAllCheckbox.check();

    await this.page.waitForTimeout(500);

    await this.page.waitForFunction(
      () => {
        const panel = document.querySelector('[data-testid="bulk-actions-panel"]');
        return panel && window.getComputedStyle(panel).display !== 'none';
      },
      { timeout: 3000 }
    ).catch(() => {
    });
  }

  /**
   * Deselect all rules - automatically switches to List View
   */
  async deselectAllRules() {
    await this.switchToListView();
    await this.page.waitForTimeout(500);

    try {
      await this.selectAllCheckbox.uncheck();
      await this.page.waitForTimeout(500);
    } catch (error) {
      // Ignore errors from unchecking select-all
    }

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
        continue;
      }
    }

    await this.page.waitForTimeout(1000);

    await this.page.waitForFunction(
      () => {
        const panel = document.querySelector('[data-testid="bulk-actions-panel"]');
        return !panel || window.getComputedStyle(panel).display === 'none';
      },
      { timeout: 3000 }
    ).catch(() => {
    });

    await this.page.waitForTimeout(500);
  }

  /**
   * Get selected rule count
   */
  async getSelectedCount(): Promise<number> {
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
   * Click bulk enable button
   */
  async clickBulkEnable() {
    await this.bulkEnableButton.waitFor({ state: 'visible', timeout: 3000 });
    await this.bulkEnableButton.click();
    await this.page.waitForTimeout(200);
  }

  /**
   * Click bulk disable button
   */
  async clickBulkDisable() {
    await this.bulkDisableButton.waitFor({ state: 'visible', timeout: 3000 });
    await this.bulkDisableButton.click();
    await this.page.waitForTimeout(200);
  }
  
  async toggleRuleStatus(index: number) {
    const row = this.getRuleRow(index);
    const statusToggle = row.locator('[role="switch"]');
    await statusToggle.waitFor({ state: 'visible', timeout: 5000 });

    const initialStatus = await statusToggle.getAttribute('aria-checked') === 'true';
    const expectedStatus = !initialStatus;

    await statusToggle.click({ force: true });

    try {
      await this.page.waitForResponse(
        response =>
          response.url().includes('/click-flood-configs/update-status') ||
          (response.url().includes('/api/click-flood-detection/rules') &&
           response.url().includes('/status')),
        { timeout: 2000 }
      );
    } catch (e) {
      // Mock API may not be intercepted, continue
    }

    await this.page.waitForTimeout(800);

    let statusChanged = false;
    for (let attempt = 0; attempt < 5; attempt++) {
      const currentStatus = await statusToggle.getAttribute('aria-checked') === 'true';
      if (currentStatus === expectedStatus) {
        statusChanged = true;
        break;
      }
      await this.page.waitForTimeout(300);
    }

    if (!statusChanged) {
      // Force a page state check - might be React rendering delay
      await this.page.waitForTimeout(500);
    }
  }

  /**
   * Get status toggle locator for a rule by row index
   */
  getStatusToggle(index: number): Locator {
    const row = this.getRuleRow(index);
    return row.locator('[role="switch"]');
  }

  /**
   * Check if status toggle is disabled for a rule by row index
   */
  async isStatusToggleDisabled(index: number): Promise<boolean> {
    const statusToggle = this.getStatusToggle(index);
    await statusToggle.waitFor({ state: 'visible', timeout: 5000 });
    return await statusToggle.isDisabled();
  }

  /**
   * Get all status toggles on the page
   */
  getAllStatusToggles(): Locator {
    return this.page.locator('[role="switch"]');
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
   * Uses targeted selectors instead of column indices for reliability
   */
  async getRuleData(index: number): Promise<{
    configLevel: string;
    campaignId: string;
    siteId: string;
    status: boolean;
  }> {
    const row = this.getRuleRow(index);
    
    const cells = row.locator('td');
    
    const levelCell = cells.nth(2);
    const configLevelBadge = levelCell.locator('span[class*="rounded-full"]').first();
    const configLevelText = (await configLevelBadge.textContent() || '').trim();
    
    const campaignIdText = (await cells.nth(3).textContent() || '').trim();
    const siteIdText = (await cells.nth(4).textContent() || '').trim();
    
    const statusSwitch = row.locator('[role="switch"]');
    await statusSwitch.waitFor({ state: 'visible', timeout: 5000 });
    const ariaChecked = await statusSwitch.getAttribute('aria-checked');
    
    return {
      configLevel: configLevelText,
      campaignId: campaignIdText,
      siteId: siteIdText,
      status: ariaChecked === 'true',
    };
  }

  /**
   * Switch to list view mode
   */
  async switchToListView() {
    const listViewButton = this.page.locator('button:has-text("List")');
    const isVisible = await listViewButton.isVisible().catch(() => false);
    
    if (isVisible) {
      await listViewButton.click({ timeout: 5000 });
      await this.page.waitForTimeout(300);
    }
  }

  /**
   * Switch to group view mode
   */
  async switchToGroupView() {
    const groupViewButton = this.page.locator('button:has-text("Group")');
    const isVisible = await groupViewButton.isVisible().catch(() => false);
    
    if (isVisible) {
      await groupViewButton.click({ timeout: 5000 });
      await this.page.waitForTimeout(300);
    }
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
   * Check if bulk actions panel is visible
   */
  async isBulkActionsPanelVisible(): Promise<boolean> {
    try {
      return await this.bulkActionsPanel.isVisible({ timeout: 2000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if empty state is shown
   */
  async isEmptyStateShown(): Promise<boolean> {
    const emptyStateSelectors = [
      'text=No search criteria applied',
      'text=No configuration(s) found',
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

  /**
   * Check if Add Configuration button is disabled
   */
  async isAddButtonDisabled(): Promise<boolean> {
    try {
      return await this.addRuleButton.isDisabled();
    } catch {
      return false;
    }
  }

  /**
   * Check if Add Configuration button is enabled
   */
  async isAddButtonEnabled(): Promise<boolean> {
    try {
      return await this.addRuleButton.isEnabled();
    } catch {
      return false;
    }
  }

  /**
   * Get Add Configuration button classes
   */
  async getAddButtonClasses(): Promise<string> {
    return (await this.addRuleButton.getAttribute('class')) || '';
  }

  /**
   * Get Add Configuration button tooltip/title
   */
  async getAddButtonTooltip(): Promise<string> {
    return (await this.addRuleButton.getAttribute('title')) || '';
  }

  /**
   * Check if Edit button is disabled for a specific rule
   */
  async isEditButtonDisabled(index: number): Promise<boolean> {
    const row = this.getRuleRow(index);
    const editButton = row.locator('button').filter({ has: this.page.locator('svg') }).last();
    try {
      return await editButton.isDisabled();
    } catch {
      return false;
    }
  }

  /**
   * Check if Edit button is enabled for a specific rule
   */
  async isEditButtonEnabled(index: number): Promise<boolean> {
    const row = this.getRuleRow(index);
    const editButton = row.locator('button').filter({ has: this.page.locator('svg') }).last();
    try {
      return await editButton.isEnabled();
    } catch {
      return false;
    }
  }

  /**
   * Get Edit button classes for a specific rule
   */
  async getEditButtonClasses(index: number): Promise<string> {
    const row = this.getRuleRow(index);
    const editButton = row.locator('button').filter({ has: this.page.locator('svg') }).last();
    return (await editButton.getAttribute('class')) || '';
  }

  /**
   * Hover over Edit button to trigger tooltip
   */
  async hoverEditButton(index: number) {
    const row = this.getRuleRow(index);
    const editButton = row.locator('button').filter({ has: this.page.locator('svg') }).last();
    await editButton.hover();
    await this.page.waitForTimeout(500);
  }

  /**
   * Hover over Add Configuration button to trigger tooltip
   */
  async hoverAddButton() {
    await this.addRuleButton.hover();
    await this.page.waitForTimeout(500);
  }

  /**
   * Get all Edit buttons from table rows
   */
  async getAllEditButtons(): Promise<Locator[]> {
    const ruleCount = await this.getRuleCount();
    const editButtons: Locator[] = [];

    for (let i = 0; i < ruleCount; i++) {
      const row = this.getRuleRow(i);
      const editButton = row.locator('button').filter({ has: this.page.locator('svg') }).last();
      editButtons.push(editButton);
    }

    return editButtons;
  }
}
