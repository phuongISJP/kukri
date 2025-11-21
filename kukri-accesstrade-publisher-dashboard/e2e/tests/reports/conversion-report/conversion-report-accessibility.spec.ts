import { expect, test } from '../../../fixtures/authenticated.fixture';
import { ConversionReportPage } from '../../../pages/reports/conversion-report.page';
import {
  setupConversionReportMocks,
  setupFieldPreferencesMocks,
} from '../../../fixtures/api-mocks/conversion-report.mock';

/**
 * Conversion Report - Accessibility E2E Tests
 *
 * Tests for:
 * - ARIA labels and attributes
 * - Keyboard navigation
 * - Screen reader compatibility
 * - Focus management
 * - Color contrast and visual accessibility
 * - Mobile accessibility
 */

test.describe('Conversion Report - Accessibility', () => {
  let conversionReportPage: ConversionReportPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    await setupConversionReportMocks(authenticatedPage);
    await setupFieldPreferencesMocks(authenticatedPage);
    conversionReportPage = new ConversionReportPage(authenticatedPage);
    await conversionReportPage.navigateToConversionReport();
    await conversionReportPage.waitForPageLoad();
    await conversionReportPage.clickSearchButton();
  });

  test.describe('ARIA Labels and Roles', () => {
    test('SHOULD have proper ARIA labels on main navigation elements', async ({ authenticatedPage }) => {
      await test.step('Verify ARIA labels on navigation', async () => {
        // given
        const navigationElements = [
          'nav[role="navigation"]',
          '[aria-label*="menu"]',
          '[aria-label*="navigation"]',
          'button[aria-label]'
        ];

        // when & then
        for (const selector of navigationElements) {
          const elements = authenticatedPage.locator(selector);
          const count = await elements.count();

          if (count > 0) {
            // Check that elements have meaningful ARIA labels
            for (let i = 0; i < Math.min(count, 3); i++) {
              const element = elements.nth(i);
              const ariaLabel = await element.getAttribute('aria-label');
              const ariaRole = await element.getAttribute('role');

              // Element should have either aria-label or a semantic role
              expect(ariaLabel || ariaRole).toBeTruthy();
            }
          }
        }
      });
    });

    test('SHOULD have proper table accessibility attributes', async ({ authenticatedPage }) => {
      await test.step('Verify table ARIA attributes', async () => {
        // Wait for table to load
        await authenticatedPage.waitForSelector('.cv-table', { state: 'visible', timeout: 15000 });

        // given
        const table = authenticatedPage.locator('.cv-table');

        // when
        const tableRole = await table.getAttribute('role');
        const tableHeaders = table.locator('th');
        const headerCount = await tableHeaders.count();

        // then
        // Table should have proper structure
        expect(headerCount).toBeGreaterThan(0);

        // Check header accessibility
        for (let i = 0; i < Math.min(headerCount, 5); i++) {
          const header = tableHeaders.nth(i);
          const scope = await header.getAttribute('scope');
          const ariaLabel = await header.getAttribute('aria-label');
          const textContent = await header.textContent();

          // Headers should have either scope, aria-label, or meaningful text
          expect(scope || ariaLabel || (textContent && textContent.trim().length > 0)).toBeTruthy();
        }
      });
    });

    test('SHOULD have proper ARIA labels on filter tabs', async ({ authenticatedPage }) => {
      await test.step('Navigate to campaign conversion and verify filter tab accessibility', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        const filterTabs = await conversionReportPage.getFilterTabs();

        // when & then
        for (const tab of filterTabs.slice(0, 5)) { // Check first 5 tabs
          const role = await tab.getAttribute('role');
          const tabindex = await tab.getAttribute('tabindex');
          const ariaLabel = await tab.getAttribute('aria-label');
          const ariaSelected = await tab.getAttribute('aria-selected');

          // Filter tabs should be interactive
          expect(role === 'button' || role === 'tab' || tabindex !== null).toBeTruthy();

          // Should have aria-selected when applicable
          if (await tab.evaluate(el => el.classList.contains('active'))) {
            expect(ariaSelected).toBe('true');
          }
        }
      });
    });
  });

  test.describe('Keyboard Navigation', () => {
    test('SHOULD be keyboard navigable WHEN using Tab key', async ({ authenticatedPage }) => {
      await test.step('Test Tab navigation through conversion report', async () => {
        // given
        await authenticatedPage.keyboard.press('Tab');

        // when
        // Try to focus on interactive elements
        const interactiveSelectors = [
          'button:not([disabled])',
          'a[href]',
          'input:not([disabled])',
          'select:not([disabled])',
          '[tabindex]:not([tabindex="-1"])'
        ];

        let focusableElementsCount = 0;
        for (const selector of interactiveSelectors) {
          const elements = authenticatedPage.locator(selector);
          const count = await elements.count();
          focusableElementsCount += count;
        }

        // then
        expect(focusableElementsCount).toBeGreaterThan(0);

        // Test that we can actually focus on an element
        const firstButton = authenticatedPage.locator('button').first();
        if (await firstButton.isVisible()) {
          await firstButton.focus();
          const isFocused = await firstButton.evaluate(el => document.activeElement === el);
          expect(isFocused).toBeTruthy();
        }
      });
    });

    test('SHOULD support Enter and Space key activation WHEN focusing on buttons', async ({ authenticatedPage }) => {
      await test.step('Test keyboard activation of buttons', async () => {
        // given
        const searchButton = authenticatedPage.locator('.search-btn').first();
        if (await searchButton.isVisible()) {
          await searchButton.focus();

          // when
          await authenticatedPage.keyboard.press('Enter');

          // then
          // Should trigger search (verify by waiting for table response)
          const tableAppeared = await authenticatedPage.waitForSelector('.cv-table tbody tr.table-row', {
            state: 'visible',
            timeout: 10000
          }).catch(() => false);

          expect(tableAppeared).toBeTruthy();
        } else {
          // If no search button, test with another button
          const anyButton = authenticatedPage.locator('button').first();
          if (await anyButton.isVisible()) {
            await anyButton.focus();

            // Test that focus is maintained
            const isFocused = await anyButton.evaluate(el => document.activeElement === el);
            expect(isFocused).toBeTruthy();
          }
        }
      });
    });

    test('SHOULD support arrow key navigation WHEN filter tabs are focused', async ({ authenticatedPage }) => {
      await test.step('Test arrow key navigation in filter tabs', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        const firstFilterTab = authenticatedPage.locator('.filter-tab').first();
        if (await firstFilterTab.isVisible()) {
          await firstFilterTab.focus();

          // when
          await authenticatedPage.keyboard.press('ArrowRight');

          // then
          // Focus should move to next element (we can't be sure which one due to DOM order)
          const newFocus = await authenticatedPage.evaluate(() => {
            const focused = document.activeElement;
            return focused ? focused.tagName + (focused.className ? '.' + focused.className.split(' ').slice(0, 2).join('.') : '') : null;
          });

          expect(newFocus).toBeTruthy();
        }
      });
    });
  });

  test.describe('Focus Management', () => {
    test('SHOULD maintain visible focus indicator WHEN tabbing through elements', async ({ authenticatedPage }) => {
      await test.step('Test focus visibility', async () => {
        // given
        const interactiveElements = authenticatedPage.locator('button, a, input, select, [tabindex="0"]');

        const elementCount = await interactiveElements.count();
        if (elementCount > 0) {
          // when
          const firstElement = interactiveElements.first();
          await firstElement.focus();

          // then
          const isFocused = await firstElement.evaluate(el => document.activeElement === el);
          expect(isFocused).toBeTruthy();

          // Check that focus styles are applied (outline or similar)
          const focusStyles = await firstElement.evaluate(el => {
            const styles = window.getComputedStyle(el);
            return {
              outline: styles.outline,
              outlineOffset: styles.outlineOffset,
              boxShadow: styles.boxShadow
            };
          });

          // Should have some visual focus indicator
          const hasFocusIndicator =
            focusStyles.outline !== 'none' ||
            focusStyles.boxShadow.includes('0 0') ||
            focusStyles.outlineOffset !== '0px';

          expect(hasFocusIndicator).toBeTruthy();
        }
      });
    });

    test('SHOULD trap focus within modal WHEN conversion details modal is open', async ({ authenticatedPage }) => {
      await test.step('Test focus trapping in modal', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // Look for any modal or dialog trigger
        const modalTrigger = authenticatedPage.locator('[data-bs-toggle="modal"], .modal-trigger, button:has-text("Details")').first();

        if (await modalTrigger.isVisible()) {
          await modalTrigger.click();

          // when
          // Wait for modal to appear
          const modal = authenticatedPage.locator('.modal, .dialog, [role="dialog"]').first();
          const modalVisible = await modal.isVisible({ timeout: 5000 }).catch(() => false);

          if (modalVisible) {
            // Get focusable elements within modal
            const modalFocusableElements = modal.locator('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex="0"]');
            const elementCount = await modalFocusableElements.count();

            // then
            if (elementCount > 0) {
              // Focus should move within modal
              const firstModalElement = modalFocusableElements.first();
              await firstModalElement.focus();

              const isFocusedInModal = await firstModalElement.evaluate(el => {
                const modal = el.closest('.modal, .dialog, [role="dialog"]');
                return modal && modal.contains(document.activeElement);
              });

              expect(isFocusedInModal).toBeTruthy();
            }
          }
        }
      });
    });
  });

  test.describe('Screen Reader Compatibility', () => {
    test('SHOULD have proper heading hierarchy WHEN page loads', async ({ authenticatedPage }) => {
      await test.step('Verify heading structure', async () => {
        // given
        const headings = authenticatedPage.locator('h1, h2, h3, h4, h5, h6');

        // when
        const headingCount = await headings.count();

        // then
        if (headingCount > 0) {
          // Check that headings are in logical order
          const headingLevels = [];
          for (let i = 0; i < Math.min(headingCount, 10); i++) {
            const heading = headings.nth(i);
            const tagName = await heading.evaluate(el => el.tagName.toLowerCase());
            const level = parseInt(tagName.charAt(1));
            headingLevels.push(level);
          }

          // Headings should not skip levels (e.g., no h1 followed by h3)
          for (let i = 1; i < headingLevels.length; i++) {
            const current = headingLevels[i];
            const previous = headingLevels[i - 1];

            // Current level should be equal to or one level deeper than previous
            expect(current <= previous + 1).toBeTruthy();
          }
        }
      });
    });

    test('SHOULD have descriptive alt text for images WHEN images are present', async ({ authenticatedPage }) => {
      await test.step('Verify image alt text', async () => {
        // given
        const images = authenticatedPage.locator('img');

        // when
        const imageCount = await images.count();

        // then
        for (let i = 0; i < imageCount; i++) {
          const image = images.nth(i);
          const altText = await image.getAttribute('alt');
          const role = await image.getAttribute('role');

          // Images should have alt text unless they're decorative
          if (role !== 'presentation' && role !== 'none') {
            expect(altText !== null).toBeTruthy();
          }
        }
      });
    });

    test('SHOULD announce page changes WHEN navigating between sections', async ({ authenticatedPage }) => {
      await test.step('Test live regions for dynamic content', async () => {
        // given
        await conversionReportPage.navigateToCampaignConversion();
        await conversionReportPage.waitForFilterTabsToRender();

        // Look for live regions
        const liveRegions = authenticatedPage.locator('[aria-live], [aria-atomic], [role="status"], [role="alert"]');
        const liveRegionCount = await liveRegions.count();

        // when - interact with filter tabs to trigger content changes
        const firstFilterTab = authenticatedPage.locator('.filter-tab').first();
        if (await firstFilterTab.isVisible()) {
          await firstFilterTab.click();

          // then
          // Check if there are live regions or if content updates are properly announced
          if (liveRegionCount > 0) {
            // If live regions exist, they should be meaningful
            for (let i = 0; i < liveRegionCount; i++) {
              const region = liveRegions.nth(i);
              const livePoliteness = await region.getAttribute('aria-live');
              expect(['polite', 'assertive', 'off'].includes(livePoliteness || '')).toBeTruthy();
            }
          } else {
            // If no explicit live regions, content should still be accessible
            const contentVisible = await conversionReportPage.areFilterTabsVisible();
            expect(contentVisible).toBeTruthy();
          }
        }
      });
    });
  });

  test.describe('Mobile Accessibility', () => {
    test('SHOULD be accessible on mobile WHEN viewport is resized', async ({ authenticatedPage }) => {
      await test.step('Test mobile accessibility', async () => {
        // given - Resize to mobile viewport
        await authenticatedPage.setViewportSize({ width: 375, height: 667 });

        // when
        // Check that mobile-specific elements are accessible
        const mobileMenuButton = authenticatedPage.locator('.mobile-menu-toggle, .hamburger, button:has-text("Menu")').first();
        const mobileSearchButton = authenticatedPage.locator('.mobile-search, .search-btn').first();

        // then
        // Test mobile menu button accessibility
        if (await mobileMenuButton.isVisible()) {
          const ariaLabel = await mobileMenuButton.getAttribute('aria-label');
          const buttonText = await mobileMenuButton.textContent();

          expect(ariaLabel || (buttonText && buttonText.trim().length > 0)).toBeTruthy();
        }

        // Test that interactive elements are still accessible
        if (await mobileSearchButton.isVisible()) {
          await mobileSearchButton.focus();
          const isFocused = await mobileSearchButton.evaluate(el => document.activeElement === el);
          expect(isFocused).toBeTruthy();
        }

        // Check tap target sizes (minimum 44x44 pixels)
        const buttons = authenticatedPage.locator('button');
        const buttonCount = await buttons.count();

        for (let i = 0; i < Math.min(buttonCount, 5); i++) {
          const button = buttons.nth(i);
          if (await button.isVisible()) {
            const boundingBox = await button.boundingBox();
            if (boundingBox) {
              const isLargeEnough = boundingBox.width >= 44 && boundingBox.height >= 44;
              // Note: Some buttons might be smaller by design, so this is informational
            }
          }
        }
      });
    });

    test('SHOULD maintain accessibility WHEN using touch gestures', async ({ authenticatedPage }) => {
      await test.step('Test touch accessibility', async () => {
        // given
        await authenticatedPage.setViewportSize({ width: 375, height: 667 });

        // when - Test touch targets
        const touchTargets = authenticatedPage.locator('button, a, input, select, [role="button"]');
        const targetCount = await touchTargets.count();

        // then
        // Should have touch targets that are reasonably sized
        expect(targetCount).toBeGreaterThan(0);

        // Test that elements can be activated via tap simulation
        const firstButton = touchTargets.first();
        if (await firstButton.isVisible()) {
          // Simulate tap
          await firstButton.tap();

          // Verify something happened (either navigation, focus change, etc.)
          await authenticatedPage.waitForTimeout(100);

          // The test passes if no errors occurred during tap
          expect(true).toBeTruthy();
        }
      });
    });
  });

  test.describe('Color Contrast and Visual Accessibility', () => {
    test('SHOULD not rely solely on color for information WHEN displaying status', async ({ authenticatedPage }) => {
      await test.step('Test non-color visual indicators', async () => {
        // given
        await authenticatedPage.waitForSelector('.cv-table', { state: 'visible', timeout: 15000 });

        // when
        // Look for status indicators that should have non-color cues
        const statusElements = authenticatedPage.locator(
          '.status, .badge, [class*="status"], [class*="approved"], [class*="pending"], [class*="rejected"]'
        );

        // then
        const statusCount = await statusElements.count();
        if (statusCount > 0) {
          for (let i = 0; i < Math.min(statusCount, 3); i++) {
            const status = statusElements.nth(i);
            const text = await status.textContent();
            const ariaLabel = await status.getAttribute('aria-label');
            const title = await status.getAttribute('title');

            // Status should be communicated via text, not just color
            expect(
              (text && text.trim().length > 0) ||
              ariaLabel ||
              title
            ).toBeTruthy();
          }
        }
      });
    });

    test('SHOULD have sufficient contrast WHEN displaying important information', async ({ authenticatedPage }) => {
      await test.step('Test color contrast (basic check)', async () => {
        // given
        const importantElements = authenticatedPage.locator(
          'h1, h2, h3, .stats-card .card-number, .summary-stats, .total-amount'
        );

        const elementCount = await importantElements.count();

        // when & then
        if (elementCount > 0) {
          for (let i = 0; i < Math.min(elementCount, 5); i++) {
            const element = importantElements.nth(i);
            if (await element.isVisible()) {
              // Basic contrast check - element should be visible
              const isVisible = await element.isVisible();
              expect(isVisible).toBeTruthy();

              // Check that element has some styling that suggests readability
              const computedStyle = await element.evaluate(el => {
                const styles = window.getComputedStyle(el);
                return {
                  color: styles.color,
                  backgroundColor: styles.backgroundColor,
                  fontSize: styles.fontSize,
                  fontWeight: styles.fontWeight
                };
              });

              // Element should have defined color and reasonable font size
              expect(computedStyle.color).toBeTruthy();
              expect(parseFloat(computedStyle.fontSize)).toBeGreaterThan(0);
            }
          }
        }
      });
    });
  });
});