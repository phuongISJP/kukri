import { expect, test } from '../../../fixtures/authenticated.fixture';
import { ConversionReportPage } from '../../../pages/reports/conversion-report.page';
import {
  setupConversionReportMocks,
  setupConversionReportEmptyMocks,
  setupFieldPreferencesMocks,
  setupFieldPreferencesErrorMocks,
} from '../../../fixtures/api-mocks/conversion-report.mock';

/**
 * Conversion Report - Field Preferences E2E Tests
 *
 * Tests for:
 * - Field customization and column preferences
 * - Saving/loading field preferences from localStorage and sessionStorage
 * - Field ordering and reordering
 * - Reset to default fields
 * - API integration for field preferences
 * - Error handling for corrupted preferences data
 */

test.describe('Conversion Report - Field Preferences', () => {
  let conversionReportPage: ConversionReportPage;

  test.describe('Field Preferences Loading and Initialization', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD load field preferences from API WHEN navigating to campaign conversion', async ({ authenticatedPage }) => {
      await test.step('Navigate to campaign conversion and verify API call', async () => {
        // given
        const apiCallPromise = conversionReportPage.verifyAPICalledWithReportType('CONVERSION_REPORT');

        // when
        await conversionReportPage.navigateToCampaignConversion();

        // then
        const apiCalled = await apiCallPromise;
        expect(apiCalled).toBeTruthy();

        // Verify filter tabs are visible
        const tabsVisible = await conversionReportPage.areFilterTabsVisible();
        expect(tabsVisible).toBeTruthy();
      });
    });

    test('SHOULD display default field preferences WHEN no saved preferences exist', async ({ authenticatedPage }) => {
      await test.step('Clear storage and verify default fields', async () => {
        // given
        await conversionReportPage.clearSessionStorageFieldPreferences();

        // when
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // then
        // Should have some default fields selected
        const selectedCount = await conversionReportPage.getSelectedFiltersCount();
        expect(selectedCount).toBeGreaterThan(0);

        // Should have total tabs available
        const totalCount = await conversionReportPage.getTotalFilterTabsCount();
        expect(totalCount).toBeGreaterThan(0);
      });
    });

    test('SHOULD load field preferences from sessionStorage WHEN navigating directly', async ({ authenticatedPage }) => {
      await test.step('Set sessionStorage preferences and verify loading', async () => {
        // given
        const preferredFields = ['browser', 'city', 'deviceType'];
        await conversionReportPage.setSessionStorageFieldPreferences(preferredFields);

        // when
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // then
        const selectedKeys = await conversionReportPage.getSelectedFilterKeys();
        expect(selectedKeys).toEqual(expect.arrayContaining(preferredFields));
      });
    });
  });

  test.describe('Field Selection and Deselection', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
      await conversionReportPage.navigateToCampaignConversion();
      await conversionReportPage.waitForFilterTabsToRender();
    });

    test('SHOULD allow selecting field tabs WHEN user clicks on them', async ({ authenticatedPage }) => {
      await test.step('Click field tabs and verify selection', async () => {
        // given
        const fieldName = 'browser';
        const wasInitiallySelected = await conversionReportPage.isFilterTabSelected(fieldName);

        // when
        await conversionReportPage.clickFilterTab(fieldName);

        // then
        const isNowSelected = await conversionReportPage.isFilterTabSelected(fieldName);
        expect(isNowSelected).toBe(!wasInitiallySelected);
      });
    });

    test('SHOULD allow deselecting field tabs WHEN user clicks selected tabs', async ({ authenticatedPage }) => {
      await test.step('Deselect field tabs and verify state', async () => {
        // given
        const fieldName = 'city';
        // First ensure it's selected
        if (!(await conversionReportPage.isFilterTabSelected(fieldName))) {
          await conversionReportPage.clickFilterTab(fieldName);
        }
        expect(await conversionReportPage.isFilterTabSelected(fieldName)).toBeTruthy();

        // when
        await conversionReportPage.clickFilterTab(fieldName);

        // then
        const isStillSelected = await conversionReportPage.isFilterTabSelected(fieldName);
        expect(isStillSelected).toBeFalsy();
      });
    });

    test('SHOULD update selected count WHEN field tabs are toggled', async ({ authenticatedPage }) => {
      await test.step('Toggle field tabs and verify count changes', async () => {
        // given
        const initialCount = await conversionReportPage.getSelectedFiltersCount();

        // when
        const fieldName = 'deviceType';
        await conversionReportPage.clickFilterTab(fieldName);

        // then
        const newCount = await conversionReportPage.getSelectedFiltersCount();
        expect(newCount).toBe(initialCount + 1);
      });
    });

    test('SHOULD allow multiple field selection WHEN user clicks multiple tabs', async ({ authenticatedPage }) => {
      await test.step('Select multiple fields and verify all are selected', async () => {
        // given
        const fieldsToSelect = ['browser', 'city', 'deviceType'];

        // when
        for (const field of fieldsToSelect) {
          await conversionReportPage.clickFilterTab(field);
        }

        // then
        const selectedKeys = await conversionReportPage.getSelectedFilterKeys();
        for (const field of fieldsToSelect) {
          expect(selectedKeys).toContain(field);
        }
      });
    });
  });

  test.describe('Field Preferences Persistence', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD persist field preferences in sessionStorage WHEN page reloads', async ({ authenticatedPage }) => {
      await test.step('Set preferences, reload page, and verify persistence', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        const preferredFields = ['browser', 'city', 'deviceType'];
        for (const field of preferredFields) {
          await conversionReportPage.clickFilterTab(field);
        }

        const initialSelection = await conversionReportPage.getSelectedFilterKeys();

        // when
        await conversionReportPage.reloadPage();

        // then
        const afterReloadSelection = await conversionReportPage.getSelectedFilterKeys();
        expect(afterReloadSelection).toEqual(expect.arrayContaining(initialSelection));
      });
    });

    test('SHOULD save field preferences to API WHEN Save Filters button is clicked', async ({ authenticatedPage }) => {
      await test.step('Click Save Filters and verify API call', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        const preferredFields = ['browser', 'city'];
        for (const field of preferredFields) {
          await conversionReportPage.clickFilterTab(field);
        }

        // when
        const saveButtonVisible = await conversionReportPage.saveFiltersButton.isVisible();
        if (saveButtonVisible) {
          await conversionReportPage.saveFiltersButton.click();
          await conversionReportPage.waitForFieldPreferencesAPI();
        }

        // then
        const selectedKeys = await conversionReportPage.getSelectedFilterKeys();
        expect(selectedKeys).toEqual(expect.arrayContaining(preferredFields));
      });
    });

    test('SHOULD clear field preferences WHEN Clear Filters button is clicked', async ({ authenticatedPage }) => {
      await test.step('Click Clear Filters and verify all filters are cleared', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // Select some filters first
        await conversionReportPage.clickFilterTab('browser');
        await conversionReportPage.clickFilterTab('city');

        expect(await conversionReportPage.getSelectedFiltersCount()).toBeGreaterThan(0);

        // when
        const clearButtonVisible = await conversionReportPage.clearFiltersButton.isVisible();
        if (clearButtonVisible) {
          await conversionReportPage.clearFiltersButton.click();
          await conversionReportPage.waitForFieldPreferencesAPI();
        }

        // then
        const noFiltersSelected = await conversionReportPage.verifyNoFiltersSelected();
        expect(noFiltersSelected).toBeTruthy();
      });
    });
  });

  test.describe('Field Preferences Error Handling', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD handle corrupted sessionStorage gracefully WHEN loading preferences', async ({ authenticatedPage }) => {
      await test.step('Set corrupted data and verify graceful handling', async () => {
        // given
        await setupConversionReportMocks(authenticatedPage);
        await setupFieldPreferencesErrorMocks(authenticatedPage);
        await conversionReportPage.setCorruptedSessionStorage();

        // when
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // then
        // Should still load the page without errors
        const tabsVisible = await conversionReportPage.areFilterTabsVisible();
        expect(tabsVisible).toBeTruthy();

        const noErrors = await conversionReportPage.hasNoErrors();
        expect(noErrors).toBeTruthy();
      });
    });

    test('SHOULD handle API errors gracefully WHEN field preferences API fails', async ({ authenticatedPage }) => {
      await test.step('Mock API failure and verify fallback behavior', async () => {
        // given
        await setupConversionReportMocks(authenticatedPage);
        await setupFieldPreferencesErrorMocks(authenticatedPage);

        // when
        await conversionReportPage.navigateToCampaignConversion();

        // then
        // Should still show the page even with API errors
        const tabsVisible = await conversionReportPage.areFilterTabsVisible();
        expect(tabsVisible).toBeTruthy();

        // Should show some default fields even if API fails
        const totalTabs = await conversionReportPage.getTotalFilterTabsCount();
        expect(totalTabs).toBeGreaterThan(0);
      });
    });

    test('SHOULD handle old format sessionStorage WHEN upgrading preferences', async ({ authenticatedPage }) => {
      await test.step('Set old format data and verify migration', async () => {
        // given
        await setupConversionReportMocks(authenticatedPage);
        await setupFieldPreferencesMocks(authenticatedPage);
        await conversionReportPage.setOldFormatSessionStorage();

        // when
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // then
        // Should handle old format gracefully
        const tabsVisible = await conversionReportPage.areFilterTabsVisible();
        expect(tabsVisible).toBeTruthy();

        const noErrors = await conversionReportPage.hasNoErrors();
        expect(noErrors).toBeTruthy();
      });
    });
  });

  test.describe('Field Preferences with Empty Data', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportEmptyMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD display field preferences even WHEN no conversion data exists', async ({ authenticatedPage }) => {
      await test.step('Navigate with empty data and verify field preferences still work', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // when
        await conversionReportPage.clickFilterTab('browser');

        // then
        const isFieldSelected = await conversionReportPage.isFilterTabSelected('browser');
        expect(isFieldSelected).toBeTruthy();

        // Should still show tabs even with empty data
        const tabsVisible = await conversionReportPage.areFilterTabsVisible();
        expect(tabsVisible).toBeTruthy();
      });
    });
  });

  test.describe('Field Preferences Accessibility', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
      await conversionReportPage.navigateToCampaignConversion();
      await conversionReportPage.waitForFilterTabsToRender();
    });

    test('SHOULD have proper ARIA attributes on filter tabs', async ({ authenticatedPage }) => {
      await test.step('Verify ARIA attributes on filter tabs', async () => {
        // given
        const filterTabs = await conversionReportPage.getFilterTabs();

        // when & then
        for (const tab of filterTabs) {
          // Check for proper button role or tabindex
          const hasInteractiveRole = await tab.evaluate((el) => {
            const role = el.getAttribute('role');
            const tabindex = el.getAttribute('tabindex');
            return role === 'button' || role === 'tab' || tabindex !== null;
          });
          expect(hasInteractiveRole).toBeTruthy();
        }
      });
    });

    test('SHOULD be keyboard navigable WHEN using tab key', async ({ authenticatedPage }) => {
      await test.step('Test keyboard navigation through filter tabs', async () => {
        // given
        await conversionReportPage.page.keyboard.press('Tab');

        // when
        // Try to focus first filter tab
        const firstTab = await conversionReportPage.getFilterTabByKey('browser');
        if (firstTab) {
          await firstTab.focus();

          // then
          const isFocused = await firstTab.evaluate((el) => document.activeElement === el);
          expect(isFocused).toBeTruthy();
        }
      });
    });
  });
});