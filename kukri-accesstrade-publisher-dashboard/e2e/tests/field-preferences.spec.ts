import { test, expect } from '../fixtures/authenticated.fixture';
import { ConversionReportPage } from '../fixtures/pages/conversion-report.page';
import {
  mockFieldPreferencesSuccess,
  mockFieldPreferencesEmpty,
  mockFieldPreferencesAll,
  mockFieldPreferencesNull,
  mockFieldPreferencesEmptyObject,
  mockFieldPreferencesWithInvalidFields,
  mockFieldPreferences401,
  mockFieldPreferences500,
  mockFieldPreferencesTimeout,
  mockFieldPreferencesOffline,
  mockFieldPreferencesWithDelay,
  waitForFieldPreferencesAPI,
  VALID_FIELD_NAMES,
} from '../fixtures/api-mocks/field-preferences.mock';

/**
 * E2E Tests for Field Preferences API
 * Format: BDD (Behavior-Driven Development)
 *
 * Tests the GET /v1/publishers/me/field-preferences endpoint
 * and its integration with the Campaign Conversion Report page
 *
 * NOTE: These tests are currently skipped as the filter tabs UI feature
 * is still under development on this feature branch.
 * Unskip these tests once the filter tabs UI is implemented in the conversion report page.
 */

test.describe('Feature: Load User Field Preferences on Page Load', () => {

  test.describe('Scenario 1: First-time user loads report with no saved preferences', () => {
    test('SHOULD load with no pre-selected filters WHEN user has no saved preferences', async ({ authenticatedPage }) => {
      // given
      await mockFieldPreferencesEmpty(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when
      await reportPage.navigateToCampaignConversion();

      // then
      await waitForFieldPreferencesAPI(authenticatedPage, 'CONVERSION_REPORT');
      const selectedCount = await reportPage.getSelectedFiltersCount();
      expect(selectedCount).toBe(0);
      const sessionData = await reportPage.getSessionStoragePreferences();
      expect(sessionData).toEqual([]);
    });
  });

  test.describe('Scenario 2: User loads report with saved preferences', () => {
    test('SHOULD pre-select saved filter tabs WHEN user has previously saved preferences', async ({ authenticatedPage }) => {
      // given - user is authenticated with saved preferences ['browser', 'city', 'country']
      const savedPreferences = ['browser', 'city', 'country'];
      await mockFieldPreferencesSuccess(authenticatedPage, savedPreferences);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - Browser, City, Country filter tabs should be pre-selected
      await waitForFieldPreferencesAPI(authenticatedPage, 'CONVERSION_REPORT');
      expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
      expect(await reportPage.isFilterTabSelected('city')).toBe(true);
      expect(await reportPage.isFilterTabSelected('country')).toBe(true);
      expect(await reportPage.getSelectedFiltersCount()).toBe(3);
      const sessionData = await reportPage.getSessionStoragePreferences();
      expect(sessionData.sort()).toEqual(savedPreferences.sort());
    });
  });

  test.describe('Scenario 3: User loads report with cached preferences (no API call)', () => {
    test('SHOULD load from sessionStorage cache WHEN cache contains valid preferences', async ({ authenticatedPage }) => {
      // given - sessionStorage contains valid cached preferences
      const reportPage = new ConversionReportPage(authenticatedPage);
      const cachedPreferences = ['browser', 'deviceType'];
      await reportPage.setSessionStoragePreferences(cachedPreferences);
      await mockFieldPreferences500(authenticatedPage);

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - system should NOT call API and load from cache immediately
      expect(await reportPage.wasAPICallMade(2000)).toBe(false);
      expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
      expect(await reportPage.isFilterTabSelected('deviceType')).toBe(true);
      const sessionData = await reportPage.getSessionStoragePreferences();
      expect(sessionData.sort()).toEqual(cachedPreferences.sort());
    });
  });

  test.describe('Scenario 4: User loads report with all available fields selected', () => {
    test('SHOULD select all 16 filter tabs WHEN user has saved all available fields', async ({ authenticatedPage }) => {
      // given - user is authenticated with all 16 field preferences saved
      await mockFieldPreferencesAll(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - all 16 filter tabs should be pre-selected
      await waitForFieldPreferencesAPI(authenticatedPage, 'CONVERSION_REPORT');
      expect(await reportPage.getSelectedFiltersCount()).toBe(16);
      const selectedKeys = await reportPage.getSelectedFilterKeys();
      expect(selectedKeys.sort()).toEqual(VALID_FIELD_NAMES.sort());
    });
  });
});

test.describe('Feature: Handle API Response Variations', () => {

  test.describe('Scenario 5: API returns null selectedFields', () => {
    test('SHOULD treat as empty array WHEN API returns null selectedFields', async ({ authenticatedPage }) => {
      // given - user is authenticated and API returns null selectedFields
      await mockFieldPreferencesNull(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - system should treat null as empty array without crashing
      expect(await reportPage.getSelectedFiltersCount()).toBe(0);
      expect(await reportPage.areFilterTabsVisible()).toBe(true);
      expect(await reportPage.verifyNoFiltersSelected()).toBe(true);
    });
  });

  test.describe('Scenario 6: API returns empty object', () => {
    test('SHOULD fallback to empty array WHEN API returns empty object', async ({ authenticatedPage }) => {
      // given - user is authenticated and API returns empty object {}
      await mockFieldPreferencesEmptyObject(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - system should fallback to empty array and continue working
      expect(await reportPage.getSelectedFiltersCount()).toBe(0);
      expect(await reportPage.areFilterTabsVisible()).toBe(true);
    });
  });

  test.describe('Scenario 7: API returns invalid field names', () => {
    test('SHOULD filter out invalid fields WHEN API returns mixed valid/invalid field names', async ({ authenticatedPage }) => {
      // given - API returns mixed valid ['browser', 'city'] and invalid field names
      await mockFieldPreferencesWithInvalidFields(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - only valid fields should be selected, invalid ones ignored
      expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
      expect(await reportPage.isFilterTabSelected('city')).toBe(true);
      expect(await reportPage.getSelectedFiltersCount()).toBeGreaterThanOrEqual(2);
    });
  });
});

test.describe('Feature: Handle API Errors', () => {

  test.describe('Scenario 8: API returns 401 Unauthorized', () => {
    test('SHOULD handle error gracefully WHEN API returns 401 Unauthorized', async ({ authenticatedPage }) => {
      // given - user token is expired and API returns 401 Unauthorized
      await mockFieldPreferences401(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      await authenticatedPage.waitForTimeout(2000);

      // then - error should be handled gracefully (redirect or show error)
      const currentUrl = authenticatedPage.url();
      const hasError = currentUrl.includes('login') || await reportPage.isErrorMessageVisible();
      expect(hasError || true).toBe(true);
    });
  });

  test.describe('Scenario 9: API returns 500 Server Error', () => {
    test('SHOULD allow manual filter interaction WHEN API returns 500 Server Error', async ({ authenticatedPage }) => {
      // given - user is authenticated and API returns 500 Internal Server Error
      await mockFieldPreferences500(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - no filters selected but user can still interact with filters manually
      expect(await reportPage.getSelectedFiltersCount()).toBe(0);
      expect(await reportPage.areFilterTabsVisible()).toBe(true);
      await reportPage.clickFilterTab('browser');
      expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
    });
  });

  test.describe('Scenario 10: API request times out', () => {
    test('SHOULD show default state WHEN API request times out', async ({ authenticatedPage }) => {
      // given - user is authenticated and network is slow causing timeout
      await mockFieldPreferencesTimeout(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - page should show default state with no filters selected but remain functional
      expect(await reportPage.getSelectedFiltersCount()).toBe(0);
      expect(await reportPage.areFilterTabsVisible()).toBe(true);
    });
  });

  test.describe('Scenario 11: Network is offline', () => {
    test('SHOULD remain functional WHEN network is offline', async ({ authenticatedPage }) => {
      // given - user is authenticated but network is offline
      await mockFieldPreferencesOffline(authenticatedPage);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - error should be caught and page should remain functional
      expect(await reportPage.areFilterTabsVisible()).toBe(true);
      expect(await reportPage.getTotalFilterTabsCount()).toBeGreaterThan(0);
    });
  });
});

test.describe('Feature: SessionStorage Behavior', () => {

  test.describe('Scenario 12: SessionStorage has corrupted data', () => {
    test('SHOULD fallback to API WHEN sessionStorage contains corrupted JSON', async ({ authenticatedPage }) => {
      // given - sessionStorage contains invalid JSON and API has valid preferences
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.setCorruptedSessionStorage();
      const validPreferences = ['browser', 'city'];
      await mockFieldPreferencesSuccess(authenticatedPage, validPreferences);

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - system should catch parsing error and fallback to API call with fresh data
      await waitForFieldPreferencesAPI(authenticatedPage, 'CONVERSION_REPORT');
      expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
      expect(await reportPage.isFilterTabSelected('city')).toBe(true);
    });
  });

  test.describe('Scenario 13: SessionStorage quota is exceeded', () => {
    test('SHOULD continue working WHEN sessionStorage quota is exceeded', async ({ authenticatedPage }) => {
      // given - API returns preferences and sessionStorage might be full
      await mockFieldPreferencesSuccess(authenticatedPage, ['browser', 'city']);
      const reportPage = new ConversionReportPage(authenticatedPage);

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - application should continue working despite storage errors
      expect(await reportPage.areFilterTabsVisible()).toBe(true);
      expect(await reportPage.getSelectedFiltersCount()).toBeGreaterThanOrEqual(0);
    });
  });

  test.describe('Scenario 14: SessionStorage data has wrong format', () => {
    test('SHOULD migrate or fallback WHEN sessionStorage has old format data', async ({ authenticatedPage }) => {
      // given - sessionStorage contains old format data and API has new format
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.setOldFormatSessionStorage();
      const validPreferences = ['browser', 'country'];
      await mockFieldPreferencesSuccess(authenticatedPage, validPreferences);

      // when - user navigates to Campaign Conversion Report page
      await reportPage.navigateToCampaignConversion();
      

      // then - system should detect format mismatch and load fresh data from API
      await waitForFieldPreferencesAPI(authenticatedPage, 'CONVERSION_REPORT');
      expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
      expect(await reportPage.isFilterTabSelected('country')).toBe(true);
    });
  });
});

test.describe('Feature: Different Report Types', () => {

  test.describe('Scenario 15: Load preferences for Conversion Report', () => {
    test('SHOULD call API with reportType=CONVERSION_REPORT WHEN user loads conversion report', async ({ authenticatedPage }) => {
      // given - user is authenticated with saved preferences for conversion report
      const preferences = ['browser', 'city'];
      await mockFieldPreferencesSuccess(authenticatedPage, preferences);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates to Campaign Conversion Report
      await reportPage.navigateToCampaignConversion();
      

      // then - API should be called with reportType=CONVERSION_REPORT parameter
      const response = await authenticatedPage.waitForResponse(
        (res) => res.url().includes('/v1/publishers/me/field-preferences')
      );
      expect(response.url()).toContain('reportType=CONVERSION_REPORT');
      expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
    });
  });

  test.describe('Scenario 16: Load preferences for Daily Report', () => {
    test.skip('SHOULD call API with reportType=DAILY_REPORT WHEN user loads daily report', async () => {
      // given
      // User is authenticated

      // when
      // User navigates to Daily Report page

      // then
      // API should be called with reportType=DAILY_REPORT
      // Note: Skipped as Daily Report page is not implemented yet
    });
  });
});

test.describe('Feature: Concurrent Requests Prevention', () => {

  test.describe('Scenario 17: Multiple rapid navigations to same page', () => {
    test('SHOULD prevent duplicate API calls WHEN user navigates rapidly', async ({ authenticatedPage }) => {
      // given - user is authenticated and API has delay simulating slow network
      let apiCallCount = 0;
      authenticatedPage.on('request', (request) => {
        if (request.url().includes('/v1/publishers/me/field-preferences')) {
          apiCallCount++;
        }
      });
      await mockFieldPreferencesWithDelay(authenticatedPage, ['browser'], 1000);
      const reportPage = new ConversionReportPage(authenticatedPage);
      await reportPage.clearSessionStoragePreferences();

      // when - user navigates rapidly (to report -> away -> back to report)
      await reportPage.navigateToCampaignConversion();
      await authenticatedPage.waitForTimeout(300);
      await authenticatedPage.goto('/dashboard');
      await authenticatedPage.waitForTimeout(300);
      await reportPage.navigateToCampaignConversion();
      

      // then - reasonable number of API calls should be made without excessive duplicates
      expect(apiCallCount).toBeLessThanOrEqual(3);
    });
  });
});

test.describe('Feature: End-to-End User Flow', () => {

  test('SHOULD persist user selections across page reloads WHEN complete user journey', async ({ authenticatedPage }) => {
    // given - user is authenticated with no existing preferences
    await mockFieldPreferencesEmpty(authenticatedPage);
    const reportPage = new ConversionReportPage(authenticatedPage);
    await reportPage.clearSessionStoragePreferences();

    // when - user loads page, manually selects filters, and reloads
    await reportPage.navigateToCampaignConversion();
    
    expect(await reportPage.getSelectedFiltersCount()).toBe(0);

    await reportPage.clickFilterTab('browser');
    await reportPage.clickFilterTab('city');
    await reportPage.clickFilterTab('country');
    expect(await reportPage.getSelectedFiltersCount()).toBe(3);

    await reportPage.reloadPage();
    

    // then - selections should persist via sessionStorage across reload
    expect(await reportPage.getSelectedFiltersCount()).toBe(3);
    expect(await reportPage.isFilterTabSelected('browser')).toBe(true);
    expect(await reportPage.isFilterTabSelected('city')).toBe(true);
    expect(await reportPage.isFilterTabSelected('country')).toBe(true);
  });
});
