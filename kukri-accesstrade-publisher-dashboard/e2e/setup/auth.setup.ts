/**
 * Authentication Setup for Playwright E2E Tests
 *
 * This setup file performs authentication once and saves the authenticated state to disk.
 * All tests can then reuse this authenticated state instead of logging in for each test.
 *
 * Benefits:
 * - 10x faster test execution (no repeated logins)
 * - Reduced load on authentication endpoints
 * - More reliable tests (less authentication flakiness)
 *
 * Usage:
 * - Configure as a setup project in playwright.config.ts
 * - Set as a dependency for test projects
 * - Authenticated state is saved to playwright/.auth/
 */

import { test as setup, expect } from '@playwright/test';
import { ID_ENVIRONMENT_DATA, VN_ENVIRONMENT_DATA, TH_ENVIRONMENT_DATA, TEST_USERS } from '../fixtures/test-data/environment.data';
import * as path from 'path';

const authDir = path.join(__dirname, '..', '.auth');

/**
 * Setup authentication for Indonesia (ID) region
 */
setup('authenticate as ID user', async ({ page, baseURL }) => {
  console.log('🔐 Setting up ID authentication...');

  // Navigate to the sign-in page
  await page.goto(baseURL || 'http://localhost:4301');

  // Method 1: Check if we can login with actual credentials
  // If sign-in form is present, perform login
  const signInFormExists = await page.locator('form').count() > 0;

  if (signInFormExists) {
    console.log('Sign-in form found, attempting login...');

    // Fill in credentials
    const usernameInput = page.locator('input[name="username"], input[type="email"], input#username');
    const passwordInput = page.locator('input[name="password"], input[type="password"], input#password');
    const submitButton = page.locator('button[type="submit"], button:has-text("Sign in"), button:has-text("Login")');

    if (await usernameInput.count() > 0) {
      await usernameInput.fill(TEST_USERS.ID.email);
      await passwordInput.fill(TEST_USERS.ID.password);
      await submitButton.click();

      // Wait for navigation to dashboard
      await page.waitForURL('**/dashboard**', { timeout: 15000 });
    }
  } else {
    // Method 2: Direct localStorage injection (current approach)
    console.log('No sign-in form, using localStorage injection...');

    await page.evaluate((environmentData) => {
      Object.entries(environmentData).forEach(([key, value]) => {
        localStorage.setItem(key, String(value));
      });
    }, ID_ENVIRONMENT_DATA);

    // Reload to apply localStorage
    await page.reload({ waitUntil: 'domcontentloaded' });
  }

  // Verify authentication succeeded
  await page.waitForSelector('#site-head, .dashboard, [data-testid="dashboard"]', {
    state: 'visible',
    timeout: 15000,
  });

  // Verify localStorage has auth data
  const authData = await page.evaluate(() => {
    return {
      userUid: localStorage.getItem('userUid'),
      secretKey: localStorage.getItem('secretKey'),
      accountId: localStorage.getItem('accountId'),
    };
  });

  expect(authData.userUid).toBeTruthy();
  expect(authData.secretKey).toBeTruthy();
  expect(authData.accountId).toBeTruthy();

  console.log('✅ ID authentication successful');

  // Save the authenticated state
  await page.context().storageState({ path: path.join(authDir, 'id-user.json') });
});

/**
 * Setup authentication for Vietnam (VN) region
 */
setup('authenticate as VN user', async ({ page, baseURL }) => {
  console.log('🔐 Setting up VN authentication...');

  await page.goto(baseURL || 'http://localhost:4201');

  // Check for actual VN credentials
  if (VN_ENVIRONMENT_DATA.secretKey && VN_ENVIRONMENT_DATA.userUid) {
    // Use localStorage injection with real credentials
    await page.evaluate((environmentData) => {
      Object.entries(environmentData).forEach(([key, value]) => {
        localStorage.setItem(key, String(value));
      });
    }, VN_ENVIRONMENT_DATA);

    await page.reload({ waitUntil: 'domcontentloaded' });

    // Verify authentication
    await page.waitForSelector('#site-head, .dashboard, [data-testid="dashboard"]', {
      state: 'visible',
      timeout: 15000,
    });

    const authData = await page.evaluate(() => {
      return {
        userUid: localStorage.getItem('userUid'),
        secretKey: localStorage.getItem('secretKey'),
        accountId: localStorage.getItem('accountId'),
      };
    });

    expect(authData.userUid).toBeTruthy();
    expect(authData.secretKey).toBeTruthy();
    expect(authData.accountId).toBeTruthy();

    console.log('✅ VN authentication successful');
  } else {
    console.log('⚠️  VN credentials not configured, skipping VN auth setup');
    console.log('Please update VN_ENVIRONMENT_DATA in e2e/fixtures/test-data.ts');
  }

  // Save the authenticated state
  await page.context().storageState({ path: path.join(authDir, 'vn-user.json') });
});

/**
 * Setup authentication for Thailand (TH) region
 */
setup('authenticate as TH user', async ({ page, baseURL }) => {
  console.log('🔐 Setting up TH authentication...');

  await page.goto(baseURL || 'http://localhost:4401');

  // Check for actual TH credentials
  if (TH_ENVIRONMENT_DATA.secretKey && TH_ENVIRONMENT_DATA.userUid) {
    // Use localStorage injection with real credentials
    await page.evaluate((environmentData) => {
      Object.entries(environmentData).forEach(([key, value]) => {
        localStorage.setItem(key, String(value));
      });
    }, TH_ENVIRONMENT_DATA);

    await page.reload({ waitUntil: 'domcontentloaded' });

    // Verify authentication
    await page.waitForSelector('#site-head, .dashboard, [data-testid="dashboard"]', {
      state: 'visible',
      timeout: 15000,
    });

    const authData = await page.evaluate(() => {
      return {
        userUid: localStorage.getItem('userUid'),
        secretKey: localStorage.getItem('secretKey'),
        accountId: localStorage.getItem('accountId'),
      };
    });

    expect(authData.userUid).toBeTruthy();
    expect(authData.secretKey).toBeTruthy();
    expect(authData.accountId).toBeTruthy();

    console.log('✅ TH authentication successful');
  } else {
    console.log('⚠️  TH credentials not configured, skipping TH auth setup');
    console.log('Please update TH_ENVIRONMENT_DATA in e2e/fixtures/test-data.ts');
  }

  // Save the authenticated state
  await page.context().storageState({ path: path.join(authDir, 'th-user.json') });
});
