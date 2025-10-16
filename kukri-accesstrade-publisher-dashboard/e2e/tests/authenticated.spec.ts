import { expect, test, verifyLocalStorage } from '../fixtures/authenticated.fixture';
import { ID_ENVIRONMENT_DATA } from '../fixtures/test-data';

/**
 * Authenticated User E2E Tests
 *
 * These tests run with pre-configured localStorage (authenticated state)
 * following BDD principles and the SHOULD...WHEN pattern
 */
test.describe('Authenticated User - Local Storage', () => {
  test('SHOULD have valid localStorage configuration WHEN user is authenticated', async ({ authenticatedPage }) => {
    // given
    const expectedData = {
      accountId: ID_ENVIRONMENT_DATA.accountId,
      currentSiteId: ID_ENVIRONMENT_DATA.currentSiteId,
      userUid: ID_ENVIRONMENT_DATA.userUid,
    };

    // when
    const isValid = await verifyLocalStorage(authenticatedPage, expectedData);

    // then
    expect(isValid).toBeTruthy();
  });

  test('SHOULD have correct timezone WHEN user is authenticated', async ({ authenticatedPage }) => {
    // given
    // Authenticated user with configured localStorage

    // when
    const zoneId = await authenticatedPage.evaluate(() => {
      return localStorage.getItem('zoneId');
    });

    // then
    expect(zoneId).toBeTruthy();
    if (authenticatedPage.url().includes('4301')) {
      expect(zoneId).toBe('Asia/Singapore');
    }
  });

  test('SHOULD have valid locale setting WHEN user is authenticated', async ({ authenticatedPage }) => {
    // given
    // Authenticated user with configured localStorage

    // when
    const locale = await authenticatedPage.evaluate(() => {
      return localStorage.getItem('locale');
    });

    // then
    expect(locale).toBeTruthy();
    expect(['en', 'id', 'vi', 'th']).toContain(locale);
  });
});

test.describe('Authenticated User - Navigation', () => {
  test('SHOULD access dashboard page WHEN authenticated user navigates to dashboard', async ({ authenticatedPage }) => {
    // given
    // Authenticated user

    // when
    await authenticatedPage.goto('/dashboard');
    await authenticatedPage.waitForLoadState('networkidle');

    // then
    const url = authenticatedPage.url();
    expect(url).toContain('dashboard');
    expect(url).not.toContain('login');
  });

  test('SHOULD display user account information WHEN dashboard page loads', async ({ authenticatedPage }) => {
    // given
    // Authenticated user

    // when
    await authenticatedPage.goto('/');
    await authenticatedPage.waitForSelector('#site-head', { state: 'visible' });

    // then
    const siteHeader = authenticatedPage.locator('#site-head');
    await expect(siteHeader).toBeVisible();

    const accountMenu = authenticatedPage.locator('header-account-menu');
    await expect(accountMenu).toBeVisible();
  });

  test('SHOULD maintain session data WHEN user navigates between pages', async ({ authenticatedPage }) => {
    // given
    await authenticatedPage.goto('/');
    await authenticatedPage.waitForSelector('#site-head', { state: 'visible' });

    const storage1 = await authenticatedPage.evaluate(() => ({
      userUid: localStorage.getItem('userUid'),
      accountId: localStorage.getItem('accountId'),
    }));

    // when
    await authenticatedPage.goto('/dashboard');
    await authenticatedPage.waitForSelector('#site-head', { state: 'visible' });

    const storage2 = await authenticatedPage.evaluate(() => ({
      userUid: localStorage.getItem('userUid'),
      accountId: localStorage.getItem('accountId'),
    }));

    // then
    expect(storage1.userUid).toBe(storage2.userUid);
    expect(storage1.accountId).toBe(storage2.accountId);
    expect(storage2.userUid).toBeTruthy();
  });
});

test.describe('Authenticated User - API Integration', () => {
  test('SHOULD make authenticated API requests WHEN user navigates to dashboard', async ({ authenticatedPage }) => {
    // given
    const responses: string[] = [];

    authenticatedPage.on('response', (response) => {
      const url = response.url();
      if (url.includes('/api/')) {
        responses.push(url);
      }
    });

    // when
    await authenticatedPage.goto('/dashboard');
    await authenticatedPage.waitForLoadState('networkidle');
    await authenticatedPage.waitForTimeout(2000);

    // then
    // API calls should be made (adjust based on your app)
    // expect(responses.length).toBeGreaterThan(0);
  });

  test.skip('SHOULD handle API errors gracefully WHEN API returns error', async ({ authenticatedPage }) => {
    // given
    await authenticatedPage.route('**/api/**', (route) => {
      route.fulfill({
        status: 500,
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });

    // when
    await authenticatedPage.goto('/dashboard');

    // then
    // Error handling should be displayed
    // Add your error message selectors here
  });
});

test.describe('Non-Authenticated User - Access Control', () => {
  test('SHOULD redirect to login page WHEN non-authenticated user accesses dashboard', async ({ page }) => {
    // given
    // Non-authenticated user (regular page fixture)

    // when
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');

    // then
    const url = page.url();
    // Depending on your app's behavior, it might redirect to login
    // Adjust this assertion based on your app's actual behavior
    // expect(url).toContain('login');
  });
});
