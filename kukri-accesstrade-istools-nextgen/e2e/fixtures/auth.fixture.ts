import {Page, test as base} from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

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
  userId: string = process.env.NEXT_PUBLIC_TEST_USER_ID || 'test-user-id',
  password: string = process.env.NEXT_PUBLIC_TEST_USER_PASSWORD || 'testpassword'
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
    // Use absolute path relative to this file's location
    const authStatePath = path.resolve(__dirname, '../.auth/user.json');

    // Check if auth state file exists
    if (!fs.existsSync(authStatePath)) {
      throw new Error(
        `Authentication state file not found at ${authStatePath}\n\n` +
        'This file should be created by global-setup.ts before tests run.\n' +
        'Please ensure:\n' +
        '  1. NEXT_PUBLIC_TEST_USER_ID is set in your .env file\n' +
        '  2. NEXT_PUBLIC_TEST_USER_PASSWORD is set in your .env file\n' +
        '  3. The dev server is running on http://localhost:3800\n' +
        '  4. Run tests normally - global-setup will create the auth state automatically\n\n' +
        'If the error persists:\n' +
        '  - Check your credentials are correct in .env\n' +
        '  - Ensure the dev server is accessible\n' +
        '  - Try deleting e2e/.auth/user.json and re-running tests\n\n' +
        'See .env.example for reference.'
      );
    }

    // Create authenticated context from saved state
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

    // Verify cookies are present
    const cookies = await context.cookies();
    const accountIdCookie = cookies.find(c => c.name === 'accountId');
    if (!accountIdCookie || !accountIdCookie.value) {
      throw new Error(
        'Authenticated context missing accountId cookie.\n' +
        'The auth state file may be corrupted or invalid.\n' +
        'Try deleting e2e/.auth/user.json and re-running tests to regenerate it.'
      );
    }

    await use(page);
    await context.close();
  },

  // Provide authenticated user details
  authenticatedUser: async ({ browser }, use) => {
    // Use absolute path relative to this file's location
    const authStatePath = path.resolve(__dirname, '../.auth/user.json');
    
    if (!fs.existsSync(authStatePath)) {
      throw new Error(`Authentication state file not found at ${authStatePath}. Run global-setup first.`);
    }

    const context = await browser.newContext({
      storageState: authStatePath,
    });
    const page = await context.newPage();
    const cookies = await getAuthCookies(page);

    await use({
      userId: process.env.NEXT_PUBLIC_TEST_USER_ID || 'test-user-id',
      accountId: cookies.accountId || '',
      userUid: cookies.userUid || '',
    });

    await page.close();
    await context.close();
  },
});

export { expect } from '@playwright/test';
