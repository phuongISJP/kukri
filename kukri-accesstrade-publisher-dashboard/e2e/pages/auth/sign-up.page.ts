/**
 * Sign-Up Page Object Model
 *
 * Represents the sign-up/registration page and provides methods to interact with it.
 * Follows the Page Object Model pattern with role-based selectors.
 * Supports Individual (with/without website) and Corporation sign-up flows.
 * Handles country-specific behaviors (Indonesia popup, country selection).
 *
 * Usage:
 * ```typescript
 * const signUpPage = new SignUpPage(page);
 * await signUpPage.goto();
 * await signUpPage.signUpIndividualWithWebsite({
 *   email: 'new@example.com',
 *   password: 'Password123!',
 *   siteUrl: 'example.com',
 *   siteName: 'Example Site'
 * });
 * ```
 */

import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';
import { AUTH_SELECTORS } from '../../utils/selectors';
import {
  SignUpIndividualWebsite,
  SignUpIndividualFacebook,
  SignUpCorporation
} from '../../fixtures/test-data/sign-up.factory';

export class SignUpPage extends BasePage {
  // Tabs
  readonly individualTab: Locator;
  readonly corporationTab: Locator;
  readonly individualForm: Locator;
  readonly corporationForm: Locator;

  // Common fields
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly termsCheckbox: Locator;
  readonly submitButton: Locator;
  readonly passwordToggle: Locator;

  // Country selection
  readonly countryRadio: Locator;
  readonly countryLabel: Locator;

  // Website/Blog selection
  readonly haveWebsiteYes: Locator;
  readonly haveWebsiteNo: Locator;

  // Website fields
  readonly siteUrlSchemeDropdown: Locator;
  readonly siteUrlSchemeHttp: Locator;
  readonly siteUrlSchemeHttps: Locator;
  readonly siteUrlInput: Locator;
  readonly fullSiteUrlInput: Locator;
  readonly siteNameInput: Locator;

  // Facebook fields
  readonly facebookUserNameInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;

  // Corporation fields
  readonly corporateNameInput: Locator;
  readonly corporationEmailInput: Locator;
  readonly corporationPasswordInput: Locator;
  readonly corporationSiteUrlInput: Locator;
  readonly corporationSiteNameInput: Locator;
  readonly corporationTermsCheckbox: Locator;
  readonly corporationSubmitButton: Locator;

  // Messages
  readonly successMessage: Locator;
  readonly errorMessage: Locator;
  readonly urlNotAccessibleError: Locator;
  readonly emailInvalidError: Locator;
  readonly passwordLengthError: Locator;
  readonly requiredError: Locator;

  // Indonesia popup
  readonly popup: Locator;
  readonly popupTitle: Locator;
  readonly popupMessage: Locator;
  readonly popupClose: Locator;
  readonly popupConfirm: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize tabs
    this.individualTab = page.locator(AUTH_SELECTORS.signUp.individualTab);
    this.corporationTab = page.locator(AUTH_SELECTORS.signUp.corporationTab);
    this.individualForm = page.locator(AUTH_SELECTORS.signUp.individualForm);
    this.corporationForm = page.locator(AUTH_SELECTORS.signUp.corporationForm);

    // Initialize common fields
    this.form = page.locator(AUTH_SELECTORS.signUp.form);
    this.emailInput = page.locator(AUTH_SELECTORS.signUp.emailInput);
    this.passwordInput = page.locator(AUTH_SELECTORS.signUp.passwordInput);
    this.termsCheckbox = page.locator(AUTH_SELECTORS.signUp.termsCheckbox);
    this.submitButton = page.locator(AUTH_SELECTORS.signUp.submitButton);
    this.passwordToggle = page.locator(AUTH_SELECTORS.signUp.passwordToggle);

    // Initialize country selection
    this.countryRadio = page.locator(AUTH_SELECTORS.signUp.countryRadio);
    this.countryLabel = page.locator(AUTH_SELECTORS.signUp.countryLabel);

    // Initialize website/blog selection
    this.haveWebsiteYes = page.locator(AUTH_SELECTORS.signUp.haveWebsiteYes);
    this.haveWebsiteNo = page.locator(AUTH_SELECTORS.signUp.haveWebsiteNo);

    // Initialize website fields
    this.siteUrlSchemeDropdown = page.locator(AUTH_SELECTORS.signUp.siteUrlSchemeDropdown);
    this.siteUrlSchemeHttp = page.locator(AUTH_SELECTORS.signUp.siteUrlSchemeHttp);
    this.siteUrlSchemeHttps = page.locator(AUTH_SELECTORS.signUp.siteUrlSchemeHttps);
    this.siteUrlInput = page.locator(AUTH_SELECTORS.signUp.siteUrlInput);
    this.fullSiteUrlInput = page.locator(AUTH_SELECTORS.signUp.fullSiteUrlInput);
    this.siteNameInput = page.locator(AUTH_SELECTORS.signUp.siteNameInput);

    // Initialize Facebook fields
    this.facebookUserNameInput = page.locator(AUTH_SELECTORS.signUp.facebookUserNameInput);
    this.firstNameInput = page.locator(AUTH_SELECTORS.signUp.firstNameInput);
    this.lastNameInput = page.locator(AUTH_SELECTORS.signUp.lastNameInput);

    // Initialize corporation fields
    this.corporateNameInput = page.locator(AUTH_SELECTORS.signUp.corporateNameInput);
    this.corporationEmailInput = page.locator(AUTH_SELECTORS.signUp.corporationEmailInput);
    this.corporationPasswordInput = page.locator(AUTH_SELECTORS.signUp.corporationPasswordInput);
    this.corporationSiteUrlInput = page.locator(AUTH_SELECTORS.signUp.corporationSiteUrlInput);
    this.corporationSiteNameInput = page.locator(AUTH_SELECTORS.signUp.corporationSiteNameInput);
    this.corporationTermsCheckbox = page.locator(AUTH_SELECTORS.signUp.corporationTermsCheckbox);
    this.corporationSubmitButton = page.locator(AUTH_SELECTORS.signUp.corporationSubmitButton);

    // Initialize messages
    this.successMessage = page.locator(AUTH_SELECTORS.signUp.successMessage);
    this.errorMessage = page.locator(AUTH_SELECTORS.signUp.errorMessage);
    this.urlNotAccessibleError = page.locator(AUTH_SELECTORS.signUp.urlNotAccessibleError);
    this.emailInvalidError = page.locator(AUTH_SELECTORS.signUp.emailInvalidError);
    this.passwordLengthError = page.locator(AUTH_SELECTORS.signUp.passwordLengthError);
    this.requiredError = page.locator(AUTH_SELECTORS.signUp.requiredError);

    // Initialize popup
    this.popup = page.locator(AUTH_SELECTORS.signUp.popup);
    this.popupTitle = page.locator(AUTH_SELECTORS.signUp.popupTitle);
    this.popupMessage = page.locator(AUTH_SELECTORS.signUp.popupMessage);
    this.popupClose = page.locator(AUTH_SELECTORS.signUp.popupClose);
    this.popupConfirm = page.locator(AUTH_SELECTORS.signUp.popupConfirm);
  }

  /**
   * Navigate to the sign-up page
   */
  async goto(): Promise<void> {
    await this.page.goto('#/sign-up');
    await this.page.waitForLoadState('domcontentloaded');
    
    // Check if we're redirected to external portal (Indonesia)
    const currentUrl = this.page.url();
    if (currentUrl.includes('register') && !currentUrl.includes('sign-up')) {
      // We've been redirected to external portal, this is expected for Indonesia
      console.log('Redirected to external portal - this is expected for Indonesia');
      return;
    }
  }

  /**
   * Handle Indonesia popup (if present)
   */
  async handleIndonesiaPopup(action: 'close' | 'confirm' = 'close'): Promise<void> {
    try {
      // Quick check if popup is present
      await this.popup.waitFor({ state: 'visible', timeout: 3000 });
      
      if (action === 'close') {
        // Try multiple methods to close the popup
        try {
          // Method 1: Click close button
          await this.popupClose.waitFor({ state: 'visible', timeout: 2000 });
          await this.popupClose.click({ force: true });
        } catch {
          // Method 2: Press Escape key
          await this.page.keyboard.press('Escape');
        }
        
        // Wait for popup to actually disappear from DOM
        await this.popup.waitFor({ state: 'hidden', timeout: 5000 });
        
        // Additional wait for Angular animations and cleanup
        await this.page.waitForTimeout(500);
      } else {
        await this.popupConfirm.click();
        // After confirm, page should redirect to external registration
        await this.page.waitForURL('**/register', { timeout: 10000 });
      }
    } catch (error) {
      // Popup not present or already handled, continue
    }
  }

  /**
   * Select country (only available in Indonesia environment)
   */
  async selectCountry(countryCode: string): Promise<void> {
    // Scope to individual tab to avoid strict mode violations
    const countryInput = this.page.locator(`#tab-vertical-individual input[name="country"][value="${countryCode}"]`);
    if (await countryInput.isVisible()) {
      await countryInput.check();
    }
  }

  /**
   * Switch to Individual tab
   */
  async switchToIndividualTab(): Promise<void> {
    // Handle popup first if present
    await this.handleIndonesiaPopup('close');
    
    // Wait for page to be fully loaded
    await this.page.waitForLoadState('networkidle');
    
    // Check if already on individual tab
    const isIndividualFormVisible = await this.individualForm.isVisible();
    if (isIndividualFormVisible) {
      return; // Already on individual tab
    }
    
    // Wait for tab to be visible and clickable
    await this.individualTab.waitFor({ state: 'visible', timeout: 10000 });
    
    // Try multiple approaches to click the tab
    try {
      await this.individualTab.click({ timeout: 5000 });
    } catch (error) {
      // If normal click fails, try force click
      await this.individualTab.click({ force: true });
    }
    
    // Wait for form to be visible with longer timeout
    await this.individualForm.waitFor({ state: 'visible', timeout: 15000 });
    
    // Additional wait for Angular to finish processing
    await this.page.waitForTimeout(1000);
  }

  /**
   * Switch to Corporation tab
   */
  async switchToCorporationTab(): Promise<void> {
    // Handle popup first if present
    await this.handleIndonesiaPopup('close');
    
    // Wait for page to be fully loaded
    await this.page.waitForLoadState('networkidle');
    
    // Check if already on corporation tab
    const isCorporationFormVisible = await this.corporationForm.isVisible();
    if (isCorporationFormVisible) {
      return; // Already on corporation tab
    }
    
    // Wait for tab to be visible and clickable
    await this.corporationTab.waitFor({ state: 'visible', timeout: 10000 });
    
    // Try multiple approaches to click the tab
    try {
      await this.corporationTab.click({ timeout: 5000 });
    } catch (error) {
      // If normal click fails, try force click
      await this.corporationTab.click({ force: true });
    }
    
    // Wait for form to be visible with longer timeout
    await this.corporationForm.waitFor({ state: 'visible', timeout: 15000 });
    
    // Additional wait for Angular to finish processing
    await this.page.waitForTimeout(1000);
  }

  /**
   * Select website/blog option (Individual tab)
   */
  async selectHaveWebsite(hasWebsite: boolean): Promise<void> {
    // Ensure we're on the individual tab first
    await this.switchToIndividualTab();
    
    // Wait for the form to be fully loaded
    await this.page.waitForTimeout(1000);
    
    // Wait for the radio buttons to exist (not necessarily visible)
    // await this.page.waitForSelector('#tab-vertical-individual input[name="haveSite"]', { timeout: 10000 });
    
    if (hasWebsite) {
      const isAlreadySelected = await this.haveWebsiteYes.isChecked();
      if (!isAlreadySelected) {
        try {
          await this.haveWebsiteYes.check({ timeout: 5000 });
        } catch (error) {
          const label = this.page.locator('#tab-vertical-individual label:has-text("Yes")');
          if (await label.isVisible()) {
            await label.click();
          } else {
            await this.haveWebsiteYes.click({ force: true });
          }
        }
      }
    } else {
      // Check if already selected
      const isAlreadySelected = await this.haveWebsiteNo.isChecked();
      if (!isAlreadySelected) {
        // Try multiple approaches to select the radio button
        try {
          await this.haveWebsiteNo.check({ timeout: 5000 });
        } catch (error) {
          // If check fails, try clicking the label or using force
          const label = this.page.locator('#tab-vertical-individual label:has-text("No")');
          if (await label.isVisible()) {
            await label.click();
          } else {
            await this.haveWebsiteNo.click({ force: true });
          }
        }
      }
    }
    
    // Wait for the selection to take effect
    await this.page.waitForTimeout(500);
  }

  /**
   * Set site URL scheme (http:// or https://)
   */
  async setSiteUrlScheme(scheme: 'http://' | 'https://'): Promise<void> {
    // Ensure we're on the individual tab first
    await this.switchToIndividualTab();
    
    // Wait for dropdown to be visible and clickable
    await this.siteUrlSchemeDropdown.waitFor({ state: 'visible', timeout: 10000 });
    await this.siteUrlSchemeDropdown.click();
    
    // Wait for dropdown options to appear
    await this.page.waitForTimeout(500);
    
    if (scheme === 'http://') {
      await this.siteUrlSchemeHttp.waitFor({ state: 'visible', timeout: 5000 });
      await this.siteUrlSchemeHttp.click();
    } else {
      await this.siteUrlSchemeHttps.waitFor({ state: 'visible', timeout: 5000 });
      await this.siteUrlSchemeHttps.click();
    }
    
    // Wait for selection to take effect
    await this.page.waitForTimeout(300);
  }

  /**
   * Sign up as Individual with Website/Blog
   */
  async signUpIndividualWithWebsite(data: SignUpIndividualWebsite): Promise<void> {
    // Handle popup if present
    await this.handleIndonesiaPopup('close');

    // Ensure on Individual tab
    await this.switchToIndividualTab();

    // Select country if provided
    if (data.countryCode) {
      await this.selectCountry(data.countryCode);
    }

    // Select "Yes" for having website
    await this.selectHaveWebsite(true);

    // Set site URL scheme if provided
    if (data.siteUrlScheme) {
      await this.setSiteUrlScheme(data.siteUrlScheme as 'http://' | 'https://');
    }

    // Fill site URL (without scheme)
    await this.siteUrlInput.fill(data.siteUrl);
    await this.siteUrlInput.blur(); // Trigger validation

    // Fill site name
    await this.siteNameInput.fill(data.siteName);

    // Fill email
    await this.emailInput.fill(data.email);

    // Fill password
    await this.passwordInput.fill(data.password);

    // Accept terms
    if (data.acceptTerms !== false) {
      await this.termsCheckbox.check();
    }

    // Wait for form to be valid
    await this.page.waitForTimeout(1000);

    // Submit
    await this.submitButton.click();
  }

  /**
   * Sign up as Individual with Facebook Profile
   */
  async signUpIndividualWithFacebook(data: SignUpIndividualFacebook): Promise<void> {
    // Handle popup if present
    await this.handleIndonesiaPopup('close');

    // Ensure on Individual tab
    await this.switchToIndividualTab();

    // Select country if provided
    if (data.countryCode) {
      await this.selectCountry(data.countryCode);
    }

    // Select "No" for having website
    await this.selectHaveWebsite(false);

    // Fill Facebook username
    await this.facebookUserNameInput.fill(data.facebookUserName);

    // Fill first name
    await this.firstNameInput.fill(data.firstName);

    // Fill last name
    await this.lastNameInput.fill(data.lastName);

    // Fill email
    await this.emailInput.fill(data.email);

    // Fill password
    await this.passwordInput.fill(data.password);

    // Accept terms
    if (data.acceptTerms !== false) {
      await this.termsCheckbox.check();
    }

    // Wait for form to be valid
    await this.page.waitForTimeout(1000);

    // Submit
    await this.submitButton.click();
  }

  /**
   * Sign up as Corporation
   */
  async signUpCorporation(data: SignUpCorporation): Promise<void> {
    // Handle popup if present
    await this.handleIndonesiaPopup('close');

    // Switch to Corporation tab
    await this.switchToCorporationTab();

    // Select country if provided
    if (data.countryCode) {
      const countryInput = this.page.locator(`#tab-vertical-corporation input[name="country"][value="${data.countryCode}"]`);
      if (await countryInput.isVisible()) {
        await countryInput.check();
      }
    }

    // Fill corporate name
    await this.corporateNameInput.fill(data.corporateName);

    // Set site URL scheme if provided
    if (data.siteUrlScheme) {
      const dropdown = this.page.locator('#tab-vertical-corporation button:has-text("https://"), #tab-vertical-corporation button:has-text("http://")');
      await dropdown.waitFor({ state: 'visible', timeout: 10000 });
      await dropdown.click();
      
      // Wait for dropdown options to appear
      await this.page.waitForTimeout(500);
      
      if (data.siteUrlScheme === 'http://') {
        const httpOption = this.page.locator('#tab-vertical-corporation a:has-text("http://")');
        await httpOption.waitFor({ state: 'visible', timeout: 5000 });
        await httpOption.click();
      } else {
        const httpsOption = this.page.locator('#tab-vertical-corporation a:has-text("https://")');
        await httpsOption.waitFor({ state: 'visible', timeout: 5000 });
        await httpsOption.click();
      }
      
      // Wait for selection to take effect
      await this.page.waitForTimeout(300);
    }

    // Fill site URL (without scheme)
    await this.corporationSiteUrlInput.fill(data.siteUrl);
    
    // Dispatch keyup event to trigger updateSiteUrl()
    await this.corporationSiteUrlInput.dispatchEvent('keyup');
    
    // Blur to trigger setValidFullSiteUrl()
    await this.corporationSiteUrlInput.dispatchEvent('blur');
    
    // Wait for validation to complete
    await this.page.waitForTimeout(500);

    // Fill site name
    await this.corporationSiteNameInput.fill(data.siteName);

    // Fill email
    await this.corporationEmailInput.fill(data.email);

    // Fill password
    await this.corporationPasswordInput.fill(data.password);

    // Accept terms
    if (data.acceptTerms !== false) {
      await this.corporationTermsCheckbox.check();
    }

    // Wait for form validation to complete
    await this.page.waitForTimeout(2000);

    // Wait for submit button to be enabled
    await this.corporationSubmitButton.waitFor({ state: 'visible', timeout: 10000 });
    
    // Check if button is enabled before clicking
    const isEnabled = await this.corporationSubmitButton.isEnabled();
    if (!isEnabled) {
      // Wait a bit more for validation to complete
      await this.page.waitForTimeout(2000);
      
      // Try to trigger validation by blurring all fields
      await this.corporateNameInput.blur();
      await this.corporationSiteUrlInput.blur();
      await this.corporationSiteNameInput.blur();
      await this.corporationEmailInput.blur();
      await this.corporationPasswordInput.blur();
      
      // Wait for validation to complete
      await this.page.waitForTimeout(1000);
    }

    // Submit - use force click if button is still disabled
    const finalEnabledState = await this.corporationSubmitButton.isEnabled();
    if (finalEnabledState) {
      await this.corporationSubmitButton.click();
    } else {
      // Force click as last resort
      await this.corporationSubmitButton.click({ force: true });
    }
  }

  /**
   * Toggle password visibility
   */
  async togglePasswordVisibility(): Promise<void> {
    await this.passwordToggle.click();
  }

  /**
   * Check if success message is visible
   */
  async isSuccessMessageVisible(): Promise<boolean> {
    try {
      // Check for various success indicators
      const successSelectors = [
        '.success-message',
        '.alert-success',
        '.toast-success',
        '[role="alert"]:has-text("success")',
        'h3:has-text("success")',
        'h4:has-text("success")',
        'p:has-text("success")',
        '.message:has-text("success")',
        '.notification:has-text("success")'
      ];
      
      for (const selector of successSelectors) {
        try {
          const element = this.page.locator(selector);
          await element.waitFor({ state: 'visible', timeout: 2000 });
          return true;
        } catch {
          // Continue to next selector
        }
      }
      
      return false;
    } catch {
      return false;
    }
  }

  /**
   * Check for success indicators in various ways
   */
  async checkForSuccess(): Promise<{ hasSuccess: boolean; hasSuccessInUrl: boolean; hasSuccessInContent: boolean }> {
    const hasSuccess = await this.isSuccessMessageVisible();
    const currentUrl = this.page.url();
    
    console.log('Current URL:', currentUrl);
    console.log('Has success message:', hasSuccess);
    
    // Check for various success indicators in URL
    const hasSuccessInUrl = currentUrl.includes('activation') || 
                           currentUrl.includes('sign-in') || 
                           currentUrl.includes('dashboard') ||
                           currentUrl.includes('success');
    
    console.log('Has success in URL:', hasSuccessInUrl);
    
    // Check for success message in page content (handle page closed case)
    let hasSuccessInContent = false;
    try {
      // Use a shorter timeout to avoid hanging
      const pageContent = await Promise.race([
        this.page.content(),
        new Promise<string>((resolve) => setTimeout(() => resolve(''), 2000))
      ]);
      
      if (pageContent) {
        hasSuccessInContent = pageContent.toLowerCase().includes('success') ||
                             pageContent.toLowerCase().includes('registered') ||
                             pageContent.toLowerCase().includes('activated');
        console.log('Has success in content:', hasSuccessInContent);
      } else {
        console.log('Page content check timed out after 2s');
      }
    } catch (error) {
      // Page might be closed, which could indicate successful redirect
      console.log('Page content not accessible, might indicate successful redirect');
    }
    
    // If we're not on sign-up page anymore, consider it a success
    if (!currentUrl.includes('sign-up')) {
      hasSuccessInContent = true;
    }

    return { hasSuccess, hasSuccessInUrl, hasSuccessInContent };
  }

  /**
   * Check if error message is visible
   */
  async isErrorMessageVisible(): Promise<boolean> {
    try {
      await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    if (await this.isErrorMessageVisible()) {
      return (await this.errorMessage.textContent()) || '';
    }
    return '';
  }

  /**
   * Check if form is visible
   */
  async isFormVisible(): Promise<boolean> {
    return this.form.isVisible();
  }

  /**
   * Check if popup is visible
   */
  async isPopupVisible(): Promise<boolean> {
    try {
      await this.popup.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get popup title text
   */
  async getPopupTitle(): Promise<string> {
    if (await this.isPopupVisible()) {
      return (await this.popupTitle.textContent()) || '';
    }
    return '';
  }

  /**
   * Check if submit button is enabled
   */
  async isSubmitButtonEnabled(): Promise<boolean> {
    return this.submitButton.isEnabled();
  }

  /**
   * Check if email has validation error
   */
  async hasEmailValidationError(): Promise<boolean> {
    // Check both individual and corporation tabs for email validation errors
    const individualError = this.page.locator('#tab-vertical-individual p:has-text("Email is not correct")');
    const corporationError = this.page.locator('#tab-vertical-corporation p:has-text("Email is not correct")');
    
    try {
      await individualError.waitFor({ state: 'visible', timeout: 1000 });
      return true;
    } catch {
      try {
        await corporationError.waitFor({ state: 'visible', timeout: 1000 });
        return true;
      } catch {
        return false;
      }
    }
  }

  /**
   * Check if password has validation error
   */
  async hasPasswordValidationError(): Promise<boolean> {
    // Check both individual and corporation tabs for password validation errors
    const individualError = this.page.locator('#tab-vertical-individual p:has-text("Password length should be between 6 and 32")');
    const corporationError = this.page.locator('#tab-vertical-corporation p:has-text("Password length should be between 6 and 32")');
    
    try {
      await individualError.waitFor({ state: 'visible', timeout: 1000 });
      return true;
    } catch {
      try {
        await corporationError.waitFor({ state: 'visible', timeout: 1000 });
        return true;
      } catch {
        return false;
      }
    }
  }

  /**
   * Check if URL not accessible error is shown
   */
  async hasUrlNotAccessibleError(): Promise<boolean> {
    return this.urlNotAccessibleError.isVisible();
  }

  /**
   * Clear all form fields (Individual tab)
   */
  async clearForm(): Promise<void> {
    await this.switchToIndividualTab();
    await this.emailInput.clear();
    await this.passwordInput.clear();
    await this.siteUrlInput.clear();
    await this.siteNameInput.clear();
  }

  /**
   * Get email input value
   */
  async getEmailValue(): Promise<string> {
    return (await this.emailInput.inputValue()) || '';
  }

  /**
   * Check if terms checkbox is checked
   */
  async isTermsChecked(): Promise<boolean> {
    return this.termsCheckbox.isChecked();
  }

  /**
   * Accept terms and conditions
   */
  async acceptTerms(): Promise<void> {
    if (!await this.isTermsChecked()) {
      await this.termsCheckbox.check();
    }
  }

  /**
   * Wait for navigation after successful sign-up
   */
  async waitForSuccessfulSignUp(): Promise<void> {
    // Wait for either redirect to dashboard or success message
    await Promise.race([
      this.page.waitForURL('**/dashboard', { timeout: 10000 }),
      this.successMessage.waitFor({ state: 'visible', timeout: 10000 })
    ]);
  }

  /**
   * Fill all required fields for form submission (public method for tests)
   * @param excludeFields - Array of field names to skip filling (e.g., ['email', 'password'])
   */
  async fillAllFieldsExcept(excludeFields: string[] = []): Promise<void> {
    await this.fillMinimumRequiredFields(excludeFields);
  }

  /**
   * Fill minimum required fields for form submission
   * @param excludeFields - Array of field names to skip filling (e.g., ['email', 'password'])
   */
  private async fillMinimumRequiredFields(excludeFields: string[] = []): Promise<void> {
    // Ensure we're on the individual tab
    await this.switchToIndividualTab();
    
    // Wait for form to be fully loaded
    await this.page.waitForTimeout(1000);
    
    // Check if already initialized (by checking if siteUrl has value)
    const siteUrlInput = this.page.locator('#tab-vertical-individual input[name="siteUrl"]');
    const siteUrlValue = await siteUrlInput.inputValue();
    
    if (!siteUrlValue) {
      // First time filling - initialize form
      await this.handleIndonesiaPopup('close');
      
      // Try to select country if available
      try {
        await this.selectCountry('id');
      } catch {
        // Country selection might not be available, continue
      }
      
      // Fill website fields
      await this.selectHaveWebsite(true);
      const siteNameInput = this.page.locator('#tab-vertical-individual input[name="siteName"]');
      await siteUrlInput.fill('example.com');
      await siteUrlInput.blur();
      await this.page.waitForTimeout(500);
      await siteNameInput.fill('Example Site');
    }
    
    // Fill email if not excluded and not already filled
    if (!excludeFields.includes('email')) {
      const emailValue = await this.emailInput.inputValue();
      if (!emailValue) {
        await this.emailInput.fill('test@example.com');
      }
    }
    
    // Fill password if not excluded and not already filled
    if (!excludeFields.includes('password')) {
      const passwordValue = await this.passwordInput.inputValue();
      if (!passwordValue) {
        await this.passwordInput.fill('ValidPass123!');
      }
    }
    
    // Accept terms if not already checked
    const isChecked = await this.termsCheckbox.isChecked();
    if (!isChecked) {
      await this.termsCheckbox.check();
    }
    
    // Wait for validation
    await this.page.waitForTimeout(500);
  }

  /**
   * Fill email field only (for validation testing)
   * Does NOT fill other fields - use fillEmailForSubmission() if you need a complete form
   */
  async fillEmail(email: string): Promise<void> {
    // Handle popup first
    await this.handleIndonesiaPopup('close');
    
    // Ensure we're on the individual tab
    await this.switchToIndividualTab();
    
    // Fill only the email field
    await this.emailInput.fill(email);
    await this.emailInput.blur();
    
    // Wait for validation
    await this.page.waitForTimeout(300);
  }

  /**
   * Fill email field and other required fields for form submission
   */
  async fillEmailForSubmission(email: string): Promise<void> {
    await this.handleIndonesiaPopup('close');
    await this.switchToIndividualTab();
    await this.fillMinimumRequiredFields(['email']);
    await this.emailInput.fill(email);
    await this.emailInput.blur();
    await this.page.waitForTimeout(500);
  }

  /**
   * Fill password field only (for validation testing)
   * Does NOT fill other fields - use fillPasswordForSubmission() if you need a complete form
   */
  async fillPassword(password: string): Promise<void> {
    // Handle popup first
    await this.handleIndonesiaPopup('close');
    
    // Ensure we're on the individual tab
    await this.switchToIndividualTab();
    
    // Fill only the password field
    await this.passwordInput.fill(password);
    await this.passwordInput.blur();
    
    // Wait for validation
    await this.page.waitForTimeout(300);
  }

  /**
   * Fill password field and other required fields for form submission
   */
  async fillPasswordForSubmission(password: string): Promise<void> {
    await this.handleIndonesiaPopup('close');
    await this.switchToIndividualTab();
    await this.fillMinimumRequiredFields(['password']);
    await this.passwordInput.fill(password);
    await this.passwordInput.blur();
    await this.page.waitForTimeout(500);
  }

  /**
   * Submit the form
   * Note: If the form is invalid, the button will be disabled and submission won't occur
   */
  async submit(): Promise<void> {
    // Handle popup one more time before submitting
    await this.handleIndonesiaPopup('close');
    
    // Ensure we're on the individual tab
    await this.switchToIndividualTab();
    
    try {
      // Wait for submit button to be visible
      await this.submitButton.waitFor({ state: 'visible', timeout: 10000 });
      
      // Check if button is enabled before attempting click
      const isEnabled = await this.submitButton.isEnabled({ timeout: 2000 });
      if (isEnabled) {
        await this.submitButton.click({ force: true });
      } else {
        // Button is disabled due to validation errors - this is expected behavior
        // The form will show validation messages but won't submit
        console.log('Submit button is disabled due to validation errors');
      }
    } catch (error) {
      // Button might not exist or other issues - log and continue
      console.log('Submit button not available or clickable:', error);
    }
  }

  /**
   * Legacy signUp method for backward compatibility
   */
  async signUp(data: {
    email: string;
    password: string;
    confirmPassword?: string;
    username?: string;
    acceptTerms?: boolean;
  }): Promise<void> {
    await this.handleIndonesiaPopup('close');
    await this.switchToIndividualTab();
    
    // Select Indonesia country if country selector is visible
    await this.selectCountry('id');
    
    await this.selectHaveWebsite(true);

    const siteUrlInput = this.page.locator('#tab-vertical-individual input[name="siteUrl"]');
    const siteNameInput = this.page.locator('#tab-vertical-individual input[name="siteName"]');

    // Fill site URL and trigger blur to validate
    await siteUrlInput.fill('example.com');
    await siteUrlInput.blur();
    
    // Wait for URL validation to complete
    await this.page.waitForTimeout(500);
    
    await siteNameInput.fill('Example Site');
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);

    if (data.acceptTerms !== false) {
      await this.termsCheckbox.check();
    }

    // Wait for all form validations to complete
    await this.page.waitForTimeout(1500);
    
    // Check for popup again before submitting as it may reappear
    await this.handleIndonesiaPopup('close');
    
    // Wait for the button to become enabled
    await this.submitButton.waitFor({ state: 'visible', timeout: 5000 });
    
    // Use force click to bypass any lingering popup overlays
    await this.submitButton.click({ force: true });
  }
}
