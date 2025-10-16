import { Page } from '@playwright/test';

/**
 * Helper functions for E2E tests
 */

/**
 * Wait for a specific amount of time
 * @param ms - Milliseconds to wait
 */
export async function wait(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generate a random email address
 * @param prefix - Optional prefix for the email
 * @returns Random email address
 */
export function generateRandomEmail(prefix: string = 'test'): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `${prefix}_${timestamp}_${random}@example.com`;
}

/**
 * Generate a random string
 * @param length - Length of the string
 * @returns Random string
 */
export function generateRandomString(length: number = 10): string {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

/**
 * Get current date in YYYY-MM-DD format
 * @returns Current date string
 */
export function getCurrentDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Wait for API response
 * @param page - Playwright page object
 * @param urlPattern - URL pattern to wait for
 * @param timeout - Optional timeout in milliseconds
 */
export async function waitForApiResponse(
  page: Page,
  urlPattern: string | RegExp,
  timeout: number = 30000
): Promise<void> {
  await page.waitForResponse(
    response => {
      const url = response.url();
      const pattern = typeof urlPattern === 'string' ? new RegExp(urlPattern) : urlPattern;
      return pattern.test(url) && response.status() === 200;
    },
    { timeout }
  );
}

/**
 * Check if element exists on page
 * @param page - Playwright page object
 * @param selector - CSS selector
 * @returns Boolean indicating if element exists
 */
export async function elementExists(page: Page, selector: string): Promise<boolean> {
  try {
    await page.waitForSelector(selector, { timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Scroll to element
 * @param page - Playwright page object
 * @param selector - CSS selector
 */
export async function scrollToElement(page: Page, selector: string): Promise<void> {
  await page.locator(selector).scrollIntoViewIfNeeded();
}

/**
 * Clear local storage
 * @param page - Playwright page object
 */
export async function clearLocalStorage(page: Page): Promise<void> {
  await page.evaluate(() => localStorage.clear());
}

/**
 * Clear session storage
 * @param page - Playwright page object
 */
export async function clearSessionStorage(page: Page): Promise<void> {
  await page.evaluate(() => sessionStorage.clear());
}

/**
 * Get local storage item
 * @param page - Playwright page object
 * @param key - Storage key
 * @returns Storage value or null
 */
export async function getLocalStorageItem(page: Page, key: string): Promise<string | null> {
  return await page.evaluate((k) => localStorage.getItem(k), key);
}

/**
 * Set local storage item
 * @param page - Playwright page object
 * @param key - Storage key
 * @param value - Storage value
 */
export async function setLocalStorageItem(page: Page, key: string, value: string): Promise<void> {
  await page.evaluate(({ k, v }) => localStorage.setItem(k, v), { k: key, v: value });
}

/**
 * Set multiple localStorage items at once
 * @param page - Playwright page object
 * @param data - Object with key-value pairs to set in localStorage
 */
export async function setMultipleLocalStorageItems(
  page: Page,
  data: Record<string, string | number>
): Promise<void> {
  await page.evaluate((storageData) => {
    Object.entries(storageData).forEach(([key, value]) => {
      localStorage.setItem(key, String(value));
    });
  }, data);
}

/**
 * Setup authenticated environment with localStorage
 * @param page - Playwright page object
 * @param environmentData - Environment configuration data
 */
export async function setupAuthenticatedEnvironment(
  page: Page,
  environmentData: Record<string, string | number>
): Promise<void> {
  // Navigate to the app first
  await page.goto('/');

  // Set localStorage
  await setMultipleLocalStorageItems(page, environmentData);

  // Reload to apply localStorage
  await page.reload();

  // Wait for page to be ready
  await page.waitForLoadState('networkidle');
}

/**
 * Verify localStorage contains expected values
 * @param page - Playwright page object
 * @param expectedData - Expected key-value pairs
 * @returns Boolean indicating if all values match
 */
export async function verifyLocalStorageContains(
  page: Page,
  expectedData: Record<string, string | number>
): Promise<boolean> {
  const result = await page.evaluate((expected) => {
    for (const [key, value] of Object.entries(expected)) {
      const actualValue = localStorage.getItem(key);
      if (actualValue !== String(value)) {
        return false;
      }
    }
    return true;
  }, expectedData);

  return result;
}
