import { Page, test as base } from '@playwright/test';
import { getEnvironmentData, LocalStorageData } from './test-data/environment.data';

/**
 * Custom fixture that sets up authenticated context with localStorage
 */
export const test = base.extend<{
  authenticatedPage: Page;
}>({
  authenticatedPage: async ({ browser, baseURL }, use, testInfo) => {
    const projectName = testInfo.project.name;
    console.log(`[${projectName}] Setting up authenticated page for test: ${testInfo.title}`);

    const environmentData = getEnvironmentData(projectName);

    // Log environment data (without sensitive values)
    const envKeys = Object.keys(environmentData);
    console.log(`[${projectName}] Environment data keys: ${envKeys.join(', ')}`);
    console.log(`[${projectName}] Has secretKey: ${!!environmentData.secretKey}, Has userUid: ${!!environmentData.userUid}`);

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

    // Add console log listener for debugging
    page.on('console', msg => {
      if (msg.type() === 'error') {
        console.log(`[${projectName}] Browser console error:`, msg.text());
      }
    });

    // Add page error listener
    page.on('pageerror', error => {
      console.log(`[${projectName}] Page error:`, error.message);
    });

    // Disable animations to prevent flaky tests
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
      `
    }).catch(() => {});

    console.log(`[${projectName}] Navigating to ${baseURL || '/'}`);
    const startTime = Date.now();

    try {
      await page.goto(baseURL || '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
      console.log(`[${projectName}] Page loaded in ${Date.now() - startTime}ms`);
    } catch (error) {
      console.error(`[${projectName}] Failed to load page:`, error);
      throw error;
    }

    // Check current URL to detect redirects
    const currentUrl = page.url();
    console.log(`[${projectName}] Current URL: ${currentUrl}`);

    if (currentUrl.includes('sign-in')) {
      console.error(`[${projectName}] ERROR: Redirected to sign-in page! Authentication failed.`);

      // Verify localStorage was set
      const actualLocalStorage = await page.evaluate(() => {
        const items: Record<string, string> = {};
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key) items[key] = localStorage.getItem(key) || '';
        }
        return items;
      });
      console.log(`[${projectName}] Actual localStorage keys:`, Object.keys(actualLocalStorage).join(', '));
    }

    // Wait for network to settle
    await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {
      console.log(`[${projectName}] Network idle timeout, continuing...`);
    });

    // Wait for Angular to stabilize
    await page.evaluate(() => {
      return new Promise<void>((resolve) => {
        const checkAngular = () => {
          if (typeof (window as any).getAllAngularTestabilities === 'function') {
            const testabilities = (window as any).getAllAngularTestabilities();
            if (testabilities && testabilities.length > 0) {
              testabilities[0].whenStable(() => resolve());
            } else {
              setTimeout(() => resolve(), 1000);
            }
          } else {
            setTimeout(() => resolve(), 1000);
          }
        };
        checkAngular();
      });
    }).catch(() => {
      console.log(`[${projectName}] Angular stability check skipped`);
    });

    // Wait for the dashboard to load by checking for a reliable element with retry logic
    let siteHeadFound = false;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        console.log(`[${projectName}] Attempt ${attempt}: Waiting for #site-head...`);
        await page.waitForSelector('#site-head', { state: 'visible', timeout: 20000 });
        siteHeadFound = true;
        console.log(`[${projectName}] #site-head found on attempt ${attempt}`);
        break;
      } catch (error) {
        console.log(`[${projectName}] Attempt ${attempt}: #site-head not found`);
        if (attempt < 3) {
          await page.waitForTimeout(2000);
          console.log(`[${projectName}] Reloading page...`);
          await page.reload({ waitUntil: 'domcontentloaded', timeout: 60000 }).catch((err) => {
            console.error(`[${projectName}] Reload failed:`, err.message);
          });
        }
      }
    }

    if (!siteHeadFound) {
      console.warn(`[${projectName}] WARNING: #site-head not found after 3 attempts, continuing anyway...`);
      console.log(`[${projectName}] Current URL: ${page.url()}`);
    } else {
      console.log(`[${projectName}] Authenticated page ready for test`);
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
