import {expect, Locator, Page} from '@playwright/test';

/**
 * Page Object Model for Sign-In page
 */
export class SignInPage {
  readonly page: Page;

  // Page elements
  readonly pageTitle: Locator;
  readonly logo: Locator;
  readonly userIdInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordToggleButton: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;
  readonly footerText: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators
    this.pageTitle = page.getByRole('heading', { name: 'Welcome to Istools' });
    this.logo = page.getByAltText('AccessTrade Logo');
    this.userIdInput = page.locator('[data-testid="user-id-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.passwordToggleButton = page.locator('button[type="button"]').filter({ has: page.locator('svg') }).first();
    this.signInButton = page.locator('[data-testid="sign-in-button"]');
    this.errorMessage = page.locator('.bg-red-50').or(page.locator('[role="alert"]'));
    this.footerText = page.locator('text=/© \\d{4} AccessTrade/');
  }

  /**
   * Navigate to sign-in page
   */
  async goto(returnUrl?: string) {
    const url = returnUrl ? `/sign-in?returnUrl=${encodeURIComponent(returnUrl)}` : '/sign-in';
    await this.page.goto(url);
    await this.waitForLoad();
  }

  /**
   * Wait for page to load
   */
  async waitForLoad() {
    await expect(this.pageTitle).toBeVisible({ timeout: 10000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Fill in user ID
   */
  async fillUserId(userId: string) {
    await this.userIdInput.fill(userId);
  }

  /**
   * Fill in password
   */
  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  /**
   * Toggle password visibility
   */
  async togglePasswordVisibility() {
    await this.passwordToggleButton.click();
  }

  /**
   * Check if password is visible
   */
  async isPasswordVisible(): Promise<boolean> {
    const type = await this.passwordInput.getAttribute('type');
    return type === 'text';
  }

  /**
   * Click sign-in button
   */
  async clickSignIn() {
    await this.signInButton.click();
  }

  /**
   * Check if sign-in button is disabled
   */
  async isSignInButtonDisabled(): Promise<boolean> {
    return await this.signInButton.isDisabled();
  }

  /**
   * Sign in with credentials
   */
  async signIn(userId: string, password: string) {
    await this.fillUserId(userId);
    await this.fillPassword(password);
    await this.clickSignIn();
  }

  /**
   * Wait for sign-in to complete and redirect
   */
  async waitForSignInSuccess(expectedUrl: string = '/istools') {
    try {
      // First try waiting for URL change with a reasonable timeout
      await this.page.waitForURL(new RegExp(expectedUrl), { timeout: 20000 });
    } catch (urlError) {
      // If URL wait fails, try waiting for navigation to complete
      console.log('URL wait failed, trying navigation wait...');
      try {
        await this.page.waitForLoadState('networkidle', { timeout: 10000 });
      } catch (loadError) {
        // If networkidle also fails, try domcontentloaded
        await this.page.waitForLoadState('domcontentloaded', { timeout: 5000 });
      }
      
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
   * Get error message text
   */
  async getErrorMessage(): Promise<string | null> {
    try {
      if (await this.errorMessage.isVisible({ timeout: 5000 })) {
        return await this.errorMessage.textContent();
      }
      return null;
    } catch {
      return null;
    }
  }

  /**
   * Check if error message is visible
   */
  async hasError(): Promise<boolean> {
    try {
      return await this.errorMessage.isVisible({ timeout: 5000 });
    } catch {
      return false;
    }
  }

  /**
   * Get return URL from query parameters
   */
  getReturnUrl(): string | null {
    const url = new URL(this.page.url());
    return url.searchParams.get('returnUrl');
  }

  /**
   * Verify page is loaded correctly
   */
  async verifyPageElements() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.logo).toBeAttached(); // Image might have visibility issues with Next.js Image optimization
    await expect(this.userIdInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.signInButton).toBeVisible();
    await expect(this.footerText).toBeVisible();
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
    await this.page.context().clearCookies();
    
    await this.page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    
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
}
