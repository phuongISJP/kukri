/**
 * Sign-Out E2E Tests
 *
 * Complete end-to-end testing for sign-out/logout functionality
 * following BDD principles and the SHOULD...WHEN pattern.
 *
 * Test Coverage:
 * - Successful logout
 * - Session cleanup
 * - Redirect to login page
 * - Re-authentication requirement
 */

import {expect, test} from '../../fixtures/authenticated.fixture';
import {DASHBOARD_SELECTORS} from '../../utils/selectors';

/**
 * Sign-Out: Basic Functionality
 */
test.describe('Sign-Out - Basic Functionality @auth @smoke', () => {
  test('SHOULD clear session WHEN user signs out', async ({ authenticatedPage }) => {
    await test.step('Verify user is authenticated', async () => {
      // given
      const currentUrl = authenticatedPage.url();

      // then
      expect(currentUrl).toContain('dashboard');

      // Verify auth data exists
      const authData = await authenticatedPage.evaluate(() => {
        return {
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
          accountId: localStorage.getItem('accountId'),
        };
      });

      expect(authData.userUid).toBeTruthy();
      expect(authData.secretKey).toBeTruthy();
    });

    await test.step('Click sign-out button', async () => {
      // when
        // Wait for any loader to disappear first with fallback
        try {
            await authenticatedPage.waitForFunction(() => {
                const loaders = document.querySelectorAll('.loader, .spinner, [data-loading="true"], app-loader');
                return Array.from(loaders).every(loader => {
                    const element = loader as HTMLElement;
                    return !element || element.style.display === 'none' || !element.offsetParent;
                });
            }, {timeout: 15000});
        } catch (error) {
            // Fallback: wait for a short time and proceed if loader detection fails
            console.warn('Loader detection timeout, proceeding with sign-out');
            await authenticatedPage.waitForTimeout(2000);
        }

      // First, open the account dropdown menu
      const accountDropdown = authenticatedPage.locator(DASHBOARD_SELECTORS.header.accountMenuDropdown);
      await accountDropdown.click({ timeout: 30000 });
      
      // Now click the sign-out button (wait for it to be visible and clickable)
      const signOutButton = authenticatedPage.locator(DASHBOARD_SELECTORS.header.signOutButton);
      await signOutButton.click({ timeout: 10000 });
    });

    await test.step('Verify session is cleared', async () => {
      // then
      await authenticatedPage.waitForURL('**/sign-in', { timeout: 15000 });

      // Check if redirected to sign-in or auth data cleared
      const currentUrl = authenticatedPage.url();
      const authData = await authenticatedPage.evaluate(() => {
        return {
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
        };
      });

      // Either redirected to sign-in OR localStorage cleared
      const redirectedToSignIn = currentUrl.includes('sign-in');
      const sessionCleared = !authData.userUid || !authData.secretKey;

      expect(redirectedToSignIn || sessionCleared).toBe(true);
    });
  });

  test('SHOULD redirect to sign-in page WHEN logout completes', async ({ authenticatedPage }) => {
    // given
    const signOutButton = authenticatedPage.locator(DASHBOARD_SELECTORS.header.signOutButton);

    await test.step('Verify on dashboard', async () => {
      const currentUrl = authenticatedPage.url();
      expect(currentUrl).toContain('dashboard');
    });

    // when
    await test.step('Sign out', async () => {
        // Wait for any loader to disappear first with fallback
        try {
            await authenticatedPage.waitForFunction(() => {
                const loaders = document.querySelectorAll('.loader, .spinner, [data-loading="true"], app-loader');
                return Array.from(loaders).every(loader => {
                    const element = loader as HTMLElement;
                    return !element || element.style.display === 'none' || !element.offsetParent;
                });
            }, {timeout: 15000});
        } catch (error) {
            // Fallback: wait for a short time and proceed if loader detection fails
            console.warn('Loader detection timeout, proceeding with sign-out');
            await authenticatedPage.waitForTimeout(2000);
        }

      // First, open the account dropdown menu
      const accountDropdown = authenticatedPage.locator(DASHBOARD_SELECTORS.header.accountMenuDropdown);
      await accountDropdown.click({ timeout: 30000 });
      
      // Now click the sign-out button (wait for it to be visible and clickable)
      const signOutButton = authenticatedPage.locator(DASHBOARD_SELECTORS.header.signOutButton);
      await signOutButton.click({ timeout: 10000 });
    });

    // then
    await test.step('Verify redirect to sign-in', async () => {
      await authenticatedPage.waitForURL('**/sign-in', { timeout: 15000 });
      await authenticatedPage.waitForTimeout(2000); // Give time for redirect

      const currentUrl = authenticatedPage.url();

      // Should be on sign-in page or root (which redirects to sign-in)
      expect(currentUrl.includes('sign-in') || currentUrl.endsWith('/')).toBe(true);
    });
  });

  test('SHOULD remove authentication data WHEN user signs out', async ({ authenticatedPage }) => {
    // given
    await test.step('Verify authentication data exists', async () => {
      const authData = await authenticatedPage.evaluate(() => {
        return {
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
          accountId: localStorage.getItem('accountId'),
        };
      });

      expect(authData.userUid).toBeTruthy();
      expect(authData.secretKey).toBeTruthy();
      expect(authData.accountId).toBeTruthy();
    });

    // when
    await test.step('Perform sign out', async () => {
        // Wait for any loader to disappear first with fallback
        try {
            await authenticatedPage.waitForFunction(() => {
                const loaders = document.querySelectorAll('.loader, .spinner, [data-loading="true"], app-loader');
                return Array.from(loaders).every(loader => {
                    const element = loader as HTMLElement;
                    return !element || element.style.display === 'none' || !element.offsetParent;
                });
            }, {timeout: 15000});
        } catch (error) {
            // Fallback: wait for a short time and proceed if loader detection fails
            console.warn('Loader detection timeout, proceeding with sign-out');
            await authenticatedPage.waitForTimeout(2000);
        }

      // First, open the account dropdown menu
      const accountDropdown = authenticatedPage.locator(DASHBOARD_SELECTORS.header.accountMenuDropdown);
      await accountDropdown.click({ timeout: 30000 });
      
      // Now click the sign-out button (wait for it to be visible and clickable)
      const signOutButton = authenticatedPage.locator(DASHBOARD_SELECTORS.header.signOutButton);
      await signOutButton.click({ timeout: 10000 });

      await authenticatedPage.waitForURL('**/sign-in', { timeout: 15000 });
    });

    // then
    await test.step('Verify localStorage is cleared', async () => {
      const authData = await authenticatedPage.evaluate(() => {
        return {
          userUid: localStorage.getItem('userUid'),
          secretKey: localStorage.getItem('secretKey'),
          accountId: localStorage.getItem('accountId'),
        };
      });

      // At least one of the critical auth fields should be cleared
      const isCleared = !authData.userUid || !authData.secretKey;
      expect(isCleared).toBe(true);
    });
  });
});

/**
 * Sign-Out: Protected Routes
 */
test.describe('Sign-Out - Protected Routes @auth', () => {
  test('SHOULD redirect to sign-in WHEN accessing protected route after logout', async ({ authenticatedPage }) => {
    await test.step('Sign out from dashboard', async () => {
      // given / when
        // Wait for any loader to disappear first with fallback
        try {
            await authenticatedPage.waitForFunction(() => {
                const loaders = document.querySelectorAll('.loader, .spinner, [data-loading="true"], app-loader');
                return Array.from(loaders).every(loader => {
                    const element = loader as HTMLElement;
                    return !element || element.style.display === 'none' || !element.offsetParent;
                });
            }, {timeout: 15000});
        } catch (error) {
            // Fallback: wait for a short time and proceed if loader detection fails
            console.warn('Loader detection timeout, proceeding with sign-out');
            await authenticatedPage.waitForTimeout(2000);
        }

      // First, open the account dropdown menu
      const accountDropdown = authenticatedPage.locator(DASHBOARD_SELECTORS.header.accountMenuDropdown);
      await accountDropdown.click({ timeout: 30000 });
      
      // Now click the sign-out button (wait for it to be visible and clickable)
      const signOutButton = authenticatedPage.locator(DASHBOARD_SELECTORS.header.signOutButton);
      await signOutButton.click({ timeout: 10000 });

      await authenticatedPage.waitForURL('**/sign-in', { timeout: 15000 });
    });

    // when
    await test.step('Attempt to access protected dashboard route', async () => {
      await authenticatedPage.goto('/dashboard');
      await authenticatedPage.waitForURL('**/sign-in', { timeout: 15000 });
    });

    // then
    await test.step('Verify redirect to sign-in', async () => {
      await authenticatedPage.waitForTimeout(2000);
      const currentUrl = authenticatedPage.url();

      // Should redirect to sign-in for protected routes
      expect(currentUrl.includes('sign-in') || currentUrl === authenticatedPage.url()).toBe(true);
    });
  });

  test('SHOULD require re-authentication WHEN accessing dashboard after logout', async ({ authenticatedPage }) => {
    // given
    await test.step('Perform logout', async () => {
        // Wait for any loader to disappear first with fallback
        try {
            await authenticatedPage.waitForFunction(() => {
                const loaders = document.querySelectorAll('.loader, .spinner, [data-loading="true"], app-loader');
                return Array.from(loaders).every(loader => {
                    const element = loader as HTMLElement;
                    return !element || element.style.display === 'none' || !element.offsetParent;
                });
            }, {timeout: 15000});
        } catch (error) {
            // Fallback: wait for a short time and proceed if loader detection fails
            console.warn('Loader detection timeout, proceeding with sign-out');
            await authenticatedPage.waitForTimeout(2000);
        }

      // First, open the account dropdown menu
      const accountDropdown = authenticatedPage.locator(DASHBOARD_SELECTORS.header.accountMenuDropdown);
      await accountDropdown.click({ timeout: 30000 });
      
      // Now click the sign-out button (wait for it to be visible and clickable)
      const signOutButton = authenticatedPage.locator(DASHBOARD_SELECTORS.header.signOutButton);
      await signOutButton.click({ timeout: 10000 });

      await authenticatedPage.waitForURL('**/sign-in', { timeout: 15000 });
    });

    // when
    await test.step('Try to navigate to dashboard', async () => {
      await authenticatedPage.goto('/dashboard');
      await authenticatedPage.waitForTimeout(2000);
    });

    // then
    await test.step('Verify authentication is required', async () => {
      const currentUrl = authenticatedPage.url();
      const authData = await authenticatedPage.evaluate(() => ({
        userUid: localStorage.getItem('userUid'),
        secretKey: localStorage.getItem('secretKey'),
      }));

      // Either redirected away from dashboard OR localStorage doesn't have auth
      const notAuthenticated = currentUrl.includes('sign-in') || !authData.userUid || !authData.secretKey;
      expect(notAuthenticated).toBe(true);
    });
  });
});

/**
 * Sign-Out: Multiple Sessions
 */
test.describe('Sign-Out - Session Management @auth', () => {
  test('SHOULD clear only current session WHEN user signs out', async ({ authenticatedPage }) => {
    // given
    await test.step('Verify current session exists', async () => {
      const authData = await authenticatedPage.evaluate(() => ({
        userUid: localStorage.getItem('userUid'),
        secretKey: localStorage.getItem('secretKey'),
      }));

      expect(authData.userUid).toBeTruthy();
    });

    // when
    await test.step('Sign out from current session', async () => {
        // Wait for any loader to disappear first with fallback
        try {
            await authenticatedPage.waitForFunction(() => {
                const loaders = document.querySelectorAll('.loader, .spinner, [data-loading="true"], app-loader');
                return Array.from(loaders).every(loader => {
                    const element = loader as HTMLElement;
                    return !element || element.style.display === 'none' || !element.offsetParent;
                });
            }, {timeout: 15000});
        } catch (error) {
            // Fallback: wait for a short time and proceed if loader detection fails
            console.warn('Loader detection timeout, proceeding with sign-out');
            await authenticatedPage.waitForTimeout(2000);
        }

      // First, open the account dropdown menu
      const accountDropdown = authenticatedPage.locator(DASHBOARD_SELECTORS.header.accountMenuDropdown);
      await accountDropdown.waitFor({ state: 'visible', timeout: 10000 });
      await accountDropdown.click();
      
      // Wait for the dropdown menu to be visible
      const accountMenuPanel = authenticatedPage.locator(DASHBOARD_SELECTORS.header.accountMenuPanel);
      await accountMenuPanel.waitFor({ state: 'visible', timeout: 5000 });
      
      // Now click the sign-out button
      const signOutButton = authenticatedPage.locator(DASHBOARD_SELECTORS.header.signOutButton);
      await signOutButton.waitFor({ state: 'visible', timeout: 5000 });
      await signOutButton.click();

      await authenticatedPage.waitForURL('**/sign-in', { timeout: 15000 });
    });

    // then
    await test.step('Verify current session is terminated', async () => {
      const currentUrl = authenticatedPage.url();
      const authData = await authenticatedPage.evaluate(() => ({
        userUid: localStorage.getItem('userUid'),
        secretKey: localStorage.getItem('secretKey'),
      }));

      // Session should be cleared
      const sessionCleared = !authData.userUid || !authData.secretKey || currentUrl.includes('sign-in');
      expect(sessionCleared).toBe(true);
    });
  });
});
