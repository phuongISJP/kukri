import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';
import { AUTH_SELECTORS } from '../../utils/selectors';

export class SignInPage extends BasePage {
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly forgotPasswordLink: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.form = page.locator(AUTH_SELECTORS.signIn.form);
    this.emailInput = page.locator(AUTH_SELECTORS.signIn.emailInput);
    this.passwordInput = page.locator(AUTH_SELECTORS.signIn.passwordInput);
    this.submitButton = page.locator(AUTH_SELECTORS.signIn.submitButton);
    this.rememberMeCheckbox = page.locator(AUTH_SELECTORS.signIn.rememberMeCheckbox);
    this.forgotPasswordLink = page.locator(AUTH_SELECTORS.signIn.forgotPasswordLink);
    this.errorMessage = page.locator(AUTH_SELECTORS.signIn.errorMessage);
  }

  async goto(): Promise<void> {
    await this.page.goto('/sign-in', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
    await this.waitForPageLoad();
  }

  async signIn(email: string, password: string, rememberMe: boolean = false): Promise<void> {
    await this.waitForFormReady();

    // Wait for inputs to be interactive before filling
    await this.emailInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.emailInput.fill(email);
    
    await this.passwordInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.passwordInput.fill(password);

    if (rememberMe) {
      const checkboxLabel = this.page.locator('.ui-checkbox label');
      const labelExists = (await checkboxLabel.count()) > 0;
      if (labelExists) {
        await checkboxLabel.click();
      }
    }

    await this.submitButton.click();
  }

  async signInAndWaitForDashboard(email: string, password: string): Promise<void> {
    await this.signIn(email, password);
    await this.page.waitForLoadState('networkidle');
  }


  async isErrorMessageVisible(): Promise<boolean> {
    try {
      await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async getErrorMessage(): Promise<string> {
    const isVisible = await this.isErrorMessageVisible();
    if (!isVisible) {
      return '';
    }
    return (await this.errorMessage.textContent()) || '';
  }

  async isFormVisible(): Promise<boolean> {
    return this.form.isVisible();
  }

  async clickForgotPassword(): Promise<void> {
    const linkExists = (await this.forgotPasswordLink.count()) > 0;
    if (linkExists) {
      await this.forgotPasswordLink.click();
    } else {
      throw new Error('Forgot password link not found');
    }
  }

  async isRememberMeChecked(): Promise<boolean> {
    const checkboxExists = (await this.rememberMeCheckbox.count()) > 0;
    if (!checkboxExists) {
      return false;
    }
    const actualCheckbox = this.page.locator('input[name="isRemembered"]');
    return actualCheckbox.isChecked();
  }

  async fillEmail(email: string): Promise<void> {
    // Wait for both visibility and enabled state
    await this.emailInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.emailInput.isEnabled();
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.waitFor({ state: 'visible', timeout: 30000 });
    await this.passwordInput.isEnabled();
    await this.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }

  async clearForm(): Promise<void> {
    await this.emailInput.clear();
    await this.passwordInput.clear();
  }


  async isSubmitButtonEnabled(): Promise<boolean> {
    return this.submitButton.isEnabled();
  }

  async getEmailValue(): Promise<string> {
    await this.emailInput.waitFor({ state: 'visible', timeout: 30000 });
    return (await this.emailInput.inputValue()) || '';
  }

  async getPasswordValue(): Promise<string> {
    return (await this.passwordInput.inputValue()) || '';
  }

  async waitForFormReady(): Promise<void> {
    // Wait for form container first
    await this.form.waitFor({ state: 'visible', timeout: 30000 });
    
    // Wait for all form inputs to be visible and ready
    await Promise.all([
      this.emailInput.waitFor({ state: 'visible', timeout: 30000 }),
      this.passwordInput.waitFor({ state: 'visible', timeout: 30000 }),
      this.submitButton.waitFor({ state: 'visible', timeout: 30000 }),
    ]);
    
    // Small delay to ensure Angular forms are initialized
    await this.page.waitForTimeout(500);
  }

  async waitForPageLoad(): Promise<void> {
    // Wait for main container with increased timeout
    await this.page.waitForSelector('.main-container', { timeout: 30000 });
    
    // Wait for Angular to stabilize
    await this.page.evaluate(() => {
      return new Promise<void>((resolve) => {
        // Wait for Angular app to be ready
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
    }).catch(() => {});
    
    await this.waitForFormReady();
  }
}
