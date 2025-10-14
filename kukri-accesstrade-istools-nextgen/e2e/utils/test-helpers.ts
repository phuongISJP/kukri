import {expect, Page} from '@playwright/test';

/**
 * Common test helper utilities for E2E tests
 */

/**
 * Wait for success toast notification to appear
 */
export async function waitForSuccessToast(page: Page, message?: string) {
  const toast = page.locator('[data-testid="alert-dialog"]', { hasText: message || 'Success' });
  await expect(toast).toBeVisible({ timeout: 5000 });
  return toast;
}

/**
 * Wait for error toast notification to appear
 */
export async function waitForErrorToast(page: Page, message?: string) {
  const toast = page.locator('[data-testid="alert-dialog"]', { hasText: message || 'Error' });
  await expect(toast).toBeVisible({ timeout: 5000 });
  return toast;
}

/**
 * Close notification/toast
 */
export async function closeNotification(page: Page) {
  const closeButton = page.locator('[data-testid="alert-dialog"] button');
  if (await closeButton.isVisible()) {
    await closeButton.click();
  }
}

/**
 * Clear browser local storage
 */
export async function clearLocalStorage(page: Page) {
  await page.evaluate(() => {
    localStorage.clear();
  });
}

/**
 * Clear browser session storage
 */
export async function clearSessionStorage(page: Page) {
  await page.evaluate(() => {
    sessionStorage.clear();
  });
}

/**
 * Get value from local storage
 */
export async function getLocalStorageItem(page: Page, key: string): Promise<string | null> {
  return await page.evaluate((storageKey) => {
    return localStorage.getItem(storageKey);
  }, key);
}

/**
 * Set value in local storage
 */
export async function setLocalStorageItem(page: Page, key: string, value: string) {
  await page.evaluate(
    ({ storageKey, storageValue }) => {
      localStorage.setItem(storageKey, storageValue);
    },
    { storageKey: key, storageValue: value }
  );
}

/**
 * Wait for network to be idle
 */
export async function waitForNetworkIdle(page: Page, timeout: number = 5000) {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Wait for specific API call to complete
 */
export async function waitForApiCall(page: Page, urlPattern: string | RegExp) {
  return page.waitForResponse((response) => {
    const url = response.url();
    if (typeof urlPattern === 'string') {
      return url.includes(urlPattern);
    }
    return urlPattern.test(url);
  });
}

/**
 * Fill and submit a form
 */
export async function fillForm(page: Page, fields: Record<string, string | boolean>) {
  for (const [key, value] of Object.entries(fields)) {
    const input = page.locator(`[data-testid="${key}"]`);
    if (typeof value === 'boolean') {
      await input.setChecked(value);
    } else {
      await input.fill(value);
    }
  }
}

/**
 * Wait for loading spinner to disappear
 */
export async function waitForLoadingToFinish(page: Page) {
  const spinner = page.locator('[data-testid="loading-spinner"]');
  await expect(spinner).toBeHidden({ timeout: 10000 });
}

/**
 * Take a screenshot with a custom name
 */
export async function takeScreenshot(page: Page, name: string) {
  await page.screenshot({
    path: `test-results/screenshots/${name}-${Date.now()}.png`,
    fullPage: true,
  });
}

/**
 * Wait for specific element to be visible and stable
 */
export async function waitForElementStable(page: Page, selector: string) {
  const element = page.locator(selector);
  await expect(element).toBeVisible();
  await element.waitFor({ state: 'visible', timeout: 5000 });
  // Wait a bit more for animations to complete
  await page.waitForTimeout(300);
}

/**
 * Scroll element into view
 */
export async function scrollIntoView(page: Page, selector: string) {
  await page.locator(selector).scrollIntoViewIfNeeded();
}

/**
 * Click and wait for navigation
 */
export async function clickAndWaitForNavigation(page: Page, selector: string) {
  await page.click(selector);
  await page.waitForLoadState('networkidle');
}

/**
 * Fill date input (workaround for date pickers)
 */
export async function fillDateInput(page: Page, selector: string, date: string) {
  await page.locator(selector).fill(date);
  await page.keyboard.press('Enter');
}

/**
 * Select option from dropdown by text
 */
export async function selectByText(page: Page, selector: string, text: string) {
  await page.locator(selector).click();
  await page.locator(`text=${text}`).click();
}

/**
 * Get table row count
 */
export async function getTableRowCount(page: Page, tableSelector: string = 'table tbody tr') {
  return await page.locator(tableSelector).count();
}

/**
 * Get text content from all matching elements
 */
export async function getAllTextContent(page: Page, selector: string): Promise<string[]> {
  return await page.locator(selector).allTextContents();
}

/**
 * Check if element exists (without waiting)
 */
export async function elementExists(page: Page, selector: string): Promise<boolean> {
  return (await page.locator(selector).count()) > 0;
}

/**
 * Wait for URL to contain specific path
 */
export async function waitForUrlContains(page: Page, path: string) {
  await page.waitForURL((url) => url.pathname.includes(path), { timeout: 10000 });
}

/**
 * Reload page and wait for network idle
 */
export async function reloadPage(page: Page) {
  await page.reload({ waitUntil: 'networkidle' });
}

/**
 * Press keyboard combination
 */
export async function pressKeys(page: Page, ...keys: string[]) {
  for (const key of keys) {
    await page.keyboard.press(key);
  }
}

/**
 * Hover over element
 */
export async function hoverElement(page: Page, selector: string) {
  await page.locator(selector).hover();
}

/**
 * Get current page URL
 */
export async function getCurrentUrl(page: Page): Promise<string> {
  return page.url();
}

/**
 * Assert element has specific class
 */
export async function assertHasClass(page: Page, selector: string, className: string) {
  const element = page.locator(selector);
  await expect(element).toHaveClass(new RegExp(className));
}

/**
 * Generate random email
 */
export function generateRandomEmail(): string {
  return `test-${Date.now()}-${Math.random().toString(36).substring(7)}@accesstrade.vn`;
}

/**
 * Generate random campaign ID
 */
export function generateRandomCampaignId(): number {
  return Math.floor(Math.random() * 90000) + 10000;
}

/**
 * Generate random site IDs
 */
export function generateRandomSiteIds(count: number = 3): number[] {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 9000) + 1000);
}

/**
 * Format date for display comparison
 */
export function formatDateForComparison(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Wait for condition to be true
 */
export async function waitForCondition(
  condition: () => Promise<boolean>,
  timeout: number = 5000,
  interval: number = 100
): Promise<void> {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await new Promise(resolve => setTimeout(resolve, interval));
  }
  throw new Error(`Condition not met within ${timeout}ms`);
}
