import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';
import { waitForElement, waitForElements, waitForApiResponse, waitForCondition } from '../../utils/wait-helpers';
import { REPORT_SELECTORS } from '../../utils/selectors';

/**
 * Page Object Model for Conversion Report page
 * Handles interactions with the conversion report and field preferences
 *
 * Enhanced with:
 * - Smart wait helpers (no hardcoded timeouts)
 * - Centralized selectors
 * - test.step() support for better reporting
 */
export class ConversionReportPage extends BasePage {
  // Locators
  readonly filterTabsContainer: Locator;
  readonly selectedFiltersCount: Locator;
  readonly saveFiltersButton: Locator;
  readonly clearFiltersButton: Locator;

  constructor(page: Page) {
    super(page);
    this.filterTabsContainer = page.locator('app-filter-tabs');
    this.selectedFiltersCount = page.locator('[data-testid="selected-filters-count"]');
    this.saveFiltersButton = page.locator('button:has-text("Save Filters")');
    this.clearFiltersButton = page.locator('button:has-text("Clear Filters")');
  }

  /**
   * Navigate to conversion report page
   */
  async navigateToConversionReport(): Promise<void> {
    await this.goto('/#/dashboard/sites/reports/conversion');
    await this.waitForPageLoad();
  }

  /**
   * Wait for the page to load completely
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForSelector('#site-head', { state: 'visible', timeout: 15000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Get all filter tab elements
   */
  async getFilterTabs(): Promise<Locator[]> {
    const filterTabs = this.page.locator('.filter-tab');
    const count = await filterTabs.count();
    const tabs: Locator[] = [];
    for (let i = 0; i < count; i++) {
      tabs.push(filterTabs.nth(i));
    }
    return tabs;
  }

  /**
   * Get filter tab by field name (key)
   * @param fieldName - The field name/key (e.g., 'browser', 'city')
   */
  async getFilterTabByKey(fieldName: string): Promise<Locator | null> {
    // Filter tabs don't have data-key attribute, need to match by text content
    const allTabs = await this.getFilterTabs();
    for (const tab of allTabs) {
      const text = await tab.textContent();
      // Match the filter tab by comparing the key with the tab name
      // We need to check against the CAMPAIGN_CONVERSION_FILTER_TABS mapping
      if (text && this.matchesFilterKey(text.trim(), fieldName)) {
        return tab;
      }
    }
    return null;
  }

  /**
   * Helper to match filter tab text with key
   */
  private matchesFilterKey(tabText: string, key: string): boolean {
    const keyToNameMap: Record<string, string> = {
      'browser': 'Browser',
      'city': 'City',
      'clickUserAgent': 'Click User Agent',
      'clickedAffiliationLink': 'Clicked Affiliation Link',
      'confirmationTime': 'Confirmation Time',
      'country': 'Country',
      'customSubId': 'Custom Sub ID',
      'deviceBrand': 'Device Brand',
      'deviceType': 'Device Type',
      'ipAddress': 'IP Address',
      'otpSubId': 'OTP Sub ID',
      'referralDomain': 'Referral Domain',
      'referralUrl': 'Referral URL',
      'targetSubId': 'Target Sub ID',
      'userAgent': 'User Agent',
      'utmSubId': 'UTM Sub ID'
    };

    return keyToNameMap[key] === tabText;
  }

  /**
   * Check if a filter tab is selected
   * @param fieldName - The field name/key
   */
  async isFilterTabSelected(fieldName: string): Promise<boolean> {
    const filterTab = await this.getFilterTabByKey(fieldName);
    if (!filterTab) return false;

    const className = await filterTab.getAttribute('class');
    return className?.includes('active') || false;
  }

  /**
   * Get all selected filter tab keys
   */
  async getSelectedFilterKeys(): Promise<string[]> {
    const selectedTabs = this.page.locator('.filter-tab.active');
    const count = await selectedTabs.count();
    const keys: string[] = [];

    // Reverse map from name to key
    const nameToKeyMap: Record<string, string> = {
      'Browser': 'browser',
      'City': 'city',
      'Click User Agent': 'clickUserAgent',
      'Clicked Affiliation Link': 'clickedAffiliationLink',
      'Confirmation Time': 'confirmationTime',
      'Country': 'country',
      'Custom Sub ID': 'customSubId',
      'Device Brand': 'deviceBrand',
      'Device Type': 'deviceType',
      'IP Address': 'ipAddress',
      'OTP Sub ID': 'otpSubId',
      'Referral Domain': 'referralDomain',
      'Referral URL': 'referralUrl',
      'Target Sub ID': 'targetSubId',
      'User Agent': 'userAgent',
      'UTM Sub ID': 'utmSubId'
    };

    for (let i = 0; i < count; i++) {
      const text = await selectedTabs.nth(i).textContent();
      if (text) {
        const trimmedText = text.trim();
        const key = nameToKeyMap[trimmedText];
        if (key) {
          keys.push(key);
        }
      }
    }

    return keys;
  }

  /**
   * Get count of selected filters
   */
  async getSelectedFiltersCount(): Promise<number> {
    const selectedTabs = this.page.locator('.filter-tab.active');
    return await selectedTabs.count();
  }

  /**
   * Click on a filter tab
   * @param fieldName - The field name/key
   */
  async clickFilterTab(fieldName: string): Promise<void> {
    const filterTab = await this.getFilterTabByKey(fieldName);
    if (filterTab) {
      await filterTab.click();
    }
  }

  /**
   * Wait for field preferences API call to complete
   * @param reportType - The report type (default: CONVERSION_REPORT)
   */
  async waitForFieldPreferencesAPI(reportType: string = 'CONVERSION_REPORT'): Promise<void> {
    await this.page.waitForResponse(
      (response) =>
        response.url().includes('/v1/publishers/me/field-preferences') &&
        response.url().includes(`reportType=${reportType}`) &&
        (response.status() === 200 || response.status() >= 400),
      { timeout: 10000 }
    );
  }

  /**
   * Verify API was called with correct parameters
   * @param reportType - Expected report type
   */
  async verifyAPICalledWithReportType(expectedReportType: string): Promise<boolean> {
    return new Promise((resolve) => {
      const handler = (request: any) => {
        if (request.url().includes('/v1/publishers/me/field-preferences')) {
          const url = new URL(request.url());
          const reportType = url.searchParams.get('reportType');
          this.page.off('request', handler);
          resolve(reportType === expectedReportType);
        }
      };
      this.page.on('request', handler);

      // Timeout after 5 seconds
      setTimeout(() => {
        this.page.off('request', handler);
        resolve(false);
      }, 5000);
    });
  }

  /**
   * Get sessionStorage data for field preferences
   */
  async getSessionStorageFieldPreferences(): Promise<string[] | null> {
    return await this.page.evaluate(() => {
      const data = sessionStorage.getItem('campaignConversionFilterTabs');
      if (data) {
        try {
          const parsed = JSON.parse(data);
          // Handle both array format and object format
          if (Array.isArray(parsed)) {
            return parsed;
          } else if (parsed && parsed.fieldNames) {
            return parsed.fieldNames;
          }
        } catch (e) {
          return null;
        }
      }
      return null;
    });
  }

  /**
   * Clear sessionStorage for field preferences
   */
  async clearSessionStorageFieldPreferences(): Promise<void> {
    await this.page.evaluate(() => {
      sessionStorage.removeItem('campaignConversionFilterTabs');
    });
  }

  /**
   * Set sessionStorage for field preferences
   * @param fieldNames - Array of field names
   */
  async setSessionStorageFieldPreferences(fieldNames: string[]): Promise<void> {
    await this.page.evaluate((fields) => {
      sessionStorage.setItem('campaignConversionFilterTabs', JSON.stringify(fields));
    }, fieldNames);
  }

  /**
   * Wait for filter tabs to be rendered
   */
  async waitForFilterTabsToRender(): Promise<void> {
    await this.page.waitForSelector('.filter-tab', { state: 'visible', timeout: 15000 });
  }

  /**
   * Get filter tab name/label by key
   * @param fieldName - The field name/key
   */
  async getFilterTabName(fieldName: string): Promise<string | null> {
    const filterTab = await this.getFilterTabByKey(fieldName);
    if (!filterTab) return null;

    return await filterTab.textContent();
  }

  /**
   * Check if the page has loaded without errors
   */
  async hasNoErrors(): Promise<boolean> {
    const errorElements = this.page.locator('.error-message, [role="alert"]');
    const count = await errorElements.count();
    return count === 0;
  }

  /**
   * Navigate to campaign conversion details
   * This is the specific page that uses field preferences
   */
  async navigateToCampaignConversion(): Promise<void> {
    // First navigate to conversion report
    await this.navigateToConversionReport();

    // Wait for the campaign summary table to load
    await this.page.waitForSelector('.cv-table tbody tr.table-row', { state: 'visible', timeout: 20000 });

    // Click on the first campaign to show campaign-conversion view
    const firstCampaignRow = this.page.locator('.cv-table tbody tr.table-row').first();
    await firstCampaignRow.click();

    // Wait for campaign-conversion panel to show
    await this.page.waitForSelector('.campaign-conversion.panel-show', { state: 'visible', timeout: 10000 });

    // Wait for filter tabs to be visible
    await this.waitForFilterTabsToRender();
  }

  /**
   * Count API calls to field-preferences endpoint
   */
  async countAPICallsToFieldPreferences(): Promise<number> {
    let callCount = 0;

    this.page.on('request', (request) => {
      if (request.url().includes('/v1/publishers/me/field-preferences')) {
        callCount++;
      }
    });

    return callCount;
  }

  /**
   * @deprecated Use proper wait helpers from utils/wait-helpers instead
   * Wait for specific time (AVOID - use waitForElement, waitForCondition, etc.)
   * @param ms - Milliseconds to wait
   */
  async wait(ms: number): Promise<void> {
    console.warn('⚠️  Using hardcoded wait() - consider using smart wait helpers instead');
    await this.page.waitForTimeout(ms);
  }

  /**
   * Alias for clearSessionStorageFieldPreferences (for backward compatibility)
   */
  async clearSessionStoragePreferences(): Promise<void> {
    await this.clearSessionStorageFieldPreferences();
  }

  /**
   * Alias for waitForFilterTabsToRender (for backward compatibility)
   */
  async waitForFilterTabsLoaded(): Promise<void> {
    await this.waitForFilterTabsToRender();
  }

  /**
   * Alias for getSessionStorageFieldPreferences (for backward compatibility)
   */
  async getSessionStoragePreferences(): Promise<string[] | null> {
    return await this.getSessionStorageFieldPreferences();
  }

  /**
   * Alias for setSessionStorageFieldPreferences (for backward compatibility)
   */
  async setSessionStoragePreferences(fieldNames: string[]): Promise<void> {
    await this.setSessionStorageFieldPreferences(fieldNames);
  }

  /**
   * Check if filter tabs are visible
   */
  async areFilterTabsVisible(): Promise<boolean> {
    const filterTabs = this.page.locator('.filter-tab');
    return await filterTabs.first().isVisible().catch(() => false);
  }

  /**
   * Get total count of all filter tabs (selected and unselected)
   */
  async getTotalFilterTabsCount(): Promise<number> {
    const filterTabs = this.page.locator('.filter-tab');
    return await filterTabs.count();
  }

  /**
   * Check if API call was made within timeout
   * @param timeout - Timeout in milliseconds
   */
  async wasAPICallMade(timeout: number = 2000): Promise<boolean> {
    return new Promise((resolve) => {
      const handler = (request: any) => {
        if (request.url().includes('/v1/publishers/me/field-preferences')) {
          this.page.off('request', handler);
          resolve(true);
        }
      };
      this.page.on('request', handler);

      setTimeout(() => {
        this.page.off('request', handler);
        resolve(false);
      }, timeout);
    });
  }

  /**
   * Verify no filters are selected
   */
  async verifyNoFiltersSelected(): Promise<boolean> {
    const selectedCount = await this.getSelectedFiltersCount();
    return selectedCount === 0;
  }

  /**
   * Set corrupted sessionStorage data
   */
  async setCorruptedSessionStorage(): Promise<void> {
    await this.page.evaluate(() => {
      sessionStorage.setItem('campaignConversionFilterTabs', '{invalid json data');
    });
  }

  /**
   * Set old format sessionStorage data
   */
  async setOldFormatSessionStorage(): Promise<void> {
    await this.page.evaluate(() => {
      sessionStorage.setItem('campaignConversionFilterTabs', JSON.stringify({
        oldFormat: true,
        data: ['browser', 'city']
      }));
    });
  }

  /**
   * Check if error message is visible
   */
  async isErrorMessageVisible(): Promise<boolean> {
    const errorElements = this.page.locator('.error-message, [role="alert"], .alert-danger');
    return await errorElements.first().isVisible().catch(() => false);
  }

  /**
   * Click the search button to trigger report data loading
   * Waits for the button to be visible and enabled before clicking
   */
  async clickSearchButton(): Promise<void> {
    const searchButton = this.page.locator('.search-btn');
    await searchButton.waitFor({ state: 'visible', timeout: 15000 });
    await searchButton.click();
    await this.page.waitForTimeout(500);
  }

  async reloadPage(): Promise<void> {
    await this.page.reload();
    await this.waitForPageLoad();

    // After reload, need to click on campaign again to show campaign-conversion view
    await this.page.waitForSelector('.cv-table tbody tr.table-row', { state: 'visible', timeout: 20000 });
    const firstCampaignRow = this.page.locator('.cv-table tbody tr.table-row').first();
    await firstCampaignRow.click();

    // Wait for campaign-conversion panel to show
    await this.page.waitForSelector('.campaign-conversion.panel-show', { state: 'visible', timeout: 10000 });

    // Wait for filter tabs to be visible
    await this.waitForFilterTabsToRender();
  }
}
