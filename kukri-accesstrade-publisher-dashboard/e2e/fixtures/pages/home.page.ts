import { Locator, Page } from '@playwright/test';
import { BasePage } from '../base-page';

/**
 * Page Object Model for Home/Landing Page
 */
export class HomePage extends BasePage {
  // Locators
  private readonly rootElement: Locator;
  private readonly headerMenu: Locator;
  private readonly languageSwitch: Locator;

  constructor(page: Page) {
    super(page);
    this.rootElement = page.locator('#site-head');
    this.headerMenu = page.locator('header');
    this.languageSwitch = page.locator('.language-switch');
  }

  /**
   * Navigate to the home page
   */
  async navigateToHome() {
    await this.goto('/');
    await this.waitForPageLoad();
  }

  /**
   * Wait for the home page to load
   */
  async waitForPageLoad() {
    await this.rootElement.waitFor({ state: 'visible' });
  }

  /**
   * Check if the page is loaded correctly
   * @returns Boolean indicating if page is loaded
   */
  async isPageLoaded(): Promise<boolean> {
    return await this.rootElement.isVisible();
  }

  /**
   * Get the current page URL
   * @returns Current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Check if header is visible
   * @returns Boolean indicating if header is visible
   */
  async isHeaderVisible(): Promise<boolean> {
    return await this.headerMenu.isVisible();
  }

  /**
   * Check if language switch is available
   * @returns Boolean indicating if language switch is available
   */
  async isLanguageSwitchAvailable(): Promise<boolean> {
    try {
      return await this.languageSwitch.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Wait for Angular to be ready
   * This is useful when waiting for Angular app to bootstrap
   */
  async waitForAngularReady() {
    await this.page.waitForFunction(() => {
      return (window as any).getAllAngularTestabilities !== undefined;
    }, { timeout: 30000 });
  }

  /**
   * Check for console errors
   * @returns Array of console error messages
   */
  async getConsoleErrors(): Promise<string[]> {
    const errors: string[] = [];
    this.page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    return errors;
  }
}
