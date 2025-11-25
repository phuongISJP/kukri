/**
 * Sign-Up Helper Utilities
 *
 * Provides helper functions for sign-up E2E tests
 */

import { Page } from '@playwright/test';

/**
 * Wait for sign-up to complete and check if redirected to dashboard
 */
export async function waitForSignUpRedirect(page: Page, timeout: number = 10000): Promise<boolean> {
  try {
    await page.waitForURL('**/dashboard', { timeout });
    return true;
  } catch {
    return false;
  }
}

/**
 * Check if page redirected to external registration (Indonesia)
 */
export async function isRedirectedToExternalRegistration(page: Page): Promise<boolean> {
  const url = page.url();
  return url.includes('/register') || url.includes('accesstrade.co.id');
}

/**
 * Generate unique test email
 */
export function generateTestEmail(prefix: string = 'test'): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `${prefix}_${timestamp}_${random}@example.com`;
}

/**
 * Check if page is still on sign-up
 */
export async function isOnSignUpPage(page: Page): Promise<boolean> {
  const url = page.url();
  return url.includes('/sign-up') || url.includes('#/sign-up');
}

/**
 * Extract validation error messages from page
 */
export async function getValidationErrors(page: Page): Promise<string[]> {
  const errorLocator = page.locator('.text-danger.text-right.xmedium');
  const count = await errorLocator.count();
  const errors: string[] = [];

  for (let i = 0; i < count; i++) {
    const text = await errorLocator.nth(i).textContent();
    if (text) {
      errors.push(text.trim());
    }
  }

  return errors;
}

/**
 * Check if submit button is disabled
 */
export async function isSubmitButtonDisabled(page: Page, tabId: string = 'tab-vertical-individual'): Promise<boolean> {
  const submitButton = page.locator(`#${tabId} button:has-text("Sign Up")`);
  return !(await submitButton.isEnabled());
}

/**
 * Get current country selection
 */
export async function getSelectedCountry(page: Page): Promise<string | null> {
  const checkedCountry = page.locator('input[name="country"]:checked');
  if (await checkedCountry.isVisible()) {
    return await checkedCountry.getAttribute('value');
  }
  return null;
}

/**
 * Wait for form to be ready (all fields visible)
 */
export async function waitForFormReady(page: Page, tabId: string = 'tab-vertical-individual'): Promise<void> {
  await page.locator(`#${tabId} form`).waitFor({ state: 'visible', timeout: 10000 });
  await page.locator(`#${tabId} input[name="email"]`).waitFor({ state: 'visible', timeout: 5000 });
  await page.locator(`#${tabId} input[name="password"]`).waitFor({ state: 'visible', timeout: 5000 });
}
