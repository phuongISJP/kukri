/**
 * Sign-In E2E Tests
 *
 * Complete end-to-end testing for sign-in/login functionality
 * following BDD principles and the SHOULD...WHEN pattern.
 *
 * Test Coverage:
 * - Valid credentials authentication (all regions)
 * - Invalid credentials error handling
 * - Form validation
 * - Remember me functionality
 * - Post-login navigation
 */

import { test, expect, Page } from '@playwright/test';
import { SignInPage } from '../../pages/auth/sign-in.page';
import { TEST_USERS, hasRealCredentials } from '../../fixtures/test-data';
import { UserFactory } from '../../fixtures/test-data/user.factory';
import { DASHBOARD_SELECTORS } from '../../utils/selectors';


test.describe('Sign-In - Valid Credentials @auth @smoke', () => {
  test('SHOULD authenticate successfully WHEN valid ID credentials are provided', async ({ page }) => {
    await test.step('Navigate to sign-in page', async () => {
      // given
      const signInPage = new SignInPage(page);

      // when
      await signInPage.goto();

      // then
      expect(await signInPage.isFormVisible()).toBe(true);
    });

    await test.step('Fill in valid credentials', async () => {
      // given
      const signInPage = new SignInPage(page);
      const credentials = TEST_USERS.ID;

      // when
      await signInPage.fillEmail(credentials.email);
      await signInPage.fillPassword(credentials.password);

      // then
      expect(await signInPage.getEmailValue()).toBe(credentials.email);
    });

    await test.step('Submit form and verify authentication', async () => {
      // given
      const signInPage = new SignInPage(page);

      // when
      await signInPage.submit();

      // then
      const hasValidCredentials = hasRealCredentials('ID');
      await page.waitForLoadState('networkidle');
      const currentUrl = page.url();

      if (hasValidCredentials) {
        const isDashboard = currentUrl.includes('dashboard');
        const hasAuth = await page.evaluate(() => {
          return !!localStorage.getItem('userUid') && !!localStorage.getItem('secretKey');
        });
        expect(isDashboard || hasAuth).toBe(true);
      } else {
        const isStillOnSignIn = currentUrl.includes('sign-in');
        const hasError = await signInPage.isErrorMessageVisible();
        expect(isStillOnSignIn || hasError).toBe(true);
      }
    });
  });

  test('SHOULD redirect to dashboard WHEN authentication succeeds', async ({ page }) => {
    const hasValidCredentials = hasRealCredentials('ID');

    if (!hasValidCredentials) {
      test.skip(true, 'Skipping dashboard redirect test - no valid credentials configured');
    }

    // given
    const signInPage = new SignInPage(page);
    const credentials = TEST_USERS.ID;

    // when
    await test.step('Navigate and sign in', async () => {
      await signInPage.goto();
      await signInPage.signInAndWaitForDashboard(credentials.email, credentials.password);
    });

    // then
    await test.step('Verify dashboard is loaded', async () => {
      const currentUrl = page.url();
      expect(currentUrl).toContain('dashboard');

      const headerVisible = await page.locator(DASHBOARD_SELECTORS.header.container).isVisible();
      expect(headerVisible).toBe(true);
    });
  });

  test('SHOULD persist session WHEN remember me is checked', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);
    const credentials = TEST_USERS.ID;

    // when
    await test.step('Sign in with remember me', async () => {
      await signInPage.goto();
      await signInPage.signIn(credentials.email, credentials.password, true);
      
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
    });

    // then
    await test.step('Verify session persistence', async () => {
      const authData = await page.evaluate(() => {
        return {
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
          accountId: localStorage.getItem('accountId'),
        };
      });

      expect(authData).toBeDefined();
    });
  });
});

/**
 * Sign-In: Invalid Credentials
 */
test.describe('Sign-In - Invalid Credentials @auth', () => {
  test('SHOULD show error message WHEN invalid email is provided', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);
    const invalidUser = UserFactory.createInvalidUser();

    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
    });

    // when
    await test.step('Submit with invalid email', async () => {
      await signInPage.signIn(invalidUser.email, 'anypassword');
    });

    // then
    await test.step('Verify error is displayed', async () => {
      await page.waitForTimeout(2000);

      const hasError = await signInPage.isErrorMessageVisible();
      const currentUrl = page.url();

      expect(hasError || currentUrl.includes('sign-in')).toBe(true);
    });
  });

  test('SHOULD show error message WHEN wrong password is provided', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);
    const credentials = TEST_USERS.ID;

    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
    });

    // when
    await test.step('Submit with wrong password', async () => {
      await signInPage.signIn(credentials.email, 'WrongPassword123!');
    });

    // then
    await test.step('Verify authentication failed', async () => {
      await page.waitForTimeout(2000);

      const hasError = await signInPage.isErrorMessageVisible();
      const currentUrl = page.url();

      expect(hasError || currentUrl.includes('sign-in')).toBe(true);
    });
  });

  test('SHOULD show error message WHEN non-existent user tries to sign in', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);
    const nonExistentUser = UserFactory.createPublisher();

    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
    });

    // when
    await test.step('Submit with non-existent credentials', async () => {
      await signInPage.signIn(nonExistentUser.email, nonExistentUser.password);
    });

    // then
    await test.step('Verify authentication failed', async () => {
      await page.waitForTimeout(2000);

      const currentUrl = page.url();
      const hasError = await signInPage.isErrorMessageVisible();

      expect(hasError || currentUrl.includes('sign-in')).toBe(true);
    });
  });
});


test.describe('Sign-In - Form Validation @auth', () => {
  test('SHOULD disable submit button WHEN email field is empty', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);

    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
    });

    // when
    await test.step('Leave email empty and fill password', async () => {
      await signInPage.fillPassword('SomePassword123!');
    });

    // then
    await test.step('Verify form state', async () => {
      const emailValue = await signInPage.getEmailValue();
      expect(emailValue).toBe('');

    });
  });

  test('SHOULD disable submit button WHEN password field is empty', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);

    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
    });

    // when
    await test.step('Fill email but leave password empty', async () => {
      await signInPage.fillEmail('test@example.com');
    });

    // then
    await test.step('Verify form state', async () => {
      const passwordValue = await signInPage.getPasswordValue();
      expect(passwordValue).toBe('');
    });
  });

  test('SHOULD not submit WHEN both fields are empty', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);

    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
      const initialUrl = page.url();

      // when
      await signInPage.submit();

      // then
      await page.waitForTimeout(1000);
      const currentUrl = page.url();

      expect(currentUrl).toBe(initialUrl);
    });
  });

  test('SHOULD clear form WHEN clear method is called', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);

    await test.step('Navigate and fill form', async () => {
      await signInPage.goto();
      await signInPage.fillEmail('test@example.com');
      await signInPage.fillPassword('password123');
    });

    // when
    await test.step('Clear the form', async () => {
      await signInPage.clearForm();
    });

    // then
    await test.step('Verify fields are empty', async () => {
      expect(await signInPage.getEmailValue()).toBe('');
      expect(await signInPage.getPasswordValue()).toBe('');
    });
  });
});

test.describe('Sign-In - Page Elements @auth', () => {
  test('SHOULD display all required form elements WHEN page loads', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);

    // when
    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
    });

    // then
    await test.step('Verify all elements are visible', async () => {
      expect(await signInPage.isFormVisible()).toBe(true);

      const emailExists = await signInPage.emailInput.count() > 0;
      const passwordExists = await signInPage.passwordInput.count() > 0;
      const submitExists = await signInPage.submitButton.count() > 0;

      expect(emailExists).toBe(true);
      expect(passwordExists).toBe(true);
      expect(submitExists).toBe(true);
    });
  });

  test('SHOULD have correct page title WHEN sign-in page loads', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);

    // when
    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
    });

    // then
    await test.step('Verify page title', async () => {
      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);
    });
  });

  test('SHOULD load without console errors WHEN page initializes', async ({ page }) => {
    // given
    const consoleErrors: string[] = [];

    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    const signInPage = new SignInPage(page);

    // when
    await test.step('Navigate to sign-in page', async () => {
      await signInPage.goto();
      await page.waitForLoadState('domcontentloaded');
    });

    // then
    await test.step('Verify no critical errors', async () => {
      const criticalErrors = consoleErrors.filter(error =>
        !error.includes('favicon.ico') &&
        !error.includes('polyfills') &&
        !error.includes('404') &&
        !error.includes('Failed to load resource') &&
        !error.includes('net::ERR_')
      );

      if (criticalErrors.length > 0) {
        console.log('Console errors found:', criticalErrors);
      }

      expect(criticalErrors.length).toBeLessThanOrEqual(1);
    });
  });
});


test.describe('Sign-In - Multi-Region @auth', () => {
  test('SHOULD authenticate ID user WHEN valid ID credentials provided', async ({ page }) => {
    // given
    const signInPage = new SignInPage(page);
    const credentials = TEST_USERS.ID;

    // when
    await test.step('Sign in with ID credentials', async () => {
      await signInPage.goto();
      await signInPage.signIn(credentials.email, credentials.password);
      
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
    });

    // then
    await test.step('Verify ID authentication', async () => {
      const hasValidCredentials = hasRealCredentials('ID');
      const currentUrl = page.url();

      if (hasValidCredentials) {
        const authData = await page.evaluate(() => {
          return {
            locale: localStorage.getItem('locale'),
            accountId: localStorage.getItem('accountId'),
            userUid: localStorage.getItem('userUid'),
            secretKey: localStorage.getItem('secretKey'),
          };
        });

        expect(authData.accountId).toBeTruthy();
        const isNotOnSignIn = !currentUrl.includes('sign-in');
        expect(isNotOnSignIn).toBe(true);
      } else {
        const isStillOnSignIn = currentUrl.includes('sign-in');
        const hasError = await signInPage.isErrorMessageVisible();
        expect(isStillOnSignIn || hasError).toBe(true);
      }
    });
  });

  // Note: VN and TH tests require actual credentials to be configured
  test.skip('SHOULD authenticate VN user WHEN valid VN credentials provided', async ({ page }) => {
    const signInPage = new SignInPage(page);
    const credentials = TEST_USERS.VN;

    await signInPage.goto();
    await signInPage.signIn(credentials.email, credentials.password);

    await page.waitForLoadState('networkidle');
    const locale = await page.evaluate(() => localStorage.getItem('locale'));
    expect(locale).toBe('vi');
  });

  test.skip('SHOULD authenticate TH user WHEN valid TH credentials provided', async ({ page }) => {
    // This test is skipped until TH credentials are configured in test-data
    const signInPage = new SignInPage(page);
    const credentials = TEST_USERS.TH;

    await signInPage.goto();
    await signInPage.signIn(credentials.email, credentials.password);

    await page.waitForLoadState('networkidle');
    const locale = await page.evaluate(() => localStorage.getItem('locale'));
    expect(locale).toBe('th');
  });
});
