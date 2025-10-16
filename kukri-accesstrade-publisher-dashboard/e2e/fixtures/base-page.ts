import { Page } from '@playwright/test';

/**
 * Base Page Object Model class
 * All page objects should extend this class
 */
export class BasePage {
  constructor(protected page: Page) { }

  /**
   * Navigate to a specific path
   * @param path - The path to navigate to (relative to baseURL)
   */
  async goto(path: string = '') {
    await this.page.goto(path);
  }

  /**
   * Get the page title
   * @returns The page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Wait for a specific selector to be visible
   * @param selector - CSS selector
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForSelector(selector: string, timeout?: number) {
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Click on an element
   * @param selector - CSS selector
   */
  async click(selector: string) {
    await this.page.click(selector);
  }

  /**
   * Fill an input field
   * @param selector - CSS selector
   * @param value - Value to fill
   */
  async fill(selector: string, value: string) {
    await this.page.fill(selector, value);
  }

  /**
   * Get text content from an element
   * @param selector - CSS selector
   * @returns Text content
   */
  async getText(selector: string): Promise<string | null> {
    return await this.page.textContent(selector);
  }

  /**
   * Check if an element is visible
   * @param selector - CSS selector
   * @returns Boolean indicating visibility
   */
  async isVisible(selector: string): Promise<boolean> {
    return await this.page.isVisible(selector);
  }

  /**
   * Take a screenshot
   * @param filename - Name of the screenshot file
   */
  async screenshot(filename: string) {
    await this.page.screenshot({ path: filename, fullPage: true });
  }

  /**
   * Wait for navigation to complete
   */
  async waitForNavigation() {
    try {
      await this.page.waitForLoadState('domcontentloaded', { timeout: 15000 });
      await this.page.waitForLoadState('networkidle', { timeout: 10000 });
    } catch (error) {
      console.log('Navigation timeout, continuing...');
      // Continue even if network idle times out
    }
  }
}
