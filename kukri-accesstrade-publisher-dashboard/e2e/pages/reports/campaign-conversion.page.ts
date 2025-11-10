import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for Campaign Conversion page
 *
 * Represents the detailed conversion view for a single campaign.
 * Provides methods to interact with filter tabs and verify field preferences are applied.
 */
export class CampaignConversionPage {
  readonly page: Page;
  readonly backButton: Locator;
  readonly campaignNameElement: Locator;
  readonly filterTabsSection: Locator;
  readonly filterTabs: Locator;
  readonly conversionTable: Locator;
  readonly loadingIndicator: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backButton = page.locator('.cv-back-btn');
    this.campaignNameElement = page.locator('.cv-campaign-name');
    this.filterTabsSection = page.locator('.filter-tabs-section');
    this.filterTabs = page.locator('.filter-tab');
    this.conversionTable = page.locator('.cv-table');
    this.loadingIndicator = page.locator('ngx-loading');
  }

  /**
   * Wait for campaign conversion view to be visible
   */
  async waitForPageVisible(): Promise<void> {
    await this.campaignNameElement.waitFor({ state: 'visible', timeout: 15000 });
  }

  /**
   * Wait for loading to complete
   */
  async waitForLoadingComplete(): Promise<void> {
    await this.loadingIndicator.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {
      // Loading indicator might not appear for quick loads, that's OK
    });
  }

  /**
   * Check if campaign conversion page is visible
   */
  async isVisible(): Promise<boolean> {
    try {
      await this.waitForPageVisible();
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get the campaign name displayed in the header
   */
  async getCampaignName(): Promise<string> {
    return await this.campaignNameElement.textContent() || '';
  }

  /**
   * Wait for filter tabs section to be visible
   */
  async waitForFilterTabsVisible(): Promise<void> {
    await this.filterTabsSection.waitFor({ state: 'visible', timeout: 10000 });
  }

  /**
   * Check if filter tabs section is visible
   */
  async areFilterTabsVisible(): Promise<boolean> {
    try {
      await this.waitForFilterTabsVisible();
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get all filter tabs
   */
  async getFilterTabs(): Promise<Locator[]> {
    await this.waitForFilterTabsVisible();
    const count = await this.filterTabs.count();
    const tabs: Locator[] = [];
    for (let i = 0; i < count; i++) {
      tabs.push(this.filterTabs.nth(i));
    }
    return tabs;
  }

  /**
   * Get filter tab by text/name
   */
  async getFilterTabByName(name: string): Promise<Locator | null> {
    await this.waitForFilterTabsVisible();
    const tabs = await this.getFilterTabs();

    for (const tab of tabs) {
      const tabText = await tab.textContent();
      if (tabText?.trim() === name) {
        return tab;
      }
    }

    return null;
  }

  /**
   * Check if a specific filter tab is selected/active
   */
  async isFilterTabSelected(name: string): Promise<boolean> {
    const tab = await this.getFilterTabByName(name);
    if (!tab) return false;

    const classes = await tab.getAttribute('class');
    return classes?.includes('active') || false;
  }

  /**
   * Get all selected filter tab names
   */
  async getSelectedFilterTabNames(): Promise<string[]> {
    await this.waitForFilterTabsVisible();
    const selectedTabs: string[] = [];
    const tabs = await this.getFilterTabs();

    for (const tab of tabs) {
      const classes = await tab.getAttribute('class');
      if (classes?.includes('active')) {
        const text = await tab.textContent();
        if (text) {
          selectedTabs.push(text.trim());
        }
      }
    }

    return selectedTabs;
  }

  /**
   * Get count of selected filter tabs
   */
  async getSelectedFilterTabCount(): Promise<number> {
    const selectedTabs = await this.getSelectedFilterTabNames();
    return selectedTabs.length;
  }

  /**
   * Click on a filter tab by name
   */
  async clickFilterTab(name: string): Promise<void> {
    const tab = await this.getFilterTabByName(name);
    if (!tab) {
      throw new Error(`Filter tab with name "${name}" not found`);
    }
    await tab.click();
    await this.page.waitForTimeout(500); // Wait for UI update
  }

  /**
   * Check if conversion table has the expected dynamic columns based on selected filters
   */
  async hasTableColumnForFilter(filterName: string): Promise<boolean> {
    const headers = this.conversionTable.locator('thead th');
    const count = await headers.count();

    for (let i = 0; i < count; i++) {
      const headerText = await headers.nth(i).textContent();
      if (headerText?.trim() === filterName) {
        return true;
      }
    }

    return false;
  }

  /**
   * Get all dynamic column headers (filter columns) from the table
   */
  async getDynamicTableColumns(): Promise<string[]> {
    const columns: string[] = [];
    const headers = this.conversionTable.locator('thead th.dynamic-column');
    const count = await headers.count();

    for (let i = 0; i < count; i++) {
      const text = await headers.nth(i).textContent();
      if (text) {
        columns.push(text.trim());
      }
    }

    return columns;
  }

  /**
   * Navigate back to campaign summary
   */
  async clickBackButton(): Promise<void> {
    await this.backButton.click();
    await this.page.waitForTimeout(1000);
  }

  /**
   * Get filter count text from header (e.g., "3 filters selected")
   */
  async getFilterCountText(): Promise<string | null> {
    const filterCount = this.page.locator('.filter-count');
    try {
      return await filterCount.textContent();
    } catch {
      return null;
    }
  }

  /**
   * Check if "Save Filters" button is visible
   */
  async isSaveFiltersButtonVisible(): Promise<boolean> {
    const saveButton = this.page.locator('.filter-btn.save-btn');
    return await saveButton.isVisible().catch(() => false);
  }

  /**
   * Check if "Clear" button is visible
   */
  async isClearButtonVisible(): Promise<boolean> {
    const clearButton = this.page.locator('.filter-btn.clear-btn');
    return await clearButton.isVisible().catch(() => false);
  }
}
