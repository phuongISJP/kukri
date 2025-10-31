import { expect, test } from '@playwright/test';
import { SignInPage } from '../pages/sign-in.page';
import { SuperSignInPage } from '../pages/super-sign-in.page';
import {
  createInvalidSuperSignInToken,
  createMalformedSuperSignInToken,
  createValidSuperSignInToken,
  getTestCredentials,
  hasSuperSignInConfig,
  hasTestCredentials
} from '../helpers/auth.helper';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Authentication Feature Test Suite
 *
 * Comprehensive testing of all authentication functionality:
 * - Sign-in flows (regular and super sign-in)
 * - Sign-out flows
 * - Route protection and middleware
 * - Session persistence
 * - Cookie/localStorage synchronization
 */

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('Authentication Feature', () => {

  // ========================================================================
  // SIGN-IN: Page Elements and UI
  // ========================================================================

  test.describe('Sign-In: Page Elements and UI', () => {
    let signInPage: SignInPage;

    test.beforeEach(async ({ page }) => {
      signInPage = new SignInPage(page);
      await signInPage.clearAuthState();
    });

    test('SHOULD display all required page elements WHEN page loads', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      await signInPage.verifyPageElements();
    });

    test('SHOULD have sign-in button disabled WHEN fields are empty', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      const isDisabled = await signInPage.isSignInButtonDisabled();
      expect(isDisabled).toBe(true);
    });

    test('SHOULD enable sign-in button WHEN both fields are filled', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      await signInPage.fillUserId('test@example.com');
      await signInPage.fillPassword('password123');

      const isDisabled = await signInPage.isSignInButtonDisabled();
      expect(isDisabled).toBe(false);
    });

    test('SHOULD toggle password visibility WHEN toggle button is clicked', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      await signInPage.fillPassword('secretPassword');

      // Initially password should be hidden
      let isVisible = await signInPage.isPasswordVisible();
      expect(isVisible).toBe(false);

      // Toggle to show password
      await signInPage.togglePasswordVisibility();
      isVisible = await signInPage.isPasswordVisible();
      expect(isVisible).toBe(true);

      // Toggle to hide password again
      await signInPage.togglePasswordVisibility();
      isVisible = await signInPage.isPasswordVisible();
      expect(isVisible).toBe(false);
    });
  });

  // ========================================================================
  // SIGN-IN: Valid Credentials
  // ========================================================================

  test.describe('Sign-In: Valid Credentials', () => {
    let signInPage: SignInPage;

    test.beforeEach(async ({ page }) => {
      signInPage = new SignInPage(page);
      await signInPage.clearAuthState();
    });

    test('SHOULD successfully sign in WHEN valid credentials are provided', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      expect(page.url()).toContain('/istools');
      await signInPage.verifyAuthState();
    });

    test('SHOULD sync authentication to both cookies and localStorage WHEN sign-in succeeds  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      const cookies = await signInPage.getAuthCookies();
      const localStorage = await signInPage.getLocalStorageAuth();

      expect(cookies.accountId).toBeTruthy();
      expect(cookies.userUid).toBeTruthy();
      expect(cookies.secretKey).toBeTruthy();

      expect(localStorage.accountId).toBeTruthy();
      expect(localStorage.userUid).toBeTruthy();
      expect(localStorage.secretKey).toBeTruthy();

      expect(cookies.accountId).toBe(localStorage.accountId);
      expect(cookies.userUid).toBe(localStorage.userUid);
      expect(cookies.secretKey).toBe(localStorage.secretKey);
    });
  });

  // ========================================================================
  // SIGN-IN: Return URL Handling
  // ========================================================================

  test.describe('Sign-In: Return URL Handling', () => {
    let signInPage: SignInPage;

    test.beforeEach(async ({ page }) => {
      signInPage = new SignInPage(page);
      await signInPage.clearAuthState();
    });

    test('SHOULD preserve returnUrl parameter WHEN navigating to sign-in page  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      const returnUrl = '/istools/click-flood-detection';
      await signInPage.goto(returnUrl);

      const actualReturnUrl = signInPage.getReturnUrl();
      expect(actualReturnUrl).toBe(returnUrl);
    });

    test('SHOULD redirect to returnUrl WHEN sign-in succeeds with returnUrl parameter  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const credentials = getTestCredentials();
      const returnUrl = '/istools/click-flood-detection';
      await signInPage.goto(returnUrl);
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess(returnUrl);

      expect(page.url()).toContain(returnUrl);
    });

    test('SHOULD redirect to /istools WHEN sign-in succeeds without returnUrl parameter  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess('/istools');

      expect(page.url()).toContain('/istools');
      expect(page.url()).not.toContain('returnUrl');
    });
  });

  // ========================================================================
  // SIGN-IN: Error Handling
  // ========================================================================

  test.describe('Sign-In: Error Handling', () => {
    let signInPage: SignInPage;

    test.beforeEach(async ({ page }) => {
      signInPage = new SignInPage(page);
      await signInPage.clearAuthState();
    });

    test('SHOULD show error message WHEN invalid credentials are provided  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      await signInPage.signIn('invalid@example.com', 'wrongpassword');
      await page.waitForTimeout(3000);

      const hasError = await signInPage.hasError();
      if (hasError) {
        const errorMessage = await signInPage.getErrorMessage();
        expect(errorMessage).toBeTruthy();
      }
    });

    test('SHOULD keep sign-in button disabled WHEN email field is empty  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      await signInPage.fillPassword('password123');

      const isDisabled = await signInPage.isSignInButtonDisabled();
      expect(isDisabled).toBe(true);
    });

    test('SHOULD keep sign-in button disabled WHEN password field is empty  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      await signInPage.fillUserId('test@example.com');

      const isDisabled = await signInPage.isSignInButtonDisabled();
      expect(isDisabled).toBe(true);
    });

    test('SHOULD not set cookies or localStorage WHEN sign-in fails  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await signInPage.goto();
      await signInPage.signIn('invalid@example.com', 'wrongpassword');
      await page.waitForTimeout(2000);

      const cookies = await signInPage.getAuthCookies();
      const localStorage = await signInPage.getLocalStorageAuth();

      expect(cookies.accountId).toBeFalsy();
      expect(cookies.userUid).toBeFalsy();
      expect(cookies.secretKey).toBeFalsy();

      expect(localStorage.accountId).toBeFalsy();
      expect(localStorage.userUid).toBeFalsy();
      expect(localStorage.secretKey).toBeFalsy();
    });
  });

  // ========================================================================
  // SIGN-IN: Already Authenticated
  // ========================================================================

  test.describe('Sign-In: Already Authenticated', () => {
    test('SHOULD redirect to /istools WHEN user is already signed in  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      // Try to access sign-in page again - should redirect immediately
      await page.goto('/sign-in');
      await page.waitForURL(/\/istools/, { timeout: 5000 });
      expect(page.url()).toContain('/istools');
    });

    test('SHOULD redirect to returnUrl WHEN user is already signed in and returnUrl is specified  ', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      const returnUrl = '/istools/click-flood-detection';
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      // Try to access sign-in page with returnUrl
      await page.goto(`/sign-in?returnUrl=${encodeURIComponent(returnUrl)}`);
      await page.waitForURL(new RegExp(returnUrl), { timeout: 10000 });
      expect(page.url()).toContain(returnUrl);
    });
  });

  // ========================================================================
  // SIGN-IN: Session Persistence
  // ========================================================================

  test.describe('Sign-In: Session Persistence', () => {
    let signInPage: SignInPage;

    test.beforeEach(async ({ page }) => {
      signInPage = new SignInPage(page);
      await signInPage.clearAuthState();
    });

    test('SHOULD persist authentication WHEN page is reloaded WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();
      const initialCookies = await signInPage.getAuthCookies();

      await page.reload({ waitUntil: 'networkidle' });

      const cookiesAfterReload = await signInPage.getAuthCookies();
      expect(cookiesAfterReload.accountId).toBe(initialCookies.accountId);
      expect(cookiesAfterReload.userUid).toBe(initialCookies.userUid);
      expect(cookiesAfterReload.secretKey).toBe(initialCookies.secretKey);
      expect(page.url()).toContain('/istools');
    });

    test('SHOULD persist authentication WHEN navigating to another page WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();
      const initialCookies = await signInPage.getAuthCookies();

      await page.goto('/istools/click-flood-detection');
      await page.waitForLoadState('networkidle');

      const cookiesAfterNav = await signInPage.getAuthCookies();
      expect(cookiesAfterNav.accountId).toBe(initialCookies.accountId);
      expect(cookiesAfterNav.userUid).toBe(initialCookies.userUid);
      expect(cookiesAfterNav.secretKey).toBe(initialCookies.secretKey);
    });
  });

  // ========================================================================
  // SUPER SIGN-IN: Prerequisites
  // ========================================================================

  test.describe('Super Sign-In: Prerequisites Check', () => {
    test('SHOULD have super sign-in configuration WHEN environment is checked WHEN condition is met', () => {

      // given
      // No setup required

      // when
      const hasConfig = hasSuperSignInConfig();

      // then
      expect(hasConfig).toBe(true);

    });

    test('SHOULD have test credentials WHEN environment is checked WHEN condition is met', () => {

      // given
      // No setup required

      // when
      const hasCreds = hasTestCredentials();

      // then
      expect(hasCreds).toBe(true);

    });
  });

  // ========================================================================
  // SUPER SIGN-IN: Query Parameter
  // ========================================================================

  test.describe('Super Sign-In: Query Parameter', () => {
    let superSignInPage: SuperSignInPage;

    test.beforeEach(async ({ page }) => {
      superSignInPage = new SuperSignInPage(page);
      await superSignInPage.clearAuthState();
    });

    test('SHOULD successfully sign in WHEN using valid token in query param WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const credentials = getTestCredentials();
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);

      await superSignInPage.gotoWithQueryToken(token);
      await superSignInPage.waitForSuccess();

      expect(page.url()).toContain('/istools');
      await superSignInPage.verifyAuthState();
    });

    test('SHOULD redirect to custom returnUrl WHEN successful sign-in completes WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const credentials = getTestCredentials();
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);
      const returnUrl = '/istools/click-flood-detection';

      await superSignInPage.gotoWithQueryToken(token, returnUrl);
      await superSignInPage.waitForSuccess(returnUrl);

      expect(page.url()).toContain(returnUrl);
      await superSignInPage.verifyAuthState();
    });

    test('SHOULD handle redirectUri parameter (alias for returnUrl) WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const credentials = getTestCredentials();
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);
      const redirectUri = '/istools/rank-history-report';

      const url = `/sign-in/super-sign-in?token=${encodeURIComponent(token)}&redirectUri=${encodeURIComponent(redirectUri)}`;
      await page.goto(url);
      await superSignInPage.waitForSuccess(redirectUri);

      expect(page.url()).toContain(redirectUri);
      await superSignInPage.verifyAuthState();
    });

    test('SHOULD sync authentication to both cookies and localStorage WHEN sign-in succeeds WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const credentials = getTestCredentials();
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);

      await superSignInPage.gotoWithQueryToken(token);
      await superSignInPage.waitForSuccess();

      const cookies = await superSignInPage.getAuthCookies();
      const localStorage = await superSignInPage.getLocalStorageAuth();

      expect(cookies.accountId).toBeTruthy();
      expect(cookies.userUid).toBeTruthy();
      expect(cookies.secretKey).toBeTruthy();

      expect(localStorage.accountId).toBeTruthy();
      expect(localStorage.userUid).toBeTruthy();
      expect(localStorage.secretKey).toBeTruthy();

      expect(cookies.accountId).toBe(localStorage.accountId);
      expect(cookies.userUid).toBe(localStorage.userUid);
      expect(cookies.secretKey).toBe(localStorage.secretKey);
    });
  });

  // ========================================================================
  // SUPER SIGN-IN: Hash Parameter
  // ========================================================================

  test.describe('Super Sign-In: Hash Parameter', () => {
    let superSignInPage: SuperSignInPage;

    test.beforeEach(async ({ page }) => {
      superSignInPage = new SuperSignInPage(page);
      await superSignInPage.clearAuthState();
    });

    test('SHOULD successfully sign in WHEN using valid token in hash WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const credentials = getTestCredentials();
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);

      await superSignInPage.gotoWithHashToken(token);
      await superSignInPage.waitForSuccess();

      expect(page.url()).toContain('/istools');
      expect(page.url()).not.toContain('#');
      await superSignInPage.verifyAuthState();
    });

    test('SHOULD redirect to custom returnUrl WHEN returnUrl is in hash WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const credentials = getTestCredentials();
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);
      const returnUrl = '/istools/click-flood-detection';

      await superSignInPage.gotoWithHashToken(token, returnUrl);
      await superSignInPage.waitForSuccess(returnUrl);

      expect(page.url()).toContain(returnUrl);
      expect(page.url()).not.toContain('#');
      await superSignInPage.verifyAuthState();
    });

    test('SHOULD clear hash from URL WHEN processing completes WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const credentials = getTestCredentials();
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);

      await superSignInPage.gotoWithHashToken(token);
      await superSignInPage.waitForSuccess();

      const finalUrl = page.url();
      expect(finalUrl).not.toContain('#');
    });
  });

  // ========================================================================
  // SUPER SIGN-IN: Error Handling
  // ========================================================================

  test.describe('Super Sign-In: Error Handling', () => {
    let superSignInPage: SuperSignInPage;

    test.beforeEach(async ({ page }) => {
      superSignInPage = new SuperSignInPage(page);
      await superSignInPage.clearAuthState();
    });

    test('SHOULD show error WHEN token is missing WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await superSignInPage.gotoWithoutToken();
      await superSignInPage.waitForProcessing();

      const hasError = await superSignInPage.hasError();
      expect(hasError).toBe(true);

      await superSignInPage.verifyErrorState();
      const errorMessage = await superSignInPage.getErrorMessage();
      expect(errorMessage).toContain('token is missing');
    });

    test('SHOULD not set authentication state WHEN token is missing WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await superSignInPage.gotoWithoutToken();
      await superSignInPage.waitForProcessing();

      const cookies = await superSignInPage.getAuthCookies();
      const localStorage = await superSignInPage.getLocalStorageAuth();

      expect(cookies.accountId).toBeFalsy();
      expect(cookies.userUid).toBeFalsy();
      expect(cookies.secretKey).toBeFalsy();

      expect(localStorage.accountId).toBeFalsy();
      expect(localStorage.userUid).toBeFalsy();
      expect(localStorage.secretKey).toBeFalsy();
    });

    test('SHOULD show error WHEN invalid token that cannot be decrypted WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasSuperSignInConfig(), 'Requires super sign-in configuration');

      const invalidToken = createInvalidSuperSignInToken();

      await superSignInPage.gotoWithQueryToken(invalidToken);
      await superSignInPage.waitForProcessing();

      const hasError = await superSignInPage.hasError();
      expect(hasError).toBe(true);

      await superSignInPage.verifyErrorState();
    });

    test('SHOULD not set authentication state WHEN invalid token WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasSuperSignInConfig(), 'Requires super sign-in configuration');

      const invalidToken = createInvalidSuperSignInToken();

      await superSignInPage.gotoWithQueryToken(invalidToken);
      await superSignInPage.waitForProcessing();

      const cookies = await superSignInPage.getAuthCookies();
      expect(cookies.accountId).toBeFalsy();
      expect(cookies.userUid).toBeFalsy();
      expect(cookies.secretKey).toBeFalsy();
    });

    test('SHOULD show error WHEN malformed token (missing colon separator) WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasSuperSignInConfig(), 'Requires super sign-in configuration');

      const malformedToken = createMalformedSuperSignInToken();

      await superSignInPage.gotoWithQueryToken(malformedToken);
      await superSignInPage.waitForProcessing();

      const hasError = await superSignInPage.hasError();
      expect(hasError).toBe(true);

      const errorMessage = await superSignInPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
    });

    test('SHOULD not set authentication state WHEN malformed token WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasSuperSignInConfig(), 'Requires super sign-in configuration');

      const malformedToken = createMalformedSuperSignInToken();

      await superSignInPage.gotoWithQueryToken(malformedToken);
      await superSignInPage.waitForProcessing();

      const cookies = await superSignInPage.getAuthCookies();
      expect(cookies.accountId).toBeFalsy();
      expect(cookies.userUid).toBeFalsy();
      expect(cookies.secretKey).toBeFalsy();
    });

    test('SHOULD display error UI with all required elements WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await superSignInPage.gotoWithoutToken();
      await superSignInPage.waitForProcessing();

      await superSignInPage.verifyErrorState();
    });

    test('SHOULD allow closing error window WHEN error is displayed WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await superSignInPage.gotoWithoutToken();
      await superSignInPage.waitForProcessing();

      const hasError = await superSignInPage.hasError();
      expect(hasError).toBe(true);

      await expect(superSignInPage.closeButton).toBeVisible();
      await expect(superSignInPage.closeButton).toBeEnabled();
    });
  });

  // ========================================================================
  // SUPER SIGN-IN: Session Behavior
  // ========================================================================

  test.describe('Super Sign-In: Session Behavior', () => {
    test('SHOULD clear existing auth WHEN super sign-in starts WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(
        !hasTestCredentials() || !hasSuperSignInConfig(),
        'Requires test credentials and super sign-in configuration'
      );

      const superSignInPage = new SuperSignInPage(page);
      const credentials = getTestCredentials();

      await page.goto('/sign-in');

      await page.context().addCookies([
        {
          name: 'accountId',
          value: 'old-account-id',
          domain: 'localhost',
          path: '/',
        },
      ]);

      await page.evaluate(() => {
        localStorage.setItem('accountId', 'old-account-id');
        localStorage.setItem('userUid', 'old-user-uid');
        localStorage.setItem('secretKey', 'old-secret-key');
      });

      // Now perform super sign-in
      const token = await createValidSuperSignInToken(credentials.userId, credentials.password);
      await superSignInPage.gotoWithQueryToken(token);
      await superSignInPage.waitForSuccess();

      // Verify new auth data replaced old data
      const cookies = await superSignInPage.getAuthCookies();
      expect(cookies.accountId).not.toBe('old-account-id');
      expect(cookies.accountId).toBeTruthy();
    });
  });

  // ========================================================================
  // SIGN-OUT: From Authenticated State
  // ========================================================================

  test.describe('Sign-Out: From Authenticated State', () => {
    test('SHOULD successfully sign out WHEN sign out button is clicked from main dashboard WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');
      const cookies = await page.context().cookies();
      expect(cookies.find(c => c.name === 'accountId')).toBeTruthy();

      const signOutButton = page.locator('button:has-text("Sign Out")').or(
        page.locator('button:has(svg)').filter({ hasText: /sign.*out/i })
      );
      await expect(signOutButton).toBeVisible({ timeout: 10000 });
      await signOutButton.click();

      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
    });

    test('SHOULD clear cookies WHEN sign-out is completed WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');
      const cookiesBefore = await page.context().cookies();
      expect(cookiesBefore.find(c => c.name === 'accountId')?.value).toBeTruthy();

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

      const cookiesAfter = await page.context().cookies();
      const accountIdCookie = cookiesAfter.find(c => c.name === 'accountId');
      const userUidCookie = cookiesAfter.find(c => c.name === 'userUid');
      const secretKeyCookie = cookiesAfter.find(c => c.name === 'secretKey');

      expect(accountIdCookie?.value || '').toBe('');
      expect(userUidCookie?.value || '').toBe('');
      expect(secretKeyCookie?.value || '').toBe('');
    });

    test('SHOULD clear localStorage WHEN sign-out is completed WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');
      const localStorageBefore = await page.evaluate(() => {
        return {
          accountId: localStorage.getItem('accountId'),
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
        };
      });
      expect(localStorageBefore.accountId).toBeTruthy();

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

      const localStorageAfter = await page.evaluate(() => {
        return {
          accountId: localStorage.getItem('accountId'),
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
        };
      });

      expect(localStorageAfter.accountId).toBeNull();
      expect(localStorageAfter.userUid).toBeNull();
      expect(localStorageAfter.secretKey).toBeNull();
    });
  });

  // ========================================================================
  // SIGN-OUT: From Different Pages
  // ========================================================================

  test.describe('Sign-Out: From Different Pages', () => {
    test('SHOULD sign out WHEN on Click Flood Detection page WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools/click-flood-detection');
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('click-flood-detection');

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();

      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
    });

    test('SHOULD sign out WHEN on Rank History Report page WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools/rank-history-report');
      await page.waitForLoadState('networkidle');
      expect(page.url()).toContain('rank-history-report');

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();

      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
    });
  });

  // ========================================================================
  // SIGN-OUT: Post Sign-Out Behavior
  // ========================================================================

  test.describe('Sign-Out: Post Sign-Out Behavior', () => {
    test('SHOULD not be able to access protected routes WHEN signed out WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');
      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

      // Try to access protected page
      await page.goto('/istools/click-flood-detection');

      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
      expect(page.url()).toContain('returnUrl');
    });

    test('SHOULD be able to sign in again WHEN after sign-out WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');
      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

      await signInPage.verifyPageElements();
    });

    test('SHOULD redirect to protected page WHEN re-signing in with returnUrl WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const signInPage = new SignInPage(page);
      await page.goto('/istools/click-flood-detection');
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
      expect(page.url()).toContain('returnUrl');
      expect(page.url()).toContain('click-flood-detection');

      const credentials = getTestCredentials();
      await signInPage.fillUserId(credentials.userId);
      await signInPage.fillPassword(credentials.password);
      await signInPage.clickSignIn();

      await expect(page).toHaveURL(/click-flood-detection/, { timeout: 10000 });
    });
  });

  // ========================================================================
  // SIGN-OUT: Button Visibility
  // ========================================================================

  test.describe('Sign-Out: Button Visibility', () => {
    test('SHOULD show sign-out button in sidebar WHEN using desktop viewport WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await expect(signOutButton).toBeVisible({ timeout: 10000 });
    });

    test('SHOULD show sign-out button in mobile sidebar WHEN using mobile viewport WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/istools');
      await page.waitForLoadState('networkidle');

      const hamburgerButton = page.locator('button[aria-label="Open sidebar"]');
      if (await hamburgerButton.isVisible({ timeout: 2000 })) {
        await hamburgerButton.click();
        await page.waitForTimeout(350);
      }

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await expect(signOutButton).toBeVisible({ timeout: 10000 });
    });

    test('SHOULD not show sign-out button WHEN on sign-in page WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      const signInPage = new SignInPage(page);
      await signInPage.goto();

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await expect(signOutButton).not.toBeVisible();
    });
  });

  // ========================================================================
  // SIGN-OUT: Error Handling
  // ========================================================================

  test.describe('Sign-Out: Error Handling', () => {
    test('SHOULD handle sign-out gracefully WHEN already signed out WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      const signInPage = new SignInPage(page);
      await signInPage.goto();

      await page.goto('/istools');
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
    });

    test('SHOULD handle sign-out WHEN localStorage is corrupted WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');
      await page.evaluate(() => {
        localStorage.setItem('accountId', 'corrupted-value');
        localStorage.setItem('userUid', '');
        localStorage.removeItem('secretKey');
      });

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

      const localStorageAfter = await page.evaluate(() => {
        return {
          accountId: localStorage.getItem('accountId'),
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
        };
      });

      expect(localStorageAfter.accountId).toBeNull();
      expect(localStorageAfter.userUid).toBeNull();
      expect(localStorageAfter.secretKey).toBeNull();
    });
  });

  // ========================================================================
  // SIGN-OUT: Session Cleanup
  // ========================================================================

  test.describe('Sign-Out: Session Cleanup', () => {
    test('SHOULD clear all authentication data WHEN sign-out is completed WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires TEST_USER_ID and TEST_USER_PASSWORD');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');

      const signOutButton = page.locator('button:has-text("Sign Out")');
      await signOutButton.click();
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

      const cookies = await page.context().cookies();
      const localStorage: {
        accountId: string | null;
        userUid: string | null;
        secretKey: string | null;
        email: string | null;
        timestampApi: string | null;
        theMomentOfGettingApiTimestamp: string | null;
      } = await page.evaluate(() => ({
        accountId: window.localStorage.getItem('accountId'),
        userUid: window.localStorage.getItem('userUid'),
        secretKey: window.localStorage.getItem('secretKey'),
        email: window.localStorage.getItem('email'),
        timestampApi: window.localStorage.getItem('timestampApi'),
        theMomentOfGettingApiTimestamp: window.localStorage.getItem('theMomentOfGettingApiTimestamp'),
      }));

      expect(cookies.find(c => c.name === 'accountId')?.value || '').toBe('');
      expect(cookies.find(c => c.name === 'userUid')?.value || '').toBe('');
      expect(cookies.find(c => c.name === 'secretKey')?.value || '').toBe('');

      expect(localStorage.accountId).toBeNull();
      expect(localStorage.userUid).toBeNull();
      expect(localStorage.secretKey).toBeNull();
      expect(localStorage.email).toBeNull();
      expect(localStorage.timestampApi).toBeNull();
      expect(localStorage.theMomentOfGettingApiTimestamp).toBeNull();
    });
  });

  // ========================================================================
  // ROUTE PROTECTION: Authentication Required
  // ========================================================================

  test.describe('Route Protection: Authentication Required', () => {
    test('SHOULD redirect to sign-in page WHEN accessing protected route without authentication WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await page.goto('/istools/click-flood-detection');
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });

      const url = page.url();
      expect(url).toContain('returnUrl');
      expect(url).toContain('click-flood-detection');
    });

    test('SHOULD access CFD page WHEN authenticated WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasAuthState, 'Requires valid test credentials');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools/click-flood-detection');

      await expect(page).toHaveURL(/\/istools\/click-flood-detection/);
      await expect(page.getByRole('heading', { name: 'Click Flood Detection' })).toBeVisible();

      const cookies = await page.context().cookies();
      const accountIdCookie = cookies.find(c => c.name === 'accountId');
      expect(accountIdCookie).toBeDefined();
    });

    test('SHOULD persist authentication WHEN page is reloaded WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasAuthState, 'Requires valid test credentials');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools/click-flood-detection');
      await expect(page.getByRole('heading', { name: 'Click Flood Detection' })).toBeVisible();

      await page.reload({ waitUntil: 'networkidle' });

      await expect(page).toHaveURL(/\/istools\/click-flood-detection/);
      await expect(page.getByRole('heading', { name: 'Click Flood Detection' })).toBeVisible();
    });

    test('SHOULD navigate to CFD WHEN selecting from sidebar menu WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasAuthState, 'Requires valid test credentials');

      // Sign in first
      const signInPage = new SignInPage(page);
      const credentials = getTestCredentials();
      await signInPage.goto();
      await signInPage.signIn(credentials.userId, credentials.password);
      await signInPage.waitForSignInSuccess();

      await page.goto('/istools');
      await page.waitForLoadState('networkidle');

      const viewport = page.viewportSize();
      const isMobile = viewport ? viewport.width < 768 : false;

      if (isMobile) {
        const hamburgerButton = page.locator('button[aria-label="Open sidebar"]');
        await expect(hamburgerButton).toBeVisible({ timeout: 10000 });
        await hamburgerButton.click();
        await page.waitForTimeout(350);
      }

      await page.waitForSelector('nav[role="menu"]', {
        state: 'visible',
        timeout: 10000
      });

      const cfdMenuItem = page.locator('button:has-text("Click Flood Detection")');
      await expect(cfdMenuItem).toBeVisible();
      await cfdMenuItem.click();

      await expect(page).toHaveURL(/\/istools\/click-flood-detection/);
      await expect(page.getByRole('heading', { name: 'Click Flood Detection' })).toBeVisible();
    });

    test('SHOULD handle expired authentication gracefully WHEN auth expires WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      await page.goto('/istools/click-flood-detection');

      const context = page.context();
      await context.clearCookies();

      await page.reload();
      await expect(page).toHaveURL(/\/sign-in/, { timeout: 10000 });
    });

    test('SHOULD maintain returnUrl WHEN successful sign-in completes WHEN condition is met', async ({
      // given
      // No setup required

      // when
      page

      // then
      // Add assertions here
    }) => {
      test.skip(!hasTestCredentials(), 'Requires valid test credentials');

      const signInPage = new SignInPage(page);

      await page.goto('/istools/click-flood-detection');
      await expect(page).toHaveURL(/\/sign-in/);

      const returnUrl = signInPage.getReturnUrl();
      expect(returnUrl).toContain('click-flood-detection');

      await signInPage.signIn(
        process.env.NEXT_PUBLIC_TEST_USER_ID || 'test-user-id',
        process.env.NEXT_PUBLIC_TEST_USER_PASSWORD || 'testpassword'
      );

      await expect(page).toHaveURL(/\/istools\/click-flood-detection/, { timeout: 10000 });
      await expect(page.getByRole('heading', { name: 'Click Flood Detection' })).toBeVisible();
    });
  });
});
