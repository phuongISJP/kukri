import { Page, Route } from '@playwright/test';

/**
 * API Mock for Sign-Up / Registration
 * Used in E2E tests to simulate sign-up API responses without making real API calls
 */

export interface SignUpIndividualRequest {
  email: string;
  password: string;
  countryCode: string;
  siteUrl?: string;
  siteName?: string;
  firstName?: string;
  lastName?: string;
  token?: string;
  agencyId?: string;
  referralId?: number;
  referralUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmContent?: string;
  utmCampaign?: string;
  utmTerm?: string;
}

export interface SignUpCorporationRequest {
  corporateName: string;
  email: string;
  password: string;
  countryCode: string;
  siteUrl: string;
  siteName: string;
  token?: string;
  agencyId?: string;
  referralId?: number;
  referralUrl?: string;
  utmSource?: string;
  utmMedium?: string;
  utmContent?: string;
  utmCampaign?: string;
  utmTerm?: string;
}

export interface SignUpResponse {
  success: boolean;
  message?: string;
  accountId?: string;
}

export interface CountryDetail {
  code: string;
  name: string;
  enabledForUrlAccessibleValidation: boolean;
}

/**
 * Sample country data for testing
 */
export const SAMPLE_COUNTRIES: CountryDetail[] = [
  {
    code: 'ID',
    name: 'Indonesia',
    enabledForUrlAccessibleValidation: true
  },
  {
    code: 'SG',
    name: 'Singapore',
    enabledForUrlAccessibleValidation: true
  },
  {
    code: 'MY',
    name: 'Malaysia',
    enabledForUrlAccessibleValidation: true
  },
  {
    code: 'VN',
    name: 'Vietnam',
    enabledForUrlAccessibleValidation: false
  },
  {
    code: 'TH',
    name: 'Thailand',
    enabledForUrlAccessibleValidation: true
  }
];

/**
 * Mock successful individual sign-up
 */
export function mockSignUpIndividualSuccess(page: Page): Promise<void> {
  return page.route('**/signup/individual**', async (route: Route) => {
    console.log('[MOCK] Individual sign-up API called');
    const response: SignUpResponse = {
      success: true,
      message: 'Sign-up successful',
      accountId: String(Math.floor(Math.random() * 100000))
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

/**
 * Mock successful corporation sign-up
 */
export function mockSignUpCorporationSuccess(page: Page): Promise<void> {
  return page.route('**/signup/corporation**', async (route: Route) => {
    console.log('[MOCK] Corporation sign-up API called');
    const response: SignUpResponse = {
      success: true,
      message: 'Sign-up successful',
      accountId: String(Math.floor(Math.random() * 100000))
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

/**
 * Mock sign-up failure (duplicate email)
 */
export function mockSignUpDuplicateEmail(page: Page): Promise<void> {
  return page.route('**/signup/**', async (route: Route) => {
    await route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({
        success: false,
        message: 'Email already exists'
      }),
    });
  });
}

/**
 * Mock sign-up failure (invalid data)
 */
export function mockSignUpInvalidData(page: Page): Promise<void> {
  return page.route('**/signup/**', async (route: Route) => {
    await route.fulfill({
      status: 400,
      contentType: 'application/json',
      body: JSON.stringify({
        success: false,
        message: 'Invalid sign-up data'
      }),
    });
  });
}

/**
 * Mock active countries API
 */
export function mockActiveCountries(
  page: Page,
  countries: CountryDetail[] = SAMPLE_COUNTRIES
): Promise<void> {
  return page.route('**/countries/active**', async (route: Route) => {
    console.log('[MOCK] Countries API called');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(countries),
    });
  });
}

/**
 * Mock site URL accessibility check (success)
 */
export function mockSiteUrlAccessible(page: Page): Promise<void> {
  return page.route('**/accessible/site/url**', async (route: Route) => {
    console.log('[MOCK] Site URL accessible check called:', route.request().url());
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(true),
    });
  });
}

/**
 * Mock site URL accessibility check (failure)
 */
export function mockSiteUrlNotAccessible(page: Page): Promise<void> {
  return page.route('**/accessible/site/url*', async (route: Route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(false),
    });
  });
}

/**
 * Mock sign-in after successful sign-up
 */
export function mockSignInAfterSignUp(page: Page): Promise<void> {
  return page.route('**/auth/**', async (route: Route) => {
    console.log('[MOCK] Auth/Sign-in API called:', route.request().url());
    const response = {
      userUid: 'mock-user-uid-' + Date.now(),
      secretKey: 'mock-secret-key-' + Date.now(),
      accountId: String(Math.floor(Math.random() * 100000)),
      email: 'test@example.com',
      isActivated: true
    };

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
}

/**
 * Mock campaign landing page tracking
 */
export function mockCampaignLandingPageTracking(page: Page): Promise<void> {
  return page.route('**/v1/campaigns/landing-page-tracking/**', async (route: Route) => {
    console.log('[MOCK] Campaign tracking API called');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        url: 'https://mock-tracking.example.com/script.js'
      }),
    });
  });
}

/**
 * Bypass Google reCAPTCHA for testing
 */
export async function bypassRecaptcha(page: Page): Promise<void> {
  await page.addInitScript(() => {
    // Mock Google reCAPTCHA
    (window as any).grecaptcha = {
      execute: () => {
        return Promise.resolve('mock-recaptcha-token');
      },
      ready: (callback: () => void) => {
        callback();
      }
    };
  });
}

/**
 * Setup all required mocks for sign-up tests
 */
export async function setupSignUpMocks(page: Page, options: {
  signUpType?: 'individual' | 'corporation';
  shouldSucceed?: boolean;
  mockCountries?: boolean;
  mockUrlAccessible?: boolean;
} = {}): Promise<void> {
  const {
    signUpType = 'individual',
    shouldSucceed = true,
    mockCountries = true,
    mockUrlAccessible = true
  } = options;

  // Bypass reCAPTCHA
  await bypassRecaptcha(page);

  // Mock countries
  if (mockCountries) {
    await mockActiveCountries(page);
  }

  // Mock sign-up endpoint
  if (shouldSucceed) {
    if (signUpType === 'individual') {
      await mockSignUpIndividualSuccess(page);
    } else {
      await mockSignUpCorporationSuccess(page);
    }
    await mockSignInAfterSignUp(page);
  } else {
    await mockSignUpDuplicateEmail(page);
  }

  // Mock URL accessibility
  if (mockUrlAccessible) {
    await mockSiteUrlAccessible(page);
  }

  // Mock campaign tracking
  await mockCampaignLandingPageTracking(page);
}

/**
 * Setup mocks for Indonesia-specific tests
 */
export async function setupIndonesiaSignUpMocks(page: Page, shouldSucceed: boolean = true): Promise<void> {
  await setupSignUpMocks(page, {
    signUpType: 'individual',
    shouldSucceed,
    mockCountries: true,
    mockUrlAccessible: true
  });
}

/**
 * Setup mocks for Vietnam-specific tests
 */
export async function setupVietnamSignUpMocks(page: Page, shouldSucceed: boolean = true): Promise<void> {
  const vnCountries: CountryDetail[] = [
    {
      code: 'VN',
      name: 'Vietnam',
      enabledForUrlAccessibleValidation: false
    }
  ];

  await bypassRecaptcha(page);
  await mockActiveCountries(page, vnCountries);

  if (shouldSucceed) {
    await mockSignUpIndividualSuccess(page);
    await mockSignUpCorporationSuccess(page);
    await mockSignInAfterSignUp(page);
  } else {
    await mockSignUpDuplicateEmail(page);
  }

  await mockCampaignLandingPageTracking(page);
}

/**
 * Setup mocks for Thailand-specific tests
 */
export async function setupThailandSignUpMocks(page: Page, shouldSucceed: boolean = true): Promise<void> {
  const thCountries: CountryDetail[] = [
    {
      code: 'TH',
      name: 'Thailand',
      enabledForUrlAccessibleValidation: true
    }
  ];

  await bypassRecaptcha(page);
  await mockActiveCountries(page, thCountries);

  if (shouldSucceed) {
    await mockSignUpIndividualSuccess(page);
    await mockSignUpCorporationSuccess(page);
    await mockSignInAfterSignUp(page);
  } else {
    await mockSignUpDuplicateEmail(page);
  }

  await mockSiteUrlAccessible(page);
  await mockCampaignLandingPageTracking(page);
}
