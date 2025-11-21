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
      await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
      await this.page.waitForLoadState('networkidle', { timeout: 20000 });
    } catch (error) {
      console.log('Navigation timeout, continuing...');
      // Continue even if network idle times out
    }
  }

  /**
   * Wait for Angular app to stabilize
   * Essential for preventing flaky tests with Angular apps
   */
  async waitForAngularStability(): Promise<void> {
    await this.page.evaluate(() => {
      return new Promise<void>((resolve) => {
        const checkAngular = () => {
          if (typeof (window as any).getAllAngularTestabilities === 'function') {
            const testabilities = (window as any).getAllAngularTestabilities();
            if (testabilities && testabilities.length > 0) {
              testabilities[0].whenStable(() => resolve());
            } else {
              setTimeout(() => resolve(), 1000);
            }
          } else {
            setTimeout(() => resolve(), 1000);
          }
        };
        checkAngular();
      });
    }).catch(() => {
      // If Angular testability is not available, just continue
      console.log('Angular testability not available, continuing...');
    });
  }

  /**
   * Disable animations and transitions to speed up tests
   * Call this once per page to prevent animation-related flakiness
   */
  async disableAnimations(): Promise<void> {
    await this.page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
          -webkit-animation-duration: 0s !important;
          -webkit-animation-delay: 0s !important;
          -webkit-transition-duration: 0s !important;
          -webkit-transition-delay: 0s !important;
        }
      `
    }).catch(() => {
      console.log('Could not disable animations');
    });
  }

  /**
   * Wait for element with retry mechanism
   * Helps prevent flaky tests due to timing issues
   * @param selector - CSS selector
   * @param maxRetries - Maximum number of retries (default: 3)
   * @param baseTimeout - Base timeout in ms (default: 10000)
   */
  async waitForElementWithRetry(
    selector: string,
    maxRetries: number = 3,
    baseTimeout: number = 10000
  ): Promise<void> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        const timeout = baseTimeout * (i + 1);
        await this.page.waitForSelector(selector, {
          state: 'visible',
          timeout: timeout
        });
        return;
      } catch (e) {
        if (i === maxRetries - 1) {
          throw new Error(`Element ${selector} not found after ${maxRetries} retries`);
        }
        console.log(`Retry ${i + 1}/${maxRetries} for selector: ${selector}`);
        await this.page.waitForTimeout(1000 * (i + 1));
      }
    }
  }

  /**
   * Safe click that waits for element to be ready
   * Prevents "element is not clickable" errors
   * @param selector - CSS selector
   */
  async safeClick(selector: string): Promise<void> {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible', timeout: 30000 });
    await element.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(200); // Small delay after scroll
    await element.click({ force: false });
  }
}
