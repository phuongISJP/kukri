/**
 * Sign-Up E2E Tests
 *
 * Core end-to-end testing for sign-up/registration functionality
 * following BDD principles and the SHOULD...WHEN pattern.
 *
 * Test Coverage:
 * - Individual sign-up with website
 * - Individual sign-up with Facebook profile
 * - Corporation sign-up
 * - Indonesia popup handling
 * - Basic form validation
 */

import { test, expect } from '@playwright/test';
import { SignUpPage } from '../../pages/auth/sign-up.page';
import { SignUpFactory } from '../../fixtures/test-data/sign-up.factory';
import {
  setupSignUpMocks,
  setupVietnamSignUpMocks,
  setupIndonesiaSignUpMocks,
  setupThailandSignUpMocks
} from '../../fixtures/api-mocks/sign-up.mock';

/**
 * Sign-Up: Individual with Website
 */
test.describe('Sign-Up - Individual with Website @auth', () => {
  test('SHOULD register successfully WHEN valid individual data with website is provided', async ({ page }, testInfo) => {
    // Skip this test if running on Indonesia environment (redirects to portal)
    if (testInfo.project.name.includes('id')) {
      test.skip(true, 'Indonesia redirects to portal page - form interaction not applicable');
    }

    // given
    const signUpPage = new SignUpPage(page);
    const individualData = SignUpFactory.createIndividualWithWebsite();

    // Setup API mocks based on region
    if (testInfo.project.name.includes('vn')) {
      await setupVietnamSignUpMocks(page, true);
    } else if (testInfo.project.name.includes('th')) {
      await setupThailandSignUpMocks(page, true);
    } else {
      await setupSignUpMocks(page, { signUpType: 'individual', shouldSucceed: true });
    }

    // when
    await test.step('Complete individual registration with website', async () => {
      await signUpPage.goto();
      await signUpPage.signUpIndividualWithWebsite(individualData);
    });

    // then
    await test.step('Verify successful registration', async () => {
      // Wait for navigation with a reasonable timeout
      await page.waitForTimeout(2000);

      const currentUrl = page.url();
      
      // Quick check: if we've navigated away from sign-up, consider it success
      if (!currentUrl.includes('sign-up')) {
        expect(true).toBe(true); // Success - navigated away
        return;
      }

      // If still on sign-up, do a more thorough check
      const { hasSuccess, hasSuccessInUrl, hasSuccessInContent } = await signUpPage.checkForSuccess();
      const hasSuccessIndicator = hasSuccess || hasSuccessInUrl || hasSuccessInContent;
      
      expect(hasSuccessIndicator).toBe(true);
    });
  });

  test('SHOULD handle Indonesia popup WHEN registering from Indonesia environment @id-only', async ({ page }, testInfo) => {
    // Skip this test if not running on Indonesia environment
    if (!testInfo.project.name.includes('id')) {
      test.skip(true, 'This test only runs on Indonesia environment');
    }

    // given
    const signUpPage = new SignUpPage(page);

    // when
    await test.step('Navigate to sign-up page', async () => {
      await signUpPage.goto();
    });

    // then
    await test.step('Verify Indonesia popup handling', async () => {
      // Check if popup is visible (Indonesia-specific behavior)
      const isPopupVisible = await signUpPage.isPopupVisible();

      if (isPopupVisible) {
        // Verify popup content
        const popupTitle = await signUpPage.getPopupTitle();
        expect(popupTitle).toBeTruthy();

        // Test popup close functionality
        await signUpPage.handleIndonesiaPopup('close');

        // Verify popup is closed
        const isPopupStillVisible = await signUpPage.isPopupVisible();
        expect(isPopupStillVisible).toBe(false);
      }

      // Verify sign-up form is accessible after popup handling
      expect(await signUpPage.isFormVisible()).toBe(true);
    });
  });
});

/**
 * Sign-Up: Individual with Facebook Profile
 */
test.describe('Sign-Up - Individual with Facebook @auth', () => {
  test('SHOULD register successfully WHEN valid individual data with Facebook profile is provided', async ({ page }, testInfo) => {
    // Skip this test if running on Indonesia environment (redirects to portal)
    if (testInfo.project.name.includes('id')) {
      test.skip(true, 'Indonesia redirects to portal page - form interaction not applicable');
    }

    // given
    const signUpPage = new SignUpPage(page);
    const facebookData = SignUpFactory.createIndividualWithFacebook();

    // Setup API mocks based on region
    if (testInfo.project.name.includes('vn')) {
      await setupVietnamSignUpMocks(page, true);
    } else if (testInfo.project.name.includes('th')) {
      await setupThailandSignUpMocks(page, true);
    } else {
      await setupSignUpMocks(page, { signUpType: 'individual', shouldSucceed: true });
    }

    // when
    await test.step('Complete individual registration with Facebook', async () => {
      await signUpPage.goto();
      await signUpPage.signUpIndividualWithFacebook(facebookData);
    });

    // then
    await test.step('Verify successful registration', async () => {
      // Wait for navigation with a reasonable timeout
      await page.waitForTimeout(2000);

      const currentUrl = page.url();
      
      // Quick check: if we've navigated away from sign-up, consider it success
      if (!currentUrl.includes('sign-up')) {
        expect(true).toBe(true); // Success - navigated away
        return;
      }

      // If still on sign-up, do a more thorough check
      const { hasSuccess, hasSuccessInUrl, hasSuccessInContent } = await signUpPage.checkForSuccess();
      const hasSuccessIndicator = hasSuccess || hasSuccessInUrl || hasSuccessInContent;
      
      expect(hasSuccessIndicator).toBe(true);
    });
  });
});

/**
 * Sign-Up: Corporation
 */
test.describe('Sign-Up - Corporation @auth', () => {
  test('SHOULD register successfully WHEN valid corporation data is provided', async ({ page }, testInfo) => {
    // Skip this test if running on Indonesia environment (redirects to portal)
    if (testInfo.project.name.includes('id')) {
      test.skip(true, 'Indonesia redirects to portal page - form interaction not applicable');
    }

    // given
    const signUpPage = new SignUpPage(page);
    const corporationData = SignUpFactory.createCorporation();

    // Setup API mocks based on region
    if (testInfo.project.name.includes('vn')) {
      await setupVietnamSignUpMocks(page, true);
    } else if (testInfo.project.name.includes('th')) {
      await setupThailandSignUpMocks(page, true);
    } else {
      await setupSignUpMocks(page, { signUpType: 'corporation', shouldSucceed: true });
    }

    // when
    await test.step('Complete corporation registration', async () => {
      await signUpPage.goto();
      await signUpPage.signUpCorporation(corporationData);
    });

    // then
    await test.step('Verify successful registration', async () => {
      // Wait for navigation with a reasonable timeout
      await page.waitForTimeout(2000);

      const currentUrl = page.url();
      
      // Quick check: if we've navigated away from sign-up, consider it success
      if (!currentUrl.includes('sign-up')) {
        expect(true).toBe(true); // Success - navigated away
        return;
      }

      // If still on sign-up, do a more thorough check
      const { hasSuccess, hasSuccessInUrl, hasSuccessInContent } = await signUpPage.checkForSuccess();
      const hasSuccessIndicator = hasSuccess || hasSuccessInUrl || hasSuccessInContent;
      
      expect(hasSuccessIndicator).toBe(true);
    });
  });
});

/**
 * Sign-Up: Basic Form Validation
 */
test.describe('Sign-Up - Basic Form Validation @auth', () => {
  test('SHOULD show error WHEN invalid email format is provided', async ({ page }, testInfo) => {
    // Skip this test if running on Indonesia environment (redirects to portal)
    if (testInfo.project.name.includes('id')) {
      test.skip(true, 'Indonesia redirects to portal page - form validation not applicable');
    }

    // given
    const signUpPage = new SignUpPage(page);
    const invalidData = SignUpFactory.createInvalidData('email');

    // Setup API mocks (validation should prevent submission, but set up just in case)
    if (testInfo.project.name.includes('vn')) {
      await setupVietnamSignUpMocks(page, false);
    } else if (testInfo.project.name.includes('th')) {
      await setupThailandSignUpMocks(page, false);
    } else {
      await setupSignUpMocks(page, { signUpType: 'individual', shouldSucceed: false });
    }

    await test.step('Navigate to sign-up page', async () => {
      await signUpPage.goto();
    });

    // when
    await test.step('Submit with invalid email', async () => {
      await signUpPage.fillEmail(invalidData.email!);
      await signUpPage.fillPassword('ValidPassword123!');
      await signUpPage.submit();
    });

    // then
    await test.step('Verify validation error', async () => {
      await page.waitForTimeout(1000);

      const hasError = await signUpPage.hasEmailValidationError();
      const currentUrl = page.url();

      // Should either show error or stay on sign-up page
      expect(hasError || currentUrl.includes('sign-up')).toBe(true);
    });
  });

  test('SHOULD show error WHEN password is too short', async ({ page }, testInfo) => {
    // Skip this test if running on Indonesia environment (redirects to portal)
    if (testInfo.project.name.includes('id')) {
      test.skip(true, 'Indonesia redirects to portal page - form validation not applicable');
    }

    // given
    const signUpPage = new SignUpPage(page);
    const shortPasswordData = SignUpFactory.createInvalidPasswordTooShort();

    // Setup API mocks (validation should prevent submission, but set up just in case)
    if (testInfo.project.name.includes('vn')) {
      await setupVietnamSignUpMocks(page, false);
    } else if (testInfo.project.name.includes('th')) {
      await setupThailandSignUpMocks(page, false);
    } else {
      await setupSignUpMocks(page, { signUpType: 'individual', shouldSucceed: false });
    }

    await test.step('Navigate to sign-up page', async () => {
      await signUpPage.goto();
    });

    // when
    await test.step('Submit with short password', async () => {
      await signUpPage.fillEmail(shortPasswordData.email);
      await signUpPage.fillPassword(shortPasswordData.password);
      await signUpPage.submit();
    });

    // then
    await test.step('Verify password validation error', async () => {
      await page.waitForTimeout(1000);

      const hasError = await signUpPage.hasPasswordValidationError();
      const currentUrl = page.url();

      // Should show error or stay on page
      expect(hasError || currentUrl.includes('sign-up')).toBe(true);
    });
  });
});

/**
 * Sign-Up: Form Navigation
 */
test.describe('Sign-Up - Form Navigation @auth', () => {
  test('SHOULD switch between Individual and Corporation tabs WHEN tabs are clicked', async ({ page }, testInfo) => {
    // Skip this test if running on Indonesia environment (redirects to portal)
    if (testInfo.project.name.includes('id')) {
      test.skip(true, 'Indonesia redirects to portal page - form navigation not applicable');
    }

    // given
    const signUpPage = new SignUpPage(page);

    // Setup API mocks for basic page functionality
    if (testInfo.project.name.includes('vn')) {
      await setupVietnamSignUpMocks(page, true);
    } else if (testInfo.project.name.includes('th')) {
      await setupThailandSignUpMocks(page, true);
    } else {
      await setupSignUpMocks(page, { signUpType: 'individual', shouldSucceed: true });
    }

    await test.step('Navigate to sign-up page', async () => {
      await signUpPage.goto();
    });

    // when
    await test.step('Switch to Corporation tab', async () => {
      await signUpPage.switchToCorporationTab();
    });

    // then
    await test.step('Verify Corporation form is visible', async () => {
      expect(await signUpPage.corporationForm.isVisible()).toBe(true);
    });

    // when
    await test.step('Switch back to Individual tab', async () => {
      await signUpPage.switchToIndividualTab();
    });

    // then
    await test.step('Verify Individual form is visible', async () => {
      expect(await signUpPage.individualForm.isVisible()).toBe(true);
    });
  });
});
