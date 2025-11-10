import { Page, Locator } from '@playwright/test';

/**
 * Page Object Model for Campaign Summary page
 *
 * Represents the campaign summary table in the conversion report.
 * Provides methods to interact with campaign rows and navigate to campaign details.
 */
export class CampaignSummaryPage {
  readonly page: Page;
  readonly campaignTable: Locator;
  readonly campaignRows: Locator;
  readonly loadingIndicator: Locator;

  constructor(page: Page) {
    this.page = page;
    this.campaignTable = page.locator('.cv-table');
    this.campaignRows = page.locator('.cv-table tbody tr.table-row');
    this.loadingIndicator = page.locator('ngx-loading');
  }

  /**
   * Wait for campaign summary table to be visible
   */
  async waitForTableVisible(): Promise<void> {
    await this.campaignTable.waitFor({ state: 'visible', timeout: 15000 });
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
   * Get all campaign rows
   */
  async getCampaignRows(): Promise<Locator[]> {
    await this.waitForTableVisible();
    const count = await this.campaignRows.count();
    const rows: Locator[] = [];
    for (let i = 0; i < count; i++) {
      rows.push(this.campaignRows.nth(i));
    }
    return rows;
  }

  /**
   * Get campaign row by index (0-based)
   */
  async getCampaignRowByIndex(index: number): Promise<Locator> {
    await this.waitForTableVisible();
    return this.campaignRows.nth(index);
  }

  /**
   * Get campaign name from a row
   */
  async getCampaignName(row: Locator): Promise<string> {
    const nameElement = row.locator('.campaign-name');
    return await nameElement.textContent() || '';
  }

  /**
   * Click on a campaign row to view details
   */
  async clickCampaignRow(index: number): Promise<void> {
    const row = await this.getCampaignRowByIndex(index);
    await row.click();

    // Wait for navigation to campaign-conversion view
    await this.page.waitForTimeout(1000);
  }

  /**
   * Click on first campaign in the list
   */
  async clickFirstCampaign(): Promise<void> {
    await this.clickCampaignRow(0);
  }

  /**
   * Check if campaign summary is visible
   */
  async isVisible(): Promise<boolean> {
    try {
      await this.waitForTableVisible();
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get total number of campaigns displayed
   */
  async getCampaignCount(): Promise<number> {
    await this.waitForTableVisible();
    return await this.campaignRows.count();
  }
}
