/**
 * Account Activation Page Object Model
 *
 * Represents the account activation page and provides methods to interact with it.
 * Typically accessed via activation link sent to user's email.
 *
 * Usage:
 * ```typescript
 * const activationPage = new AccountActivationPage(page);
 * await activationPage.gotoWithToken('activation-token-123');
 * await activationPage.activate();
 * ```
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';
import { AUTH_SELECTORS } from '../../utils/selectors';
import { waitForElement } from '../../utils/wait-helpers';

export class AccountActivationPage extends BasePage {
  // Locators
  readonly successMessage: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;
  readonly resendActivationLink: Locator;
  readonly pageTitle: Locator;
  readonly logo: Locator;
  readonly loader: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators
    this.successMessage = page.locator(AUTH_SELECTORS.accountActivation.successMessage);
    this.signInButton = page.locator(AUTH_SELECTORS.accountActivation.signInButton);
    this.errorMessage = page.locator(AUTH_SELECTORS.accountActivation.errorMessage);
    this.resendActivationLink = page.locator(AUTH_SELECTORS.accountActivation.resendActivationLink);
    this.pageTitle = page.locator(AUTH_SELECTORS.accountActivation.pageTitle);
    this.logo = page.locator(AUTH_SELECTORS.accountActivation.logo);
    this.loader = page.locator(AUTH_SELECTORS.accountActivation.loader);
  }

  /**
   * Navigate to account activation page
   */
  async goto(): Promise<void> {
    await this.page.goto('/#/account-activation/activate-account');
  }

  /**
   * Navigate to account activation page with activation code
   * @param activateCode - The activation code from email link
   */
  async gotoWithToken(activateCode: string): Promise<void> {
    await this.page.goto(`/#/account-activation/activate-account?ActivateCode=${activateCode}`);
    await this.waitForPageLoad();
  }

  /**
   * Click sign in button (available after successful activation)
   */
  async goToSignIn(): Promise<void> {
    const buttonExists = (await this.signInButton.count()) > 0;
    if (buttonExists) {
      await this.signInButton.click();
    }
  }

  /**
   * Check if activation was successful
   */
  async isActivationSuccessful(): Promise<boolean> {
    try {
      await this.successMessage.waitFor({ state: 'visible', timeout: 15000 });
      return (await this.successMessage.count()) > 0 && await this.successMessage.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Check if activation failed
   */
  async isActivationFailed(): Promise<boolean> {
    try {
      await this.errorMessage.waitFor({ state: 'visible', timeout: 15000 });
      return (await this.errorMessage.count()) > 0 && await this.errorMessage.isVisible();
    } catch {
      return false;
    }
  }

  /**
   * Get success message text
   */
  async getSuccessMessage(): Promise<string> {
    const isVisible = await this.isActivationSuccessful();
    if (!isVisible) {
      return '';
    }
    return (await this.successMessage.textContent()) || '';
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    const isVisible = await this.isActivationFailed();
    if (!isVisible) {
      return '';
    }
    return (await this.errorMessage.textContent()) || '';
  }

  /**
   * Get activation message (either success or error)
   */
  async getActivationMessage(): Promise<string> {
    // Try success message first
    if (await this.isActivationSuccessful()) {
      return await this.getSuccessMessage();
    }
    // Then try error message
    if (await this.isActivationFailed()) {
      return await this.getErrorMessage();
    }
    return '';
  }

  /**
   * Check if sign in button is visible (shown after successful activation)
   */
  async isSignInButtonVisible(): Promise<boolean> {
    return (await this.signInButton.count()) > 0 && await this.signInButton.isVisible();
  }

  /**
   * Check if resend activation link is visible (shown on error)
   */
  async isResendLinkVisible(): Promise<boolean> {
    return (await this.resendActivationLink.count()) > 0 && await this.resendActivationLink.isVisible();
  }

  /**
   * Wait for page to load and for activation to complete
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');

    // Wait for the main container to be visible
    try {
      await this.page.locator('.main-container').waitFor({ state: 'visible', timeout: 10000 });
    } catch {
      // Continue if main container doesn't appear
    }

    // Wait for either success or error message to appear (activation happens on page load)
    try {
      await Promise.race([
        this.successMessage.waitFor({ state: 'attached', timeout: 15000 }),
        this.errorMessage.waitFor({ state: 'attached', timeout: 15000 }),
        this.page.locator('.form-container').waitFor({ state: 'visible', timeout: 15000 }),
      ]);
    } catch {
      // Neither message appeared yet - that's okay, test will wait for result
    }
  }

  /**
   * Wait for activation result
   */
  async waitForActivationResult(): Promise<'success' | 'error'> {
    // First wait for loading to complete
    try {
      await this.loader.waitFor({ state: 'hidden', timeout: 10000 });
    } catch {
      // Loader might not be present or already hidden
    }

    // Wait for either success or error message
    try {
      return await Promise.race([
        this.successMessage.waitFor({ state: 'visible', timeout: 15000 }).then(() => 'success' as const),
        this.errorMessage.waitFor({ state: 'visible', timeout: 15000 }).then(() => 'error' as const),
      ]);
    } catch (error) {
      // If neither message appears, check what's actually visible
      const hasSuccess = await this.isActivationSuccessful();
      const hasError = await this.isActivationFailed();
      
      if (hasSuccess) return 'success';
      if (hasError) return 'error';
      
      // Default to error if we can't determine the state
      return 'error';
    }
  }

  /**
   * Verify page is loaded
   */
  async isPageLoaded(): Promise<boolean> {
    const url = this.page.url();
    const hasCorrectUrl = url.includes('#/account-activation') || url.includes('account-activation') || url.includes('activation');

    // Check if any key elements are present
    const hasMainContainer = (await this.page.locator('.main-container').count()) > 0;
    const hasFormContainer = (await this.page.locator('.form-container').count()) > 0;
    const hasTitleOrMessage = (await this.pageTitle.count()) > 0 ||
                              (await this.successMessage.count()) > 0 ||
                              (await this.errorMessage.count()) > 0;

    return hasCorrectUrl && (hasMainContainer || hasFormContainer || hasTitleOrMessage);
  }
}
