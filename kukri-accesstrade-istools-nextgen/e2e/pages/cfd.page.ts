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
    this.selectAllCheckbox = page.locator('div.overflow-x-auto table thead input[type="checkbox"]:not([disabled])').first();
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
    await this.page.waitForLoadState('domcontentloaded');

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

    await this.page.waitForLoadState('domcontentloaded');

    try {
      await Promise.race([
        expect(this.rulesTable).toBeVisible({ timeout: 5000 }),
        expect(this.noSearchCriteriaMessage).toBeVisible({ timeout: 5000 }),
        expect(this.noResultsMessage).toBeVisible({ timeout: 5000 }),
      ]);
    } catch (error) {
      console.log('Neither table nor empty state found, checking if data is still loading...');

      // Wait a bit longer for data to load, as API calls might take time
      await this.page.waitForTimeout(3000);

      const loadingElement = this.page.locator('[data-testid="loading-spinner"], .loading-spinner, .animate-spin');
      if (await loadingElement.isVisible({ timeout: 2000 }).catch(() => false)) {
        console.log('Loading element found, waiting for it to disappear...');
        await expect(loadingElement).toBeHidden({ timeout: 15000 });
        await Promise.race([
          expect(this.rulesTable).toBeVisible({ timeout: 5000 }),
          expect(this.noSearchCriteriaMessage).toBeVisible({ timeout: 5000 }),
          expect(this.noResultsMessage).toBeVisible({ timeout: 3000 }),
        ]).catch(() => {
          console.log('Warning: Neither table nor empty state visible after loading completed');
        });
      } else {
        // If no loading element is found, wait a bit more and try one more time
        console.log('No loading element found, waiting additional time...');
        await this.page.waitForTimeout(5000);
        await Promise.race([
          expect(this.rulesTable).toBeVisible({ timeout: 3000 }),
          expect(this.noSearchCriteriaMessage).toBeVisible({ timeout: 3000 }),
          expect(this.noResultsMessage).toBeVisible({ timeout: 3000 }),
        ]).catch(() => {
          console.log('Warning: Page state unclear after extended wait, but proceeding anyway...');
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
      await checkbox.click({ force: true });
      await this.page.waitForTimeout(300);
      
      // Wait for React to update the checkbox state
      await this.page.waitForFunction(
        (checkboxIndex) => {
          const checkboxes = Array.from(document.querySelectorAll('tbody tr td:first-child input[type="checkbox"]:not([disabled])'));
          if (checkboxIndex >= checkboxes.length) return false;
          return (checkboxes[checkboxIndex] as HTMLInputElement).checked === true;
        },
        index,
        { timeout: 3000 }
      ).catch(() => {
        // Continue if function times out
      });
      
      const isNowChecked = await checkbox.isChecked();
      if (!isNowChecked) {
        await checkbox.click({ force: true });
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
    
    // Check if page is closed
    if (this.page.isClosed()) {
      return;
    }
    
    await this.page.waitForTimeout(1000);

    // Get expected selectable count before clicking - count visible non-disabled checkboxes
    const expectedSelectableCount = await this.getSelectableRuleCount();
    
    if (expectedSelectableCount === 0) {
      console.log('No selectable rules available');
      return;
    }
    
    // We're now targeting only enabled checkboxes with the selector, so just try to use it
    try {
      if (this.page.isClosed()) return;
      
      await this.selectAllCheckbox.waitFor({ state: 'visible', timeout: 10000 });
      await expect(this.selectAllCheckbox).toBeEnabled({ timeout: 15000 });
      
      // Check if already checked
      const isAlreadyChecked = await this.selectAllCheckbox.isChecked().catch(() => false);
      if (!isAlreadyChecked) {
        // Click the checkbox
        await this.selectAllCheckbox.click({ force: true });
        console.log('Select-all checkbox clicked successfully');
        
        // Wait for React to process the click and update state
        if (!this.page.isClosed()) {
          await this.page.waitForTimeout(800);
        }
        
        // Wait for select-all checkbox to be checked (indicates action processed)
        if (!this.page.isClosed()) {
          try {
            await expect(this.selectAllCheckbox).toBeChecked({ timeout: 5000 });
          } catch (e) {
            if (this.page.isClosed()) return;
            console.log('Select-all checkbox not checked after click, retrying...');
            // Try clicking again
            await this.selectAllCheckbox.click({ force: true });
            if (!this.page.isClosed()) {
              await this.page.waitForTimeout(800);
            }
          }
        }
      } else {
        console.log('Select-all checkbox already checked');
      }
    } catch (error) {
      if (this.page.isClosed() || (error instanceof Error && error.message?.includes('closed'))) {
        return;
      }
      console.log('No enabled select-all checkbox found - this is expected if only GLOBAL rules exist');
      // This is not an error - there might only be GLOBAL rules which can't be selected
      return;
    }

    // Wait for React to update all checkboxes in the DOM
    // Use waitForFunction to wait for all selectable checkboxes to be checked
    if (!this.page.isClosed()) {
      try {
        await this.page.waitForFunction(
          (expectedCount) => {
            // Get all non-disabled checkboxes in tbody rows
            const checkboxes = Array.from(document.querySelectorAll('tbody tr td:first-child input[type="checkbox"]:not([disabled])'));
            if (checkboxes.length === 0) return false;
            
            // Count checked checkboxes
            const checkedCount = checkboxes.filter((cb: any) => cb.checked === true).length;
            
            // Also verify select-all checkbox is checked
            const selectAllCheckbox = document.querySelector('thead input[type="checkbox"]:not([disabled])') as HTMLInputElement;
            const selectAllChecked = selectAllCheckbox ? selectAllCheckbox.checked : false;
            
            return checkedCount === expectedCount && selectAllChecked;
          },
          expectedSelectableCount,
          { timeout: 10000 }
        );
      } catch (e) {
        if (this.page.isClosed() || (e instanceof Error && e.message?.includes('closed'))) {
          return;
        }
        console.log('waitForFunction timed out, checking manually...');
      }
    }
    
    // Verify selection by checking actual checkbox states
    if (this.page.isClosed()) return;
    
    let selectedCount = await this.getSelectedCount();
    let attempts = 0;
    const maxAttempts = 15;
    
    // If not all selected, wait a bit more and check again
    while (selectedCount !== expectedSelectableCount && attempts < maxAttempts && !this.page.isClosed()) {
      await this.page.waitForTimeout(500);
      
      // Re-check by directly querying DOM
      try {
        const actualChecked = await this.page.evaluate(() => {
          const checkboxes = Array.from(document.querySelectorAll('tbody tr td:first-child input[type="checkbox"]:not([disabled])'));
          return checkboxes.filter((cb: any) => cb.checked === true).length;
        });
        
        if (actualChecked === expectedSelectableCount) {
          selectedCount = actualChecked;
          break;
        }
      } catch (e) {
        if (this.page.isClosed() || (e instanceof Error && e.message?.includes('closed'))) {
          return;
        }
        // Continue checking
      }
      
      selectedCount = await this.getSelectedCount();
      attempts++;
      
      // Log progress every few attempts
      if (attempts % 5 === 0) {
        console.log(`Selection progress: ${selectedCount}/${expectedSelectableCount} (attempt ${attempts})`);
      }
    }
    
    // If still not all selected, try one more time with uncheck/check cycle
    if (selectedCount !== expectedSelectableCount && attempts >= maxAttempts && !this.page.isClosed()) {
      console.log(`Selection incomplete: ${selectedCount}/${expectedSelectableCount}, retrying select-all...`);
      try {
        // Uncheck first, then check again to ensure state change
        await this.selectAllCheckbox.uncheck({ force: true }).catch(() => {});
        if (!this.page.isClosed()) {
          await this.page.waitForTimeout(500);
        }
        if (!this.page.isClosed()) {
          await this.selectAllCheckbox.check({ force: true });
          await this.page.waitForTimeout(1000);
          
          // Wait for React to update
          await this.page.waitForFunction(
            (expectedCount) => {
              const checkboxes = Array.from(document.querySelectorAll('tbody tr td:first-child input[type="checkbox"]:not([disabled])'));
              return checkboxes.filter((cb: any) => cb.checked === true).length === expectedCount;
            },
            expectedSelectableCount,
            { timeout: 5000 }
          ).catch(() => {
            // Continue if function times out
          });
        }
        
        if (!this.page.isClosed()) {
          selectedCount = await this.getSelectedCount();
        }
      } catch (retryError) {
        if (this.page.isClosed() || (retryError instanceof Error && retryError.message?.includes('closed'))) {
          return;
        }
        console.log('Retry failed, continuing with current selection state');
      }
    }

    // Wait for bulk actions panel to appear (either panel or header buttons)
    if (!this.page.isClosed()) {
      await Promise.race([
        this.page.waitForFunction(
          () => {
            const panel = document.querySelector('[data-testid="bulk-actions-panel"]');
            return panel && window.getComputedStyle(panel).display !== 'none';
          },
          { timeout: 5000 }
        ),
        this.page.waitForFunction(
          () => {
            const enableBtn = document.querySelector('[data-testid="bulk-enable-button"]');
            const disableBtn = document.querySelector('[data-testid="bulk-disable-button"]');
            return (enableBtn && window.getComputedStyle(enableBtn).display !== 'none') ||
                   (disableBtn && window.getComputedStyle(disableBtn).display !== 'none');
          },
          { timeout: 5000 }
        )
      ]).catch(() => {
        // Continue even if wait fails
      });
    }
  }

  /**
   * Deselect all rules - automatically switches to List View
   */
  async deselectAllRules() {
    await this.switchToListView();
    await this.page.waitForTimeout(1000);

    // Check if page is closed
    if (this.page.isClosed()) {
      return;
    }

    try {
      await this.selectAllCheckbox.waitFor({ state: 'visible', timeout: 10000 });

      // Check if checkbox is enabled before trying to uncheck
      const isEnabled = await this.selectAllCheckbox.isEnabled().catch(() => false);
      if (isEnabled) {
        const isChecked = await this.selectAllCheckbox.isChecked().catch(() => false);
        if (isChecked) {
          await this.selectAllCheckbox.uncheck({ force: true });
          await this.page.waitForTimeout(800);
          
          // Wait for React to update all checkboxes
          await this.page.waitForFunction(
            () => {
              const checkboxes = Array.from(document.querySelectorAll('tbody tr td:first-child input[type="checkbox"]:not([disabled])'));
              return checkboxes.every((cb: any) => cb.checked === false);
            },
            { timeout: 5000 }
          ).catch(() => {
            // Continue if function times out
          });
        }
      }
    } catch (error) {
      // Ignore errors from unchecking select-all, but try manual deselection
    }

    // Also manually uncheck any remaining checked checkboxes
    if (!this.page.isClosed()) {
      try {
        const rows = await this.tableRows.all();
        for (const row of rows) {
          if (this.page.isClosed()) break;
          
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
      } catch (error) {
        // Continue even if manual deselection fails
      }
    }

    await this.page.waitForTimeout(1000);

    // Wait for bulk actions panel to disappear
    if (!this.page.isClosed()) {
      await Promise.race([
        this.page.waitForFunction(
          () => {
            const panel = document.querySelector('[data-testid="bulk-actions-panel"]');
            return !panel || window.getComputedStyle(panel).display === 'none';
          },
          { timeout: 3000 }
        ),
        this.page.waitForFunction(
          () => {
            const enableBtn = document.querySelector('[data-testid="bulk-enable-button"]');
            const disableBtn = document.querySelector('[data-testid="bulk-disable-button"]');
            return (!enableBtn || window.getComputedStyle(enableBtn).display === 'none') &&
                   (!disableBtn || window.getComputedStyle(disableBtn).display === 'none');
          },
          { timeout: 3000 }
        )
      ]).catch(() => {
        // Continue even if wait fails
      });
    }

    await this.page.waitForTimeout(500);
  }

  /**
   * Get selected rule count
   */
  async getSelectedCount(): Promise<number> {
    // Refresh row count to ensure we're checking current state
    const ruleCount = await this.getRuleCount();
    let count = 0;

    for (let i = 0; i < ruleCount; i++) {
      try {
        const row = this.tableRows.nth(i);
        const checkbox = row.locator('td').first().locator('input[type="checkbox"]');
        
        // Wait briefly for checkbox to be stable
        await checkbox.waitFor({ state: 'attached', timeout: 1000 }).catch(() => {});
        
        const isChecked = await checkbox.isChecked().catch(() => false);
        const isDisabled = await checkbox.isDisabled().catch(() => false);

        if (isChecked && !isDisabled) {
          count++;
        }
      } catch (error) {
        // Skip rows that can't be accessed
        continue;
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
    await statusToggle.waitFor({ state: 'visible', timeout: 10000 });

    const initialStatus = await statusToggle.getAttribute('aria-checked') === 'true';
    const expectedStatus = !initialStatus;

    await statusToggle.click({ force: true });

    try {
      await this.page.waitForResponse(
        response =>
          response.url().includes('/click-flood-configs/update-status') ||
          (response.url().includes('/api/click-flood-detection/rules') &&
           response.url().includes('/status')),
        { timeout: 3000 }
      );
    } catch (e) {
      // Mock API may not be intercepted, continue
    }

    // Wait longer for React state update and StatusToggle processing
    try {
      if (this.page.isClosed()) {
        throw new Error('Page was closed during status toggle operation');
      }
      await this.page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
      await this.page.waitForTimeout(500);
    } catch (e) {
      if ((e instanceof Error && e.message?.includes('Target page, context or browser has been closed')) || this.page.isClosed()) {
        throw new Error('Page was closed during status toggle operation');
      }
      throw e;
    }

    let statusChanged = false;
    for (let attempt = 0; attempt < 8; attempt++) {
      try {
        if (!this.page.isClosed()) {
          const currentStatus = await statusToggle.getAttribute('aria-checked') === 'true';
          if (currentStatus === expectedStatus) {
            statusChanged = true;
            break;
          }
          await this.page.waitForTimeout(300);
        } else {
          throw new Error('Page was closed during status toggle verification');
        }
      } catch (e) {
        if ((e instanceof Error && e.message?.includes('Target page, context or browser has been closed')) || this.page.isClosed()) {
          throw new Error('Page was closed during status toggle verification');
        }
        // If element is detached, break and check final status
        if (e instanceof Error && (e.message?.includes('Target closed') || e.message?.includes('detached'))) {
          break;
        }
        throw e;
      }
    }

    if (!statusChanged) {
      // Force a page state check - might be React rendering delay
      try {
        if (this.page.isClosed()) {
          throw new Error('Page was closed during final status check');
        }
        await this.page.waitForTimeout(500);
      } catch (e) {
        if ((e instanceof Error && e.message?.includes('Target page, context or browser has been closed')) || this.page.isClosed()) {
          throw new Error('Page was closed during final status check');
        }
        throw e;
      }

      // Final check with error logging for debugging
      const finalStatus = await statusToggle.getAttribute('aria-checked') === 'true';
      if (finalStatus !== expectedStatus) {
        console.log(`Status toggle verification failed. Expected: ${expectedStatus}, Actual: ${finalStatus}`);
      }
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
   * Get the current status of a rule by row index
   */
  async getRuleStatus(index: number): Promise<boolean> {
    const statusToggle = this.getStatusToggle(index);
    await statusToggle.waitFor({ state: 'visible', timeout: 5000 });
    const ariaChecked = await statusToggle.getAttribute('aria-checked');
    return ariaChecked === 'true';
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
    // Check if page is still open before starting
    if (this.page.isClosed()) {
      throw new Error('Page was closed before getting rule data');
    }

    // Wait for table to be stable
    try {
      await expect(this.rulesTable).toBeVisible({ timeout: 5000 });
      await this.page.waitForTimeout(500);
    } catch (e) {
      if (this.page.isClosed()) {
        throw new Error('Page was closed while waiting for table');
      }
      throw e;
    }

    const row = this.getRuleRow(index);

    // Verify row is still attached
    try {
      await row.waitFor({ state: 'attached', timeout: 5000 });
    } catch (e) {
      if (this.page.isClosed()) {
        throw new Error('Page was closed while waiting for row');
      }
      throw e;
    }

    const cells = row.locator('td');

    // Get configuration level from the badge (List View)
    let configLevelText = '';

    try {
      const levelCell = cells.nth(2);

      // Wait for the level cell to be stable with longer timeout
      await levelCell.waitFor({ state: 'visible', timeout: 5000 });

      // Try multiple selector strategies with better fallback handling
      const selectors = [
        'span[class*="rounded-full"][class*="font-medium"]', // Combined selector
        'span[class*="bg-purple-100"][class*="text-purple-800"]', // Global level specific
        'span[class*="bg-blue-100"][class*="text-blue-800"]', // Campaign level specific
        'span[class*="bg-green-100"][class*="text-green-800"]', // Campaign-site level specific
        'span[class*="rounded-full"]', // Any rounded-full span
        'span[class*="px-2"][class*="py-0.5"]', // Badge padding classes
        'span[class*="badge"]', // Generic badge class
        'span', // Fallback to any span
      ];

      for (const selector of selectors) {
        try {
          if (this.page.isClosed()) {
            throw new Error('Page was closed during selector iteration');
          }
          const badge = levelCell.locator(selector).first();
          await badge.waitFor({ state: 'visible', timeout: 2000 });
          const text = (await badge.textContent() || '').trim();
          if (text && text !== '' && text !== '-') {
            configLevelText = text;
            break; // Found valid text, exit loop
          }
        } catch (selectorError) {
          // Continue to next selector unless page is closed
          if (this.page.isClosed() || (selectorError instanceof Error && selectorError.message?.includes('closed'))) {
            throw new Error('Page was closed during selector search');
          }
        }
      }

      // If still empty, try cell text as last resort but only log if meaningful
      if (!configLevelText) {
        if (this.page.isClosed()) {
          throw new Error('Page was closed before reading cell text');
        }
        configLevelText = (await levelCell.textContent() || '').trim();

        // Clean up common placeholder characters
        if (configLevelText === '-' || configLevelText === '') {
          configLevelText = '';
        } else {
          console.log(`Using cell text as fallback: "${configLevelText}"`);
        }
      }
    } catch (error) {
      if (this.page.isClosed() || (error instanceof Error && error.message?.includes('closed'))) {
        throw new Error('Page was closed while getting config level');
      }
      console.log('All selectors failed for config level:', error);
      configLevelText = '';
    }

    // Check if page is still open before continuing
    if (this.page.isClosed()) {
      throw new Error('Page was closed while getting rule data');
    }

    let campaignIdText = '';
    let siteIdText = '';
    try {
      campaignIdText = (await cells.nth(3).textContent() || '').trim();
      siteIdText = (await cells.nth(4).textContent() || '').trim();
    } catch (e) {
      if (this.page.isClosed() || (e instanceof Error && e.message?.includes('closed'))) {
        throw new Error('Page was closed while reading campaign/site IDs');
      }
      throw e;
    }

    // Get status from the toggle switch
    let status = false;
    try {
      if (this.page.isClosed()) {
        throw new Error('Page was closed before getting status');
      }
      const statusSwitch = row.locator('[role="switch"]');
      await statusSwitch.waitFor({ state: 'visible', timeout: 8000 });
      const ariaChecked = await statusSwitch.getAttribute('aria-checked');
      status = ariaChecked === 'true';
    } catch (error) {
      if (this.page.isClosed() || (error instanceof Error && error.message?.includes('closed'))) {
        throw new Error('Page was closed while getting status');
      }
      console.log('Could not get status switch, trying data-testid selector...');
      try {
        // Fallback: use data-testid selector
        const statusSwitch = row.locator('[data-testid^="status-toggle-"]');
        await statusSwitch.waitFor({ state: 'visible', timeout: 5000 });
        const ariaChecked = await statusSwitch.getAttribute('aria-checked');
        status = ariaChecked === 'true';
      } catch (fallbackError) {
        if (this.page.isClosed() || (fallbackError instanceof Error && fallbackError.message?.includes('closed'))) {
          throw new Error('Page was closed while getting status with fallback');
        }
        console.log('Could not get status with fallback selector either');
        status = false;
      }
    }

    return {
      configLevel: configLevelText,
      campaignId: campaignIdText,
      siteId: siteIdText,
      status: status,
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
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Navigate to previous page
   */
  async goToPreviousPage() {
    await this.prevPageButton.click();
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Change page size
   */
  async changePageSize(size: number) {
    await this.pageSizeSelect.selectOption(size.toString());
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Check if bulk actions panel is visible
   * Checks both the floating panel and the header buttons
   */
  async isBulkActionsPanelVisible(): Promise<boolean> {
    try {
      // Check for floating panel (mobile/desktop)
      const panelVisible = await this.bulkActionsPanel.isVisible({ timeout: 1000 }).catch(() => false);
      if (panelVisible) {
        return true;
      }
      
      // Check for header buttons (desktop view)
      const enableButtonVisible = await this.bulkEnableButton.isVisible({ timeout: 1000 }).catch(() => false);
      const disableButtonVisible = await this.bulkDisableButton.isVisible({ timeout: 1000 }).catch(() => false);
      
      return enableButtonVisible || disableButtonVisible;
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
   * Get status for all visible rules (faster than getAllRuleData)
   * Only retrieves status, skipping other data for performance
   */
  async getAllRuleStatuses(): Promise<boolean[]> {
    if (this.page.isClosed()) {
      return [];
    }

    const ruleCount = await this.getRuleCount();
    const statuses: boolean[] = [];

    for (let i = 0; i < ruleCount; i++) {
      if (this.page.isClosed()) {
        break;
      }

      try {
        const row = this.getRuleRow(i);
        
        // Wait briefly for row to be stable
        await row.waitFor({ state: 'attached', timeout: 2000 }).catch(() => {});
        
        // Try to get status switch - use multiple strategies
        let status = false;
        
        // Strategy 1: role="switch" selector
        try {
          const statusSwitch = row.locator('[role="switch"]');
          const isVisible = await statusSwitch.isVisible({ timeout: 2000 });
          if (isVisible) {
            const ariaChecked = await statusSwitch.getAttribute('aria-checked');
            status = ariaChecked === 'true';
          }
        } catch (e) {
          // Try fallback
        }
        
        // Strategy 2: data-testid selector (if first didn't work)
        if (!status) {
          try {
            const fallbackSwitch = row.locator('[data-testid^="status-toggle-"]');
            const fallbackVisible = await fallbackSwitch.isVisible({ timeout: 1500 });
            if (fallbackVisible) {
              const ariaChecked = await fallbackSwitch.getAttribute('aria-checked');
              status = ariaChecked === 'true';
            }
          } catch (e) {
            // Try direct cell reading
          }
        }
        
        // Strategy 3: Read from table cell directly (last resort)
        if (!status) {
          try {
            // Status is usually in one of the last columns
            const cells = row.locator('td');
            const cellCount = await cells.count();
            // Try last few cells for status indicator
            for (let cellIdx = Math.max(0, cellCount - 3); cellIdx < cellCount; cellIdx++) {
              const cell = cells.nth(cellIdx);
              const cellText = await cell.textContent().catch(() => null);
              // Look for enabled/disabled indicators
              if (cellText && (cellText.toLowerCase().includes('enabled') || cellText.toLowerCase().includes('on'))) {
                status = true;
                break;
              }
            }
          } catch (e) {
            // If all strategies fail, default to false
            console.log(`Could not determine status for row ${i}, defaulting to false`);
          }
        }
        
        statuses.push(status);
      } catch (error) {
        if (this.page.isClosed() || (error instanceof Error && error.message?.includes('closed'))) {
          break;
        }
        // If we can't get status, default to false
        console.log(`Error getting status for row ${i}, defaulting to false: ${error instanceof Error ? error.message : String(error)}`);
        statuses.push(false);
      }
    }

    return statuses;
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
    // Check if page is closed before starting
    if (this.page.isClosed()) {
      return [];
    }

    const ruleCount = await this.getRuleCount();
    const rules = [];
    const startTime = Date.now();
    const maxTotalTime = 30000; // 30 seconds max for entire operation

    for (let i = 0; i < ruleCount; i++) {
      // Check if page is closed before each iteration
      if (this.page.isClosed()) {
        break;
      }

      // Check if we've exceeded maximum time
      if (Date.now() - startTime > maxTotalTime) {
        console.log(`getAllRuleData exceeded maximum time (${maxTotalTime}ms), stopping at row ${i}/${ruleCount}`);
        break;
      }

      try {
        // Add timeout protection for each getRuleData call to prevent hanging
        const timeoutMs = 8000; // 8 seconds per row
        let timeoutId: NodeJS.Timeout | null = null;
        
        const timeoutPromise = new Promise<never>((_, reject) => {
          timeoutId = setTimeout(() => {
            reject(new Error(`getRuleData timeout for row ${i} after ${timeoutMs}ms`));
          }, timeoutMs);
        });

        const ruleDataPromise = this.getRuleData(i).then((data) => {
          // Clear timeout if promise resolves successfully
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
          return data;
        }).catch((err) => {
          // Clear timeout if promise rejects
          if (timeoutId) {
            clearTimeout(timeoutId);
          }
          throw err;
        });

        const ruleData = await Promise.race([
          ruleDataPromise,
          timeoutPromise
        ]) as {
          configLevel: string;
          campaignId: string;
          siteId: string;
          status: boolean;
        };
        
        rules.push(ruleData);
      } catch (error) {
        // If page was closed, stop processing
        if (this.page.isClosed() || (error instanceof Error && error.message?.includes('closed'))) {
          console.log(`Page closed while getting rule data at row ${i}`);
          break;
        }
        // If timeout, skip this row and continue
        if (error instanceof Error && error.message?.includes('timeout')) {
          console.log(`Timeout getting rule data for row ${i}, skipping...`);
          continue;
        }
        // Skip rows that can't be retrieved for other reasons
        console.log(`Error getting rule data for row ${i}: ${error instanceof Error ? error.message : String(error)}`);
        continue;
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
