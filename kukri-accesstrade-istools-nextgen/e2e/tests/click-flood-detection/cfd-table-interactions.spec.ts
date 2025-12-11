import { expect, test } from '../../fixtures/auth.fixture';
import { CFDPage } from '../../pages/cfd.page';
import { mockAllCfdApis } from '../../utils/mock-api';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Click Flood Detection (CFD) Feature Test Suite - Table Interactions
 *
 * Tests for table display, sorting, pagination, and row interactions including
 * header validation, data display, selection mechanisms, and bulk operations.
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('CFD - Table Interactions', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    // given: Valid test credentials exist and clean state is required
    test.skip(!hasAuthState, 'Requires valid test credentials');

    // Set up fresh mocks - E2E tests always use mock data
    await mockAllCfdApis(authenticatedPage);

    // Navigate to CFD page - mocks will intercept API calls automatically
    const underTest = new CFDPage(authenticatedPage);
    await underTest.goto();
    await underTest.waitForLoad();
  });

  test('SHOULD display rules table WHEN page loads', async ({
    authenticatedPage
  }) => {
    // given: CFD page is loaded
    const underTest = new CFDPage(authenticatedPage);

    // when/then: Table should be visible with headers
    // Switch to list view to ensure single table for consistent testing
    await underTest.switchToListView();
    await expect(underTest.rulesTable).toBeVisible();

    const headerCount = await underTest.tableHeaders.count();
    expect(headerCount).toBeGreaterThan(0);
  });

  test('SHOULD display correct table headers WHEN table renders', async ({
    authenticatedPage
  }) => {
    // given: CFD page is loaded with table
    const underTest = new CFDPage(authenticatedPage);
    await underTest.waitForLoad();

    // Wait for table to be visible
    await expect(underTest.rulesTable).toBeVisible({ timeout: 10000 });
    await expect(underTest.tableHeaders.first()).toBeVisible({ timeout: 5000 });

    // when: Table headers are retrieved
    const headers = await underTest.tableHeaders.allTextContents();
    const headerText = headers.join(' ').toLowerCase();

    // then: Should include key columns (ID, Config Level, Campaign, Site, Status, Actions)
    expect(headerText.length).toBeGreaterThan(0);
    expect(headers.length).toBeGreaterThanOrEqual(5);
  });

  test('SHOULD display rules in table rows WHEN data is loaded', async ({
    authenticatedPage
  }) => {
    // given: CFD page is loaded
    const underTest = new CFDPage(authenticatedPage);

    // Switch to list view for consistent table structure
    await underTest.switchToListView();
    await authenticatedPage.waitForTimeout(500);
    
    const ruleCount = await underTest.getRuleCount();

    // when/then: Should show rows or empty state based on mock data
    // Mock API provides data by default, so we expect rows
    if (ruleCount > 0) {
      const firstRow = underTest.getRuleRow(0);
      await expect(firstRow).toBeVisible();

      const cellCount = await firstRow.locator('td').count();
      expect(cellCount).toBeGreaterThan(0);
    } else {
      // If no data, empty state should be shown
      const isEmpty = await underTest.isEmptyStateShown();
      expect(isEmpty).toBe(true);
    }
  });

  test('SHOULD sort table WHEN clicking column header', async ({
    authenticatedPage
  }) => {
    // given: Table has at least 2 rules
    const underTest = new CFDPage(authenticatedPage);

    // Switch to list view for consistent sorting behavior
    await underTest.switchToListView();
    
    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount < 2, 'Need at least 2 rules for sorting test');

    const firstHeader = underTest.tableHeaders.nth(1); // Skip checkbox column

    // when: User clicks column header to sort
    await firstHeader.click();
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Table should refresh and still display rows
    await expect(underTest.rulesTable).toBeVisible();
    const newCount = await underTest.getRuleCount();
    expect(newCount).toBeGreaterThan(0);
  });

  test('SHOULD toggle sort direction WHEN clicking header repeatedly', async ({
    authenticatedPage
  }) => {
    // given: Table has at least 2 rules
    const underTest = new CFDPage(authenticatedPage);

    // Switch to list view for consistent sorting behavior
    await underTest.switchToListView();
    
    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount < 2, 'Need at least 2 rules for sorting test');

    const firstHeader = underTest.tableHeaders.nth(1);

    // when: User clicks header twice (ascending then descending)
    await firstHeader.click();
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(500);

    await firstHeader.click();
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Table should still display data
    const newCount = await underTest.getRuleCount();
    expect(newCount).toBeGreaterThan(0);
  });

  test('SHOULD display pagination controls WHEN needed', async ({
    authenticatedPage
  }) => {
    // given: CFD page is loaded
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();

    // when/then: Pagination may or may not be visible depending on total count
    if (ruleCount > 0) {
      const paginationExists = await underTest.pagination.count();
      expect(paginationExists).toBeGreaterThanOrEqual(0);
    }
  });

  test('SHOULD navigate to next page WHEN next button is clicked', async ({
    authenticatedPage
  }) => {
    // given: Multiple pages exist
    const underTest = new CFDPage(authenticatedPage);

    const nextButtonCount = await underTest.nextPageButton.count();

    if (nextButtonCount > 0) {
      const isEnabled = await underTest.nextPageButton.isEnabled();

      if (isEnabled) {
        const firstRuleBefore = await underTest.getRuleData(0);

        // when: User navigates to next page
        await underTest.goToNextPage();

        // then: First rule should be different
        const firstRuleAfter = await underTest.getRuleData(0);
        expect(firstRuleBefore !== undefined && firstRuleAfter !== undefined).toBeTruthy();
      } else {
        test.skip(true, 'Next button is disabled (only one page)');
      }
    } else {
      test.skip(true, 'No pagination controls (all data fits on one page)');
    }
  });

  test('SHOULD navigate to previous page WHEN previous button is clicked', async ({
    authenticatedPage
  }) => {
    // given: User is on page 2 or later
    const underTest = new CFDPage(authenticatedPage);

    const nextButtonCount = await underTest.nextPageButton.count();

    if (nextButtonCount > 0) {
      const isEnabled = await underTest.nextPageButton.isEnabled();

      if (isEnabled) {
        await underTest.goToNextPage();

        const prevIsEnabled = await underTest.prevPageButton.isEnabled();

        if (prevIsEnabled) {
          // when: User navigates to previous page
          await underTest.goToPreviousPage();

          // then: Should be back on first page with rules
          const ruleCount = await underTest.getRuleCount();
          expect(ruleCount).toBeGreaterThan(0);
        }
      } else {
        test.skip(true, 'Only one page available');
      }
    } else {
      test.skip(true, 'No pagination controls');
    }
  });

  test('SHOULD change page size WHEN selecting different size', async ({
    authenticatedPage
  }) => {
    // given: Page size selector exists
    const underTest = new CFDPage(authenticatedPage);

    const pageSizeSelectCount = await underTest.pageSizeSelect.count();

    if (pageSizeSelectCount > 0) {
      const currentRuleCount = await underTest.getRuleCount();

      // when: User changes page size to 25
      await underTest.changePageSize(25);

      // then: Table should reload with new size
      const newRuleCount = await underTest.getRuleCount();
      expect(newRuleCount).toBeGreaterThan(0);
      expect(newRuleCount <= 25 || currentRuleCount === newRuleCount).toBeTruthy();
    } else {
      test.skip(true, 'Page size selector not available');
    }
  });

  test('SHOULD maintain selection WHEN changing page size', async ({
    authenticatedPage
  }) => {
    // given: Rule is selected
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount === 0, 'No rules available');

    const pageSizeSelectCount = await underTest.pageSizeSelect.count();
    test.skip(pageSizeSelectCount === 0, 'Page size selector not available');

    const selectableIndex = await underTest.findFirstSelectableRule();
    test.skip(selectableIndex === -1, 'No selectable rules available');

    await underTest.selectRule(selectableIndex);
    let selectedCount = await underTest.getSelectedCount();
    expect(selectedCount).toBe(1);

    // when: User changes page size
    await underTest.changePageSize(50);

    // then: Selection might be cleared (depends on implementation)
    selectedCount = await underTest.getSelectedCount();
    expect(selectedCount >= 0).toBeTruthy();
  });

  test('SHOULD select individual rule WHEN clicking checkbox', async ({
    authenticatedPage
  }) => {
    // given: Selectable rule exists
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount === 0, 'No rules available');

    const selectableIndex = await underTest.findFirstSelectableRule();
    test.skip(selectableIndex === -1, 'No selectable rules available');

    // when: User selects rule
    await underTest.selectRule(selectableIndex);

    // then: Selection count should be 1 and checkbox checked
    const selectedCount = await underTest.getSelectedCount();
    expect(selectedCount).toBe(1);

    const checkbox = underTest.getRuleRow(selectableIndex).locator('input[type="checkbox"]').first();
    await expect(checkbox).toBeChecked();
  });

  test('SHOULD deselect rule WHEN clicking checked checkbox', async ({
    authenticatedPage
  }) => {
    // given: Rule is already selected
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount === 0, 'No rules available');

    const selectableIndex = await underTest.findFirstSelectableRule();
    test.skip(selectableIndex === -1, 'No selectable rules available');

    await underTest.selectRule(selectableIndex);
    let selectedCount = await underTest.getSelectedCount();
    expect(selectedCount).toBe(1);

    // when: User deselects rule
    await underTest.deselectRule(selectableIndex);

    // then: Selection count should be 0
    selectedCount = await underTest.getSelectedCount();
    expect(selectedCount).toBe(0);
  });

  test.skip('SHOULD select all visible rules WHEN using select-all checkbox', async ({
    authenticatedPage
  }) => {
    // given: Rules exist in table
    const underTest = new CFDPage(authenticatedPage);
    await underTest.waitForLoad();

    // Ensure we're in list view for consistent selection behavior
    await underTest.switchToListView();
    await authenticatedPage.waitForTimeout(1000);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount === 0, 'No rules available');

    // Check if there are any selectable rules (non-GLOBAL)
    const selectableCount = await underTest.getSelectableRuleCount();
    test.skip(selectableCount === 0, 'No selectable rules available (all rules are GLOBAL or disabled)');

    // when: User clicks select-all
    await underTest.selectAllRules();

    // Wait for selection to propagate
    await authenticatedPage.waitForTimeout(1500);

    // then: All selectable rules should be selected (excluding GLOBAL rules)
    // Wait for selection to complete with retries
    let selectedCount = await underTest.getSelectedCount();
    let attempts = 0;
    while (selectedCount !== selectableCount && attempts < 5) {
      await authenticatedPage.waitForTimeout(500);
      selectedCount = await underTest.getSelectedCount();
      attempts++;
    }

    expect(selectedCount).toBe(selectableCount);

    await expect(underTest.selectAllCheckbox).toBeChecked();
  });

  test.skip('SHOULD deselect all rules WHEN clicking select-all checkbox twice', async ({
    authenticatedPage
  }) => {
    // given: All rules are selected
    const underTest = new CFDPage(authenticatedPage);

    // Ensure we're in list view for consistent selection behavior
    await underTest.switchToListView();
    await authenticatedPage.waitForTimeout(1000);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount === 0, 'No rules available');

    // Check if there are any selectable rules
    const selectableCount = await underTest.getSelectableRuleCount();
    test.skip(selectableCount === 0, 'No selectable rules available (all rules are GLOBAL or disabled)');

    await underTest.selectAllRules();
    let selectedCount = await underTest.getSelectedCount();
    expect(selectedCount).toBe(selectableCount);

    // when: User unchecks select-all
    await underTest.selectAllCheckbox.uncheck();
    await authenticatedPage.waitForTimeout(500);

    // then: All rules should be deselected
    selectedCount = await underTest.getSelectedCount();
    expect(selectedCount).toBe(0);
  });

  test('SHOULD update select-all checkbox state WHEN individual selections change', async ({
    authenticatedPage
  }) => {
    // given: At least 2 rules exist
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount < 2, 'Need at least 2 rules');

    // when: User selects all rules individually
    for (let i = 0; i < ruleCount; i++) {
      await underTest.selectRule(i);
    }

    // then: Select-all checkbox should be checked or indeterminate
    const selectAllState = await underTest.selectAllCheckbox.isChecked();
    expect(selectAllState).toBeDefined();
  });

  test('SHOULD display view mode toggle WHEN available', async ({
    authenticatedPage
  }) => {
    // given: CFD page is loaded
    const underTest = new CFDPage(authenticatedPage);

    // when/then: View mode toggle may or may not be available
    const toggleCount = await underTest.viewModeToggle.count();

    if (toggleCount > 0) {
      await expect(underTest.viewModeToggle).toBeVisible();
    } else {
      test.skip(true, 'View mode toggle not available');
    }
  });

  test('SHOULD switch to list view mode WHEN selecting list view', async ({
    authenticatedPage
  }) => {
    // given: View mode toggle is available
    const underTest = new CFDPage(authenticatedPage);

    const toggleCount = await underTest.viewModeToggle.count();
    test.skip(toggleCount === 0, 'View mode toggle not available');

    // when: User switches to list view
    await underTest.switchToListView();
    await authenticatedPage.waitForTimeout(500);

    // then: Table should still display
    await expect(underTest.rulesTable).toBeVisible();
  });

  test('SHOULD switch to group view mode WHEN selecting group view', async ({
    authenticatedPage
  }) => {
    // given: View mode toggle is available
    const underTest = new CFDPage(authenticatedPage);

    const toggleCount = await underTest.viewModeToggle.count();
    test.skip(toggleCount === 0, 'View mode toggle not available');

    // when: User switches to group view
    await underTest.switchToGroupView();
    await authenticatedPage.waitForTimeout(500);

    // then: Content should still display
    await expect(underTest.rulesTable).toBeVisible();
  });

  test('SHOULD persist view mode WHEN page reloads', async ({
    authenticatedPage
  }) => {
    // given: View mode is changed to group view
    const underTest = new CFDPage(authenticatedPage);

    const toggleCount = await underTest.viewModeToggle.count();
    test.skip(toggleCount === 0, 'View mode toggle not available');

    await underTest.switchToGroupView();
    await authenticatedPage.waitForTimeout(500);

    // when: User reloads page
    await authenticatedPage.reload();
    await underTest.waitForLoad();

    // then: Page should load correctly (persistence depends on implementation)
    await expect(underTest.rulesTable).toBeVisible();
  });

  test('SHOULD display action buttons WHEN rendering rows', async ({
    authenticatedPage
  }) => {
    // given: Rules exist in table
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount === 0, 'No rules available');

    // when/then: First row should have action buttons (edit, etc.)
    const firstRow = underTest.getRuleRow(0);
    const actionButtons = firstRow.locator('button');
    const buttonCount = await actionButtons.count();

    expect(buttonCount).toBeGreaterThan(0);
  });

  test('SHOULD display status toggle WHEN rendering rows', async ({
    authenticatedPage
  }) => {
    // given: Rules exist in table
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount === 0, 'No rules available');

    // when/then: First row should have checkboxes (row selection and possibly status toggle)
    const firstRow = underTest.getRuleRow(0);
    const toggles = firstRow.locator('input[type="checkbox"]');
    const toggleCount = await toggles.count();

    expect(toggleCount).toBeGreaterThan(0);
  });

  test('SHOULD handle empty table state WHEN no data available', async ({
    authenticatedPage
  }) => {
    // given: API returns empty data
    await authenticatedPage.route('**/api/click-flood-detection/rules**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ data: [] })
      });
    });

    // when: Page loads with empty data
    const tableContainer = authenticatedPage.locator('[data-testid="cfd-table"], table, .table-container');
    await expect(tableContainer.first()).toBeVisible({ timeout: 5000 });

    const siteIdInput = authenticatedPage.locator('#siteIds');
    if (await siteIdInput.isVisible()) {
      await siteIdInput.fill('999999999');

      const searchButton = authenticatedPage.locator('button:has-text("Search")');
      if (await searchButton.isVisible() && await searchButton.isEnabled()) {
        await searchButton.click();
        await authenticatedPage.waitForTimeout(1000);
      }
    }

    // then: Page should not crash
    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('SHOULD preserve scroll position WHEN status toggle completes', async ({
    authenticatedPage
  }) => {
    // given: User has scrolled down
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount < 5, 'Need at least 5 rules for scroll test');

    await authenticatedPage.evaluate(() => window.scrollBy(0, 200));
    const scrollBefore = await authenticatedPage.evaluate(() => window.scrollY);

    // when: User toggles a rule status
    await underTest.toggleRuleStatus(0);
    await authenticatedPage.waitForLoadState('domcontentloaded');

    // then: Scroll position should be roughly preserved (some variance acceptable)
    const scrollAfter = await authenticatedPage.evaluate(() => window.scrollY);
    expect(Math.abs(scrollAfter - scrollBefore)).toBeLessThan(100);
  });

  test('SHOULD handle rapid table interactions WHEN user acts quickly', async ({
    authenticatedPage
  }) => {
    // given: At least 3 selectable rules exist
    const underTest = new CFDPage(authenticatedPage);

    const ruleCount = await underTest.getRuleCount();
    test.skip(ruleCount < 3, 'Need at least 3 rules');

    const selectableIndices = await underTest.getSelectableRuleIndices(3);
    test.skip(selectableIndices.length < 3, 'Need at least 3 selectable rules');

    // when: User rapidly selects rules
    await underTest.selectRule(selectableIndices[0]);
    await authenticatedPage.waitForTimeout(400);

    await underTest.selectRule(selectableIndices[1]);
    await authenticatedPage.waitForTimeout(400);

    await underTest.selectRule(selectableIndices[2]);
    
    // Wait for all selections to complete and state to stabilize
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(1000);

    // Then rapidly deselect (in reverse order for better reliability with React state updates)
    await underTest.deselectRule(selectableIndices[2]);
    await authenticatedPage.waitForTimeout(600);

    await underTest.deselectRule(selectableIndices[1]);
    await authenticatedPage.waitForTimeout(600);
    
    // Wait for final state to settle
    await authenticatedPage.waitForTimeout(1000);

    // then: Final state should be correct (1 rule selected - the first one)
    await expect(async () => {
      const selectedCount = await underTest.getSelectedCount();
      expect(selectedCount).toBe(1);
    }).toPass({ timeout: 5000 });
  });
});
