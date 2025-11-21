/**
 * Wait Helpers for Playwright E2E Tests
 *
 * This module provides proper wait utilities to replace hardcoded waitForTimeout() calls.
 * Following Playwright best practices, these helpers use smart waiting strategies
 * instead of arbitrary timeouts.
 *
 * Usage:
 * ```typescript
 * import { waitForElement, waitForApiResponse, waitForNavigation } from '../utils/wait-helpers';
 *
 * await waitForElement(page, '.my-element');
 * await waitForApiResponse(page, '/api/users');
 * ```
 */

import { Page, Locator } from '@playwright/test';

/**
 * Wait for an element to be visible and ready for interaction
 */
export async function waitForElement(
  page: Page,
  selector: string,
  options: {
    state?: 'attached' | 'detached' | 'visible' | 'hidden';
    timeout?: number;
  } = {}
): Promise<Locator> {
  const { state = 'visible', timeout = 15000 } = options;

  await page.waitForSelector(selector, { state, timeout });
  const element = page.locator(selector);
  await element.scrollIntoViewIfNeeded();

  return element;
}

/**
 * Wait for multiple elements to be visible
 */
export async function waitForElements(
  page: Page,
  selectors: string[],
  timeout: number = 15000
): Promise<void> {
  await Promise.all(
    selectors.map(selector =>
      page.waitForSelector(selector, { state: 'visible', timeout })
    )
  );
}

/**
 * Wait for an API response matching a URL pattern
 */
export async function waitForApiResponse(
  page: Page,
  urlPattern: string | RegExp,
  timeout: number = 30000
): Promise<any> {
  const response = await page.waitForResponse(
    res => {
      const url = res.url();
      if (typeof urlPattern === 'string') {
        return url.includes(urlPattern);
      }
      return urlPattern.test(url);
    },
    { timeout }
  );

  return response.json();
}

/**
 * Wait for navigation to complete
 */
export async function waitForNavigation(
  page: Page,
  urlPattern?: string | RegExp,
  timeout: number = 30000
): Promise<void> {
  if (urlPattern) {
    await page.waitForURL(urlPattern, { timeout });
  } else {
    await page.waitForLoadState('domcontentloaded', { timeout });
  }
}

/**
 * Wait for a condition to be true with retry logic
 */
export async function waitForCondition(
  condition: () => Promise<boolean>,
  options: {
    timeout?: number;
    interval?: number;
    errorMessage?: string;
  } = {}
): Promise<void> {
  const { timeout = 10000, interval = 500, errorMessage = 'Condition not met within timeout' } = options;

  const startTime = Date.now();

  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await new Promise(resolve => setTimeout(resolve, interval));
  }

  throw new Error(errorMessage);
}

/**
 * Wait for element count to match expected value
 */
export async function waitForElementCount(
  page: Page,
  selector: string,
  expectedCount: number,
  timeout: number = 15000
): Promise<void> {
  await waitForCondition(
    async () => {
      const count = await page.locator(selector).count();
      return count === expectedCount;
    },
    {
      timeout,
      errorMessage: `Expected ${expectedCount} elements matching "${selector}", but count did not match within timeout`,
    }
  );
}

/**
 * Wait for text content to appear in an element
 */
export async function waitForTextContent(
  page: Page,
  selector: string,
  expectedText: string | RegExp,
  timeout: number = 15000
): Promise<void> {
  const locator = page.locator(selector);

  if (typeof expectedText === 'string') {
    await locator.getByText(expectedText).waitFor({ state: 'visible', timeout });
  } else {
    await waitForCondition(
      async () => {
        const text = await locator.textContent();
        return text ? expectedText.test(text) : false;
      },
      {
        timeout,
        errorMessage: `Expected text matching pattern not found in "${selector}" within timeout`,
      }
    );
  }
}

/**
 * Wait for an element to be hidden/removed
 */
export async function waitForElementToDisappear(
  page: Page,
  selector: string,
  timeout: number = 15000
): Promise<void> {
  await page.waitForSelector(selector, { state: 'hidden', timeout });
}

/**
 * Wait for loading indicator to disappear
 */
export async function waitForLoadingComplete(
  page: Page,
  loadingSelector: string = '.loading, .spinner, [data-loading="true"]',
  timeout: number = 30000
): Promise<void> {
  try {
    // First check if loading indicator exists
    const loadingExists = (await page.locator(loadingSelector).count()) > 0;

    if (loadingExists) {
      await waitForElementToDisappear(page, loadingSelector, timeout);
    }
  } catch (error) {
    // Loading indicator might not exist, which is fine
    console.log('No loading indicator found or already disappeared');
  }
}

/**
 * Wait for network to be idle
 */
export async function waitForNetworkIdle(
  page: Page,
  timeout: number = 30000
): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Wait for element to be enabled (not disabled)
 */
export async function waitForElementEnabled(
  page: Page,
  selector: string,
  timeout: number = 15000
): Promise<void> {
  const locator = page.locator(selector);
  await locator.waitFor({ state: 'visible', timeout });

  await waitForCondition(
    async () => {
      return await locator.isEnabled();
    },
    {
      timeout,
      errorMessage: `Element "${selector}" did not become enabled within timeout`,
    }
  );
}

/**
 * Wait for animation to complete
 * Useful when CSS transitions/animations might affect element state
 */
export async function waitForAnimationComplete(
  page: Page,
  selector: string,
  timeout: number = 5000
): Promise<void> {
  const locator = page.locator(selector);

  // Wait for element to be visible first
  await locator.waitFor({ state: 'visible', timeout });

  // Wait for animations to complete by checking bounding box stability
  let previousBox = await locator.boundingBox();
  await page.waitForTimeout(100); // Small delay to detect animation start

  await waitForCondition(
    async () => {
      const currentBox = await locator.boundingBox();
      const isStable =
        !!previousBox &&
        !!currentBox &&
        previousBox.x === currentBox.x &&
        previousBox.y === currentBox.y &&
        previousBox.width === currentBox.width &&
        previousBox.height === currentBox.height;

      previousBox = currentBox;
      return isStable;
    },
    {
      timeout,
      interval: 100,
      errorMessage: `Animation did not complete for "${selector}" within timeout`,
    }
  );
}

/**
 * Retry an operation with exponential backoff
 */
export async function retryOperation<T>(
  operation: () => Promise<T>,
  options: {
    maxAttempts?: number;
    baseDelay?: number;
    maxDelay?: number;
    operationName?: string;
  } = {}
): Promise<T> {
  const {
    maxAttempts = 3,
    baseDelay = 1000,
    maxDelay = 10000,
    operationName = 'operation',
  } = options;

  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      console.log(`${operationName} attempt ${attempt}/${maxAttempts} failed: ${String(error)}`);

      if (attempt < maxAttempts) {
        const delay = Math.min(baseDelay * Math.pow(2, attempt - 1), maxDelay);
        console.log(`Retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `${operationName} failed after ${maxAttempts} attempts. Last error: ${String(lastError)}`
  );
}

/**
 * Wait for a specific attribute value
 */
export async function waitForAttributeValue(
  page: Page,
  selector: string,
  attribute: string,
  expectedValue: string,
  timeout: number = 15000
): Promise<void> {
  await waitForCondition(
    async () => {
      const value = await page.locator(selector).getAttribute(attribute);
      return value === expectedValue;
    },
    {
      timeout,
      errorMessage: `Attribute "${attribute}" on "${selector}" did not match "${expectedValue}" within timeout`,
    }
  );
}
