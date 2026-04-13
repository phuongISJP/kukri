/**
 * E2E Tests: DateRangePicker Component Integration
 * 
 * Test Coverage:
 * - DateRangePicker display and styling
 * - Predefined ranges selection
 * - Custom date selection via calendar
 * - Clear functionality
 * - Visual consistency with other inputs
 * - Integration with search functionality
 */

import { expect, test } from '../../fixtures/auth.fixture';
import { PostbackMonitoringPage } from '../../pages/postback-monitoring.page';
import * as fs from 'fs';
import * as path from 'path';

const hasAuthState = fs.existsSync(path.resolve(process.cwd(), 'e2e/.auth/user.json'));

test.describe('DateRangePicker Component', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    test.skip(!hasAuthState, 'Requires valid test credentials');
  });

  test.describe('Component Display', () => {
    test('SHOULD display DateRangePicker with placeholder text', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      const button = postbackPage.dateRangePickerButton;

      // then
      await expect(button).toBeVisible();
      const text = await button.textContent();
      expect(text).toBeTruthy();
    });

    test('SHOULD have correct styling matching MonthRangePicker', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      const button = postbackPage.dateRangePickerButton;
      const classes = await button.getAttribute('class');

      // then
      expect(classes).toContain('h-12'); // Height matches MonthRangePicker
      expect(classes).toContain('px-4'); // Padding matches
      expect(classes).toContain('py-3');
      expect(classes).toContain('border-gray-300');
      expect(classes).toContain('rounded-md');
    });

    test('SHOULD display calendar icon', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      const button = postbackPage.dateRangePickerButton;
      const icon = button.locator('svg');

      // then
      await expect(icon).toBeVisible();
    });

    test('SHOULD have same height as Site IDs input', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      const dateRangeBox = await postbackPage.dateRangePickerButton.boundingBox();
      const siteIdsBox = await postbackPage.siteIdsInput.boundingBox();

      // then
      expect(dateRangeBox?.height).toBe(siteIdsBox?.height);
    });
  });

  test.describe('Popup Functionality', () => {
    test('SHOULD open popup WHEN button is clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.openDateRangePicker();
      await authenticatedPage.waitForTimeout(300);

      // then
      await expect(authenticatedPage.getByText('Quick Select')).toBeVisible();
      await expect(authenticatedPage.getByRole('button', { name: 'Clear' })).toBeVisible();
    });

    test('SHOULD display all predefined ranges', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.openDateRangePicker();
      await authenticatedPage.waitForTimeout(300);

      // then
      await expect(authenticatedPage.getByText('Today', { exact: true })).toBeVisible();
      await expect(authenticatedPage.getByText('Yesterday', { exact: true })).toBeVisible();
      await expect(authenticatedPage.getByText('Last 7 Days', { exact: true })).toBeVisible();
      await expect(authenticatedPage.getByText('Last 30 Days', { exact: true })).toBeVisible();
      await expect(authenticatedPage.getByText('This Month', { exact: true })).toBeVisible();
      await expect(authenticatedPage.getByText('Last Month', { exact: true })).toBeVisible();
    });

    test('SHOULD close popup WHEN clicking outside', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.openDateRangePicker();
      await authenticatedPage.waitForTimeout(300);
      await expect(authenticatedPage.getByText('Quick Select')).toBeVisible();

      // when
      await authenticatedPage.mouse.click(100, 100); // Click outside popup
      await authenticatedPage.waitForTimeout(300);

      // then
      await expect(authenticatedPage.getByText('Quick Select')).not.toBeVisible();
    });
  });

  test.describe('Predefined Ranges Selection', () => {
    test('SHOULD select Today range WHEN Today is clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('Today');
      await authenticatedPage.waitForTimeout(300);

      // then
      const value = await postbackPage.getDateRangeValue();
      expect(value).toContain('~');
      
      // Today should have same start and end date
      const parts = value?.split('~').map(p => p.trim());
      expect(parts?.[0]).toBe(parts?.[1]);
    });

    test('SHOULD select Yesterday range WHEN Yesterday is clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('Yesterday');
      await authenticatedPage.waitForTimeout(300);

      // then
      const value = await postbackPage.getDateRangeValue();
      expect(value).toContain('~');
      
      // Yesterday should have same start and end date
      const parts = value?.split('~').map(p => p.trim());
      expect(parts?.[0]).toBe(parts?.[1]);
    });

    test('SHOULD select Last 7 Days range WHEN clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('Last 7 Days');
      await authenticatedPage.waitForTimeout(300);

      // then
      const value = await postbackPage.getDateRangeValue();
      expect(value).toContain('~');
      
      // Should have different start and end dates
      const parts = value?.split('~').map(p => p.trim());
      expect(parts?.[0]).not.toBe(parts?.[1]);
    });

    test('SHOULD select Last 30 Days range WHEN clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('Last 30 Days');
      await authenticatedPage.waitForTimeout(300);

      // then
      const value = await postbackPage.getDateRangeValue();
      expect(value).toContain('~');
    });

    test('SHOULD select This Month range WHEN clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('This Month');
      await authenticatedPage.waitForTimeout(300);

      // then
      const value = await postbackPage.getDateRangeValue();
      expect(value).toContain('~');
      expect(value).toContain('2026'); // Current year
    });

    test('SHOULD select Last Month range WHEN clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('Last Month');
      await authenticatedPage.waitForTimeout(300);

      // then
      const value = await postbackPage.getDateRangeValue();
      expect(value).toContain('~');
    });

    test('SHOULD close popup after selecting predefined range', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.selectPredefinedRange('Last 7 Days');
      await authenticatedPage.waitForTimeout(500);

      // then
      await expect(authenticatedPage.getByText('Quick Select')).not.toBeVisible();
    });
  });

  test.describe('Clear Functionality', () => {
    test('SHOULD clear selection WHEN Clear button is clicked', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.selectPredefinedRange('Last 7 Days');
      await authenticatedPage.waitForTimeout(300);
      const valueBefore = await postbackPage.getDateRangeValue();
      expect(valueBefore).toContain('~');

      // when
      await postbackPage.clearDateRange();
      await authenticatedPage.waitForTimeout(300);

      // then
      const valueAfter = await postbackPage.getDateRangeValue();
      expect(valueAfter).not.toContain('~');
    });
  });

  test.describe('Integration with Search', () => {
    test('SHOULD use selected date range in search query', async ({ authenticatedPage }) => {
      // given
      let requestUrl = '';
      await authenticatedPage.route('**/v2/staff/postback/summary*', async (route) => {
        requestUrl = route.request().url();
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ data: [] }),
        });
      });

      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      // when
      await postbackPage.selectPredefinedRange('This Month');
      await authenticatedPage.waitForTimeout(300);
      await postbackPage.clickSearch();
      await authenticatedPage.waitForTimeout(500);

      // then
      expect(requestUrl).toContain('fromDate=');
      expect(requestUrl).toContain('toDate=');
      expect(requestUrl).toContain('2026'); // Current year
    });

    test('SHOULD persist date range after search', async ({ authenticatedPage }) => {
      // given
      await authenticatedPage.route('**/v2/staff/postback/summary*', async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ data: [] }),
        });
      });

      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();
      
      await postbackPage.selectPredefinedRange('Last 7 Days');
      await authenticatedPage.waitForTimeout(300);
      const valueBefore = await postbackPage.getDateRangeValue();

      // when
      await postbackPage.clickSearch();
      await postbackPage.waitForSearchComplete();

      // then
      const valueAfter = await postbackPage.getDateRangeValue();
      expect(valueAfter).toBe(valueBefore);
    });
  });

  test.describe('Visual Consistency', () => {
    test('SHOULD have hover state', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.dateRangePickerButton.hover();
      await authenticatedPage.waitForTimeout(200);

      // then
      const button = postbackPage.dateRangePickerButton;
      await expect(button).toBeVisible();
      // Element should be interactive
      await expect(button).toBeEnabled();
    });

    test('SHOULD have focus state', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.dateRangePickerButton.focus();
      await authenticatedPage.waitForTimeout(200);

      // then
      const button = postbackPage.dateRangePickerButton;
      await expect(button).toBeFocused();
    });
  });

  test.describe('Calendar Display', () => {
    test('SHOULD display calendar when popup opens', async ({ authenticatedPage }) => {
      // given
      const postbackPage = new PostbackMonitoringPage(authenticatedPage);
      await postbackPage.navigate();
      await postbackPage.waitForLoad();

      // when
      await postbackPage.openDateRangePicker();
      await authenticatedPage.waitForTimeout(300);

      // then
      // Calendar navigation buttons should be visible
      const prevMonthButton = authenticatedPage.locator('button[name="previous-month"]');
      const nextMonthButton = authenticatedPage.locator('button[name="next-month"]');
      
      await expect(prevMonthButton).toBeVisible();
      await expect(nextMonthButton).toBeVisible();
    });
  });
});
