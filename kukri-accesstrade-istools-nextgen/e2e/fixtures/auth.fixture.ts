import {Page, test as base} from '@playwright/test';
import * as fs from 'fs';

/**
 * Authentication fixture for E2E tests
 *
 * Provides pre-authenticated user context and auth utilities
 */

export interface AuthFixtures {
  authenticatedPage: Page;
  authenticatedUser: {
    userId: string;
    accountId: string;
    userUid: string;
  };
}

/**
 * Sign in a user with provided credentials
 */
export async function signIn(
  page: Page,
  userId: string = process.env.TEST_USER_ID || 'test-user-id',
  password: string = process.env.TEST_USER_PASSWORD || 'testpassword'
) {
  await page.goto('/sign-in');
  await page.fill('[data-testid="user-id-input"]', userId);
  await page.fill('[data-testid="password-input"]', password);
  await page.click('[data-testid="sign-in-button"]');

  // Wait for redirect to main page
  await page.waitForURL('/istools', { timeout: 10000 });
}

/**
 * Sign out current user
 */
export async function signOut(page: Page) {
  await page.click('[data-testid="user-menu-button"]');
  await page.click('[data-testid="sign-out-button"]');
  await page.waitForURL('/sign-in', { timeout: 5000 });
}

/**
 * Get authentication cookies from page
 */
export async function getAuthCookies(page: Page) {
  const cookies = await page.context().cookies();
  return {
    accountId: cookies.find(c => c.name === 'accountId')?.value,
    userUid: cookies.find(c => c.name === 'userUid')?.value,
    secretKey: cookies.find(c => c.name === 'secretKey')?.value,
  };
}

/**
 * Extended test with authentication fixtures
 */
export const test = base.extend<AuthFixtures>({
  // Provide an authenticated page that uses saved storage state
  authenticatedPage: async ({ browser }, use) => {
    const authStatePath = 'e2e/.auth/user.json';

    // Check if auth state file exists
    if (!fs.existsSync(authStatePath)) {
      const userId = process.env.TEST_USER_ID;
      const password = process.env.TEST_USER_PASSWORD;
      if (userId && password) {
        // Try to sign in and create auth state file
        const tempContext = await browser.newContext();
        const tempPage = await tempContext.newPage();
        try {
          await signIn(tempPage, userId, password);
          await tempContext.storageState({ path: authStatePath });
          await tempContext.close();
          console.log('✅ Auth state file created for E2E tests.');
        } catch (err) {
          await tempContext.close();
          throw new Error(
            `Failed to create authentication state file. Please check TEST_USER_ID and TEST_USER_PASSWORD in your .env file.\nError: ${err instanceof Error ? err.message : String(err)}`
          );
        }
      } else {
        throw new Error(
          'Authentication state file not found and TEST_USER_ID/TEST_USER_PASSWORD are missing.\n' +
          'Please set these environment variables in your .env file for E2E authentication.\n' +
          'Example:\n  TEST_USER_ID=your-test-user@example.com\n  TEST_USER_PASSWORD=your-password\nSee .env.example for reference.'
        );
      }
    }

    const context = await browser.newContext({
      storageState: authStatePath,
    });
    const page = await context.newPage();

    // 🎭 Mock campaign API for all tests using Playwright's route API
    await page.route('**/v1/staff/campaigns/names-ids**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          {
            id: 12345,
            value: 12345,
            name: 'Test Campaign 12345',
            campaign_id: '12345',
            campaign_name: 'Test Campaign 12345',
            merchant_id: '1001',
            status: 'ACTIVE'
          },
          {
            id: 67890,
            value: 67890,
            name: 'Test Campaign 67890',
            campaign_id: '67890',
            campaign_name: 'Test Campaign 67890',
            merchant_id: '1002',
            status: 'ACTIVE'
          },
          {
            id: 11111,
            value: 11111,
            name: 'Test Campaign 11111',
            campaign_id: '11111',
            campaign_name: 'Test Campaign 11111',
            merchant_id: '1003',
            status: 'ACTIVE'
          }
        ])
      });
    });

    // Ensure cookies are set and match expected values
    const cookies = await context.cookies();
    const accountIdCookie = cookies.find(c => c.name === 'accountId');
    if (!accountIdCookie || !accountIdCookie.value) {
      throw new Error('Authenticated context missing accountId cookie. Check global setup and storage state.');
    }

    // Optionally sync localStorage if needed
    // await page.evaluate(() => {
    //   localStorage.setItem('accountId', document.cookie.replace(/(?:(?:^|.*;\s*)accountId\s*\=\s*([^;]*).*$)|^.*$/, "$1"));
    // });

    await use(page);
    await context.close();
  },

  // Provide authenticated user details
  authenticatedUser: async ({ browser }, use) => {
    // Use authenticated context for cookie retrieval
    const authStatePath = 'e2e/.auth/user.json';
    const context = await browser.newContext({
      storageState: authStatePath,
    });
    const page = await context.newPage();

    const cookies = await getAuthCookies(page);

    await use({
      userId: process.env.TEST_USER_ID || 'test-user-id',
      accountId: cookies.accountId || '',
      userUid: cookies.userUid || '',
    });

    await context.close();
  },
});

export { expect } from '@playwright/test';
