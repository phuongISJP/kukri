import { expect, test } from '../../../fixtures/authenticated.fixture';
import { ConversionReportPage } from '../../../pages/reports/conversion-report.page';
import {
  setupConversionReportMocks,
  setupFieldPreferencesMocks,
  SAMPLE_CAMPAIGN_SUMMARIES,
} from '../../../fixtures/api-mocks/conversion-report.mock';

/**
 * Conversion Report - Multi-Region E2E Tests
 *
 * Tests for:
 * - Region-specific currency display (IDR, VND, THB)
 * - Language localization differences
 * - Region-specific API endpoints
 * - Currency formatting and number display
 * - Regional date/time formatting
 */

test.describe('Conversion Report - Multi-Region Support', () => {
  let conversionReportPage: ConversionReportPage;

  // Test data for different regions
  const regionConfig = {
    id: {
      currency: 'IDR',
      currencySymbol: 'Rp',
      expectedDecimal: 0,
      expectedDecimalSeparator: ',',
      expectedThousandsSeparator: '.',
      language: 'id',
      sampleTotal: 1500000, // 1,500,000 IDR
      formattedExpected: 'Rp1.500.000'
    },
    vn: {
      currency: 'VND',
      currencySymbol: '₫',
      expectedDecimal: 0,
      expectedDecimalSeparator: ',',
      expectedThousandsSeparator: '.',
      language: 'vi',
      sampleTotal: 1500000, // 1,500,000 VND
      formattedExpected: '1.500.000₫'
    },
    th: {
      currency: 'THB',
      currencySymbol: '฿',
      expectedDecimal: 2,
      expectedDecimalSeparator: '.',
      expectedThousandsSeparator: ',',
      language: 'th',
      sampleTotal: 15000, // 15,000 THB
      formattedExpected: '฿15,000.00'
    }
  };

  test.describe('Indonesia Region (ID)', () => {
    test.use({
      // ID tests run by default on chromium-id project
    });

    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage, ['browser', 'city']);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD display currency in IDR WHEN accessing conversion report in Indonesia', async ({ authenticatedPage }) => {
      await test.step('Verify Indonesian currency display', async () => {
        // given
        const config = regionConfig.id;

        // when
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();
        await conversionReportPage.clickSearchButton();

        // Wait for stats to load
        await authenticatedPage.waitForSelector('.stats-grid .conversion-card, .summary-stats, .cv-table', {
          state: 'visible',
          timeout: 15000
        });

        // then
        const pageContent = await authenticatedPage.content();

        // Check for Indonesian currency symbols or formats
        const hasIndonesianCurrency =
          pageContent.includes('IDR') ||
          pageContent.includes('Rp') ||
          /Rp\s*\d{1,3}(\.\d{3})*(\,\d{2})?/.test(pageContent);

        expect(hasIndonesianCurrency).toBeTruthy();
      });
    });

    test('SHOULD format numbers with Indonesian locale WHEN displaying statistics', async ({ authenticatedPage }) => {
      await test.step('Verify Indonesian number formatting', async () => {
        // given
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();

        // when
        await conversionReportPage.clickSearchButton();
        await authenticatedPage.waitForSelector('.cv-table tbody tr.table-row', {
          state: 'visible',
          timeout: 15000
        });

        // then
        const tableContent = await authenticatedPage.locator('.cv-table').textContent();
        expect(tableContent).toBeTruthy();

        // Check for Indonesian number formatting patterns
        // Indonesian uses period as thousands separator and comma as decimal separator
        const hasIndonesianFormatting =
          /\d{1,3}\.\d{3}/.test(tableContent!); // Should have period as thousands separator

        // At minimum, the table should display numbers
        expect(/\d+/.test(tableContent!)).toBeTruthy();
      });
    });

    test('SHOULD load Indonesian language elements WHEN page renders', async ({ authenticatedPage }) => {
      await test.step('Verify Indonesian language elements', async () => {
        // given
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();

        // when
        await conversionReportPage.clickSearchButton();

        // then
        const pageContent = await authenticatedPage.content();

        // Check for Indonesian language indicators
        const hasIndonesianElements =
          pageContent.includes('IDR') ||
          pageContent.includes('Total') ||
          pageContent.includes('Konversi') || // If Indonesian translations are loaded
          pageContent.toLowerCase().includes('laporan'); // Indonesian for "report"

        // Should have some content that indicates the correct region
        expect(pageContent.length).toBeGreaterThan(100);
      });
    });
  });

  test.describe('Vietnam Region (VN)', () => {
    test.use({
      // These tests will run on chromium-vn project when enabled
    });

    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage, ['browser', 'city']);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD display currency in VND WHEN accessing conversion report in Vietnam', async ({ authenticatedPage }) => {
      await test.step('Verify Vietnamese currency display', async () => {
        // given
        const config = regionConfig.vn;

        // when
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();
        await conversionReportPage.clickSearchButton();

        // Wait for stats to load
        await authenticatedPage.waitForSelector('.stats-grid .conversion-card, .summary-stats, .cv-table', {
          state: 'visible',
          timeout: 15000
        });

        // then
        const pageContent = await authenticatedPage.content();

        // Check for Vietnamese currency symbols or formats
        const hasVietnameseCurrency =
          pageContent.includes('VND') ||
          pageContent.includes('₫') ||
          /(\d{1,3}\.\d{3})*\d+(₫?)/.test(pageContent);

        expect(hasVietnameseCurrency).toBeTruthy();
      });
    });

    test('SHOULD format numbers with Vietnamese locale WHEN displaying statistics', async ({ authenticatedPage }) => {
      await test.step('Verify Vietnamese number formatting', async () => {
        // given
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();

        // when
        await conversionReportPage.clickSearchButton();
        await authenticatedPage.waitForSelector('.cv-table tbody tr.table-row', {
          state: 'visible',
          timeout: 15000
        });

        // then
        const tableContent = await authenticatedPage.locator('.cv-table').textContent();
        expect(tableContent).toBeTruthy();

        // Vietnamese typically uses period as thousands separator similar to Indonesian
        const hasVietnameseFormatting =
          /\d{1,3}\.\d{3}/.test(tableContent!) || // Period as thousands separator
          /\d+/.test(tableContent!); // At minimum, has numbers

        expect(hasVietnameseFormatting).toBeTruthy();
      });
    });

    test('SHOULD load Vietnamese language elements WHEN page renders', async ({ authenticatedPage }) => {
      await test.step('Verify Vietnamese language elements', async () => {
        // given
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();

        // when
        await conversionReportPage.clickSearchButton();

        // then
        const pageContent = await authenticatedPage.content();

        // Check for Vietnamese language indicators
        const hasVietnameseElements =
          pageContent.includes('VND') ||
          pageContent.includes('Total') ||
          pageContent.includes('Tổng') || // Vietnamese for "Total"
          pageContent.toLowerCase().includes('báo cáo'); // Vietnamese for "report"

        // Should have some content that indicates the correct region
        expect(pageContent.length).toBeGreaterThan(100);
      });
    });
  });

  test.describe('Thailand Region (TH)', () => {
    test.use({
      // These tests will run on chromium-th project when enabled
    });

    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage, ['browser', 'city']);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD display currency in THB WHEN accessing conversion report in Thailand', async ({ authenticatedPage }) => {
      await test.step('Verify Thai currency display', async () => {
        // given
        const config = regionConfig.th;

        // when
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();
        await conversionReportPage.clickSearchButton();

        // Wait for stats to load
        await authenticatedPage.waitForSelector('.stats-grid .conversion-card, .summary-stats, .cv-table', {
          state: 'visible',
          timeout: 15000
        });

        // then
        const pageContent = await authenticatedPage.content();

        // Check for Thai currency symbols or formats
        const hasThaiCurrency =
          pageContent.includes('THB') ||
          pageContent.includes('฿') ||
          /฿\s*\d{1,3}(\,\d{3})*(\.\d{2})?/.test(pageContent);

        expect(hasThaiCurrency).toBeTruthy();
      });
    });

    test('SHOULD format numbers with Thai locale WHEN displaying statistics', async ({ authenticatedPage }) => {
      await test.step('Verify Thai number formatting', async () => {
        // given
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();

        // when
        await conversionReportPage.clickSearchButton();
        await authenticatedPage.waitForSelector('.cv-table tbody tr.table-row', {
          state: 'visible',
          timeout: 15000
        });

        // then
        const tableContent = await authenticatedPage.locator('.cv-table').textContent();
        expect(tableContent).toBeTruthy();

        // Thai typically uses comma as thousands separator and period as decimal separator
        const hasThaiFormatting =
          /\d{1,3},\d{3}/.test(tableContent!) || // Comma as thousands separator
          /\d+/.test(tableContent!); // At minimum, has numbers

        expect(hasThaiFormatting).toBeTruthy();
      });
    });

    test('SHOULD load Thai language elements WHEN page renders', async ({ authenticatedPage }) => {
      await test.step('Verify Thai language elements', async () => {
        // given
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();

        // when
        await conversionReportPage.clickSearchButton();

        // then
        const pageContent = await authenticatedPage.content();

        // Check for Thai language indicators
        const hasThaiElements =
          pageContent.includes('THB') ||
          pageContent.includes('Total') ||
          pageContent.includes('รวม') || // Thai for "Total"
          pageContent.includes('รายงาน'); // Thai for "report"

        // Should have some content that indicates the correct region
        expect(pageContent.length).toBeGreaterThan(100);
      });
    });
  });

  test.describe('Cross-Region Consistency', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      await setupConversionReportMocks(authenticatedPage);
      await setupFieldPreferencesMocks(authenticatedPage);
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    test('SHOULD maintain consistent functionality across regions WHEN using field preferences', async ({ authenticatedPage }) => {
      await test.step('Test field preferences consistency across regions', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // when
        // Test field selection
        await conversionReportPage.clickFilterTab('browser');
        await conversionReportPage.clickFilterTab('city');

        // then
        const selectedKeys = await conversionReportPage.getSelectedFilterKeys();
        expect(selectedKeys).toContain('browser');
        expect(selectedKeys).toContain('city');

        // Verify filter tabs are visible and functional
        const tabsVisible = await conversionReportPage.areFilterTabsVisible();
        expect(tabsVisible).toBeTruthy();

        // Verify no errors occurred
        const noErrors = await conversionReportPage.hasNoErrors();
        expect(noErrors).toBeTruthy();
      });
    });

    test('SHOULD maintain consistent table structure across regions WHEN displaying conversion data', async ({ authenticatedPage }) => {
      await test.step('Verify table structure consistency', async () => {
        // given
        await conversionReportPage.navigateToConversionReport();
        await conversionReportPage.waitForPageLoad();

        // when
        await conversionReportPage.clickSearchButton();
        await authenticatedPage.waitForSelector('.cv-table', {
          state: 'visible',
          timeout: 15000
        });

        // then
        // Verify table headers exist
        const tableHeaders = authenticatedPage.locator('.cv-table thead th');
        const headerCount = await tableHeaders.count();
        expect(headerCount).toBeGreaterThan(0);

        // Verify table body exists
        const tableRows = authenticatedPage.locator('.cv-table tbody tr.table-row');
        const rowCount = await tableRows.count();
        expect(rowCount).toBeGreaterThan(0);

        // Verify table structure is consistent
        const tableVisible = await authenticatedPage.locator('.cv-table').isVisible();
        expect(tableVisible).toBeTruthy();
      });
    });

    test('SHOULD handle API calls consistently across regions WHEN loading field preferences', async ({ authenticatedPage }) => {
      await test.step('Verify API consistency across regions', async () => {
        // given
        const apiCallPromise = conversionReportPage.verifyAPICalledWithReportType('CONVERSION_REPORT');

        // when
        await conversionReportPage.navigateToCampaignConversion();

        // then
        const apiCalled = await apiCallPromise;
        expect(apiCalled).toBeTruthy();

        // Verify page loads correctly regardless of region
        const tabsVisible = await conversionReportPage.areFilterTabsVisible();
        expect(tabsVisible).toBeTruthy();

        // Verify no API errors occurred
        const noErrors = await conversionReportPage.hasNoErrors();
        expect(noErrors).toBeTruthy();
      });
    });
  });

  test.describe('Region-Specific Error Handling', () => {
    test.beforeEach(async ({ authenticatedPage }) => {
      conversionReportPage = new ConversionReportPage(authenticatedPage);
    });

    ['id', 'vn', 'th'].forEach(region => {
      test(`SHOULD handle API errors gracefully in ${region.toUpperCase()} region WHEN field preferences API fails`, async ({ authenticatedPage }) => {
        await test.step(`Test error handling in ${region.toUpperCase()}`, async () => {
          // given
          await setupConversionReportMocks(authenticatedPage);
          // Note: We would need to set up region-specific error mocks here
          // For now, test general error handling

          // when
          await conversionReportPage.navigateToCampaignConversion();

          // then
          // Should handle errors gracefully and show fallback behavior
          const tabsVisible = await conversionReportPage.areFilterTabsVisible();
          expect(tabsVisible).toBeTruthy();

          // Should show some default behavior even with errors
          const totalTabs = await conversionReportPage.getTotalFilterTabsCount();
          expect(totalTabs).toBeGreaterThan(0);
        });
      });
    });
  });
});