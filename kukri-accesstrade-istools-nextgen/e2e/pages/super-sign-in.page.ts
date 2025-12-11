import {expect, Locator, Page} from '@playwright/test';

/**
 * Page Object Model for Super Sign-In page
 */
export class SuperSignInPage {
  readonly page: Page;

  // Page elements
  readonly loadingSpinner: Locator;
  readonly loadingMessage: Locator;
  readonly errorIcon: Locator;
  readonly errorTitle: Locator;
  readonly errorMessage: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]').or(page.locator('.loading-spinner'));
    this.loadingMessage = page.locator('text=Processing authentication...');
    this.errorIcon = page.locator('[data-testid="error-icon"]').or(page.locator('.text-red-500 svg').first());
    this.errorTitle = page.getByRole('heading', { name: 'Authentication Failed' });
    this.errorMessage = page.locator('.text-sm.text-gray-600, .text-gray-400');
    this.closeButton = page.locator('button:has-text("Close Window")');
  }

  /**
   * Navigate to super sign-in page with token (query param)
   */
  async gotoWithQueryToken(token: string, returnUrl?: string) {
    let url = `/sign-in/super-sign-in?token=${encodeURIComponent(token)}`;
    if (returnUrl) {
      url += `&returnUrl=${encodeURIComponent(returnUrl)}`;
    }
    await this.page.goto(url);
  }

  /**
   * Navigate to super sign-in page with token (hash)
   */
  async gotoWithHashToken(token: string, returnUrl?: string) {
    const url = `/sign-in/super-sign-in`;
    let hash = `#?token=${encodeURIComponent(token)}`;
    if (returnUrl) {
      hash += `&returnUrl=${encodeURIComponent(returnUrl)}`;
    }
    await this.page.goto(url + hash);
  }

  /**
   * Navigate to super sign-in page without token (should fail)
   */
  async gotoWithoutToken() {
    await this.page.goto('/sign-in/super-sign-in');
  }

  /**
   * Wait for processing to complete (success or error)
   */
  async waitForProcessing() {
    // Wait for either redirect (success) or error message (failure)
    try {
      await Promise.race([
        this.page.waitForURL(/\/istools/, { timeout: 10000 }),
        this.errorTitle.waitFor({ state: 'visible', timeout: 10000 }),
      ]);
    } catch {
      // Either navigation happened or error showed
    }
  }

  /**
   * Wait for successful authentication and redirect
   */
  async waitForSuccess(expectedUrl: string = '/istools') {
    try {
      // First try waiting for URL change
      await this.page.waitForURL(new RegExp(expectedUrl), { timeout: 15000 });
    } catch (urlError) {
      // If URL wait fails, try waiting for navigation to complete
      console.log('URL wait failed, trying navigation wait...');
      await this.page.waitForLoadState('networkidle', { timeout: 15000 });
      
      // Check if we're on the right page
      const currentUrl = this.page.url();
      if (!currentUrl.includes(expectedUrl)) {
        // Try waiting a bit more and check again
        await this.page.waitForTimeout(2000);
        const finalUrl = this.page.url();
        if (!finalUrl.includes(expectedUrl)) {
          throw new Error(`Expected to be redirected to ${expectedUrl}, but current URL is: ${finalUrl}`);
        }
      }
    }
  }

  /**
   * Check if loading state is shown
   */
  async isLoading(): Promise<boolean> {
    try {
      return await this.loadingMessage.isVisible({ timeout: 2000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if error state is shown
   */
  async hasError(): Promise<boolean> {
    try {
      return await this.errorTitle.isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string | null> {
    try {
      if (await this.errorMessage.isVisible({ timeout: 5000 })) {
        const messages = await this.errorMessage.allTextContents();
        return messages.find(m => m.trim().length > 0) || null;
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Click close button (on error screen)
   */
  async clickClose() {
    await this.closeButton.click();
  }

  /**
   * Verify error state is displayed
   */
  async verifyErrorState(expectedMessage?: string) {
    await expect(this.errorTitle).toBeVisible();
    await expect(this.errorIcon).toBeVisible();
    await expect(this.closeButton).toBeVisible();

    if (expectedMessage) {
      const actualMessage = await this.getErrorMessage();
      expect(actualMessage).toContain(expectedMessage);
    }
  }

  /**
   * Get authentication cookies
   */
  async getAuthCookies() {
    const cookies = await this.page.context().cookies();
    return {
      accountId: cookies.find(c => c.name === 'accountId')?.value,
      userUid: cookies.find(c => c.name === 'userUid')?.value,
      secretKey: cookies.find(c => c.name === 'secretKey')?.value,
    };
  }

  /**
   * Get localStorage authentication data
   */
  async getLocalStorageAuth() {
    return await this.page.evaluate(() => {
      return {
        accountId: localStorage.getItem('accountId'),
        userUid: localStorage.getItem('userUid'),
        secretKey: localStorage.getItem('secretKey'),
        email: localStorage.getItem('email'),
      };
    });
  }

  /**
   * Verify authentication state (both cookies and localStorage)
   */
  async verifyAuthState(expectedAccountId?: string) {
    const cookies = await this.getAuthCookies();
    const localStorage = await this.getLocalStorageAuth();

    expect(cookies.accountId).toBeTruthy();
    expect(cookies.userUid).toBeTruthy();
    expect(cookies.secretKey).toBeTruthy();

    expect(localStorage.accountId).toBeTruthy();
    expect(localStorage.userUid).toBeTruthy();
    expect(localStorage.secretKey).toBeTruthy();

    // Verify cookies and localStorage are in sync
    expect(cookies.accountId).toBe(localStorage.accountId);
    expect(cookies.userUid).toBe(localStorage.userUid);
    expect(cookies.secretKey).toBe(localStorage.secretKey);

    if (expectedAccountId) {
      expect(cookies.accountId).toBe(expectedAccountId);
    }
  }

  /**
   * Clear authentication state
   */
  async clearAuthState() {
    // First navigate to a page where we can access localStorage
    await this.page.goto('/');

    // Now clear cookies and localStorage
    await this.page.context().clearCookies();
    await this.page.evaluate(() => {
      try {
        localStorage.removeItem('accountId');
        localStorage.removeItem('userUid');
        localStorage.removeItem('secretKey');
        localStorage.removeItem('email');
      } catch (e) {
        // Ignore errors if localStorage is not accessible
      }
    });
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Check if redirected to expected URL
   */
  async isRedirectedTo(expectedUrl: string): Promise<boolean> {
    const currentUrl = this.getCurrentUrl();
    return currentUrl.includes(expectedUrl);
  }
}
