import { test, expect } from '../fixtures/authenticated.fixture';
import { HomePage } from '../fixtures/pages/home.page';

/**
 * Home Page E2E Tests
 *
 * These tests verify the basic functionality of the home/landing page
 * following BDD principles and the SHOULD...WHEN pattern
 */
test.describe('Home Page - Basic Functionality', () => {
  let homePage: HomePage;

  test('SHOULD load the home page successfully WHEN authenticated user navigates to home', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    const isLoaded = await homePage.isPageLoaded();

    // then
    expect(isLoaded).toBeTruthy();
  });

  test('SHOULD display valid page title WHEN page loads', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    const title = await authenticatedPage.title();

    // then
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(0);
  });

  test('SHOULD display header menu WHEN page is loaded', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    const headerVisible = await homePage.isHeaderVisible();

    // then
    expect(headerVisible).toBeTruthy();
  });

  test('SHOULD initialize Angular app WHEN page is loaded', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    const isLoaded = await homePage.isPageLoaded();

    // then
    expect(isLoaded).toBeTruthy();
  });

  test('SHOULD load without critical console errors WHEN page initializes', async ({ authenticatedPage }) => {
    // given
    const consoleErrors: string[] = [];

    authenticatedPage.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    homePage = new HomePage(authenticatedPage);

    // when
    await authenticatedPage.waitForLoadState('domcontentloaded');
    await authenticatedPage.waitForTimeout(2000);

    // then
    const criticalErrors = consoleErrors.filter(error =>
      !error.includes('favicon.ico') &&
      !error.includes('polyfills')
    );

    expect(criticalErrors.length).toBe(0);
  });

  test('SHOULD have correct URL WHEN page loads', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    const url = homePage.getCurrentUrl();

    // then
    expect(url).toContain('localhost');
  });
});

test.describe('Home Page - Responsive Design', () => {
  let homePage: HomePage;

  test('SHOULD display correctly WHEN viewed on mobile viewport', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    await authenticatedPage.setViewportSize({ width: 375, height: 667 });
    await authenticatedPage.waitForTimeout(500);
    const isLoaded = await homePage.isPageLoaded();

    // then
    expect(isLoaded).toBeTruthy();
  });

  test('SHOULD display correctly WHEN viewed on tablet viewport', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    await authenticatedPage.setViewportSize({ width: 768, height: 1024 });
    await authenticatedPage.waitForTimeout(500);
    const isLoaded = await homePage.isPageLoaded();

    // then
    expect(isLoaded).toBeTruthy();
  });

  test('SHOULD display correctly WHEN viewed on desktop viewport', async ({ authenticatedPage }) => {
    // given
    homePage = new HomePage(authenticatedPage);

    // when
    await authenticatedPage.setViewportSize({ width: 1920, height: 1080 });
    await authenticatedPage.waitForTimeout(500);
    const isLoaded = await homePage.isPageLoaded();

    // then
    expect(isLoaded).toBeTruthy();
  });
});

test.describe('Home Page - Authentication', () => {
  test('SHOULD redirect to sign-in page WHEN user is not authenticated', async ({ page }) => {
    // given
    // Non-authenticated user (regular page fixture)

    // when
    await page.goto('/');
    await page.waitForURL('**/sign-in', { timeout: 10000 });

    // then
    const url = page.url();
    expect(url).toContain('sign-in');
  });
});
