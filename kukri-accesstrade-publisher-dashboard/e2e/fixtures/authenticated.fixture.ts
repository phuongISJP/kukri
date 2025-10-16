import { Page, test as base } from '@playwright/test';
import { getEnvironmentData, LocalStorageData } from './test-data';

/**
 * Custom fixture that sets up authenticated context with localStorage
 */
export const test = base.extend<{
  authenticatedPage: Page;
}>({
  authenticatedPage: async ({ browser, baseURL }, use, testInfo) => {
    const projectName = testInfo.project.name;
    const environmentData = getEnvironmentData(projectName);

    const context = await browser.newContext({
      storageState: {
        cookies: [],
        origins: [
          {
            origin: baseURL || 'http://localhost:4301',
            localStorage: Object.entries(environmentData).map(([name, value]) => ({
              name,
              value: String(value),
            })),
          },
        ],
      },
    });

    const page = await context.newPage();
    await page.goto(baseURL || '/');

    // Wait for the dashboard to load by checking for a reliable element with retry logic
    let siteHeadFound = false;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await page.waitForSelector('#site-head', { state: 'visible', timeout: 15000 });
        siteHeadFound = true;
        break;
      } catch (error) {
        console.log(`Attempt ${attempt}: #site-head not found, retrying...`);
        if (attempt < 3) {
          await page.waitForTimeout(2000);
          await page.reload({ waitUntil: 'domcontentloaded' });
        }
      }
    }

    if (!siteHeadFound) {
      console.log('Warning: #site-head not found after 3 attempts, continuing anyway...');
    }

    await use(page);

    // The context will be closed automatically by Playwright
  },
});

export { expect } from '@playwright/test';



/**
 * Helper function to get all localStorage items
 */
export async function getLocalStorage(page: Page): Promise<Record<string, string>> {
  return await page.evaluate(() => {
    const items: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        items[key] = localStorage.getItem(key) || '';
      }
    }
    return items;
  });
}

/**
 * Helper function to verify localStorage is set correctly
 */
export async function verifyLocalStorage(
  page: Page,
  expectedData: Partial<LocalStorageData>
): Promise<boolean> {
  const actualData = await getLocalStorage(page);

  for (const [key, expectedValue] of Object.entries(expectedData)) {
    const actualValue = actualData[key];
    if (actualValue !== String(expectedValue)) {
      console.error(
        `LocalStorage mismatch for "${key}": expected "${expectedValue}", got "${actualValue}"`
      );
      return false;
    }
  }

  return true;
}
