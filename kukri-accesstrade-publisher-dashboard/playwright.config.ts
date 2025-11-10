import {defineConfig, devices} from '@playwright/test';
import * as path from 'path';

/**
 * Playwright E2E Test Configuration
 *
 * This configuration supports:
 * - Multi-region testing (Vietnam, Indonesia, Thailand)
 * - Multi-browser testing (Chromium, Firefox, WebKit)
 * - Authenticated session reuse via setup projects
 * - Test tagging (@smoke, @auth, @reports, @critical)
 * - Comprehensive reporting (HTML, JSON, List)
 * - Docker environment support
 *
 * Read environment variables from file:
 * https://github.com/motdotla/dotenv
 */
require('dotenv').config({ path: '.env.test' });

/**
 * Docker environment detection and configuration
 */
const isDocker = process.env.CI === 'true' || process.env.DOCKER_ENV === 'true';

// Base URLs for different environments
const getBaseUrl = (region: 'id' | 'vn' | 'th', port: number): string => {
  if (isDocker) {
    // In Docker, use service names
    const serviceMap = {
      id: 'angular-id',
      vn: 'angular-vn',
      th: 'angular-th',
    };
    return `http://${serviceMap[region]}:${port}`;
  }
  // Local development uses localhost
  return `http://localhost:${port}`;
};

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './e2e/tests',

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,

  /* Maximum time one test can run for - increased for Angular app initialization */
  timeout: 120 * 1000,

  /* Maximum time expect() should wait for condition to be met */
  expect: {
    timeout: 20 * 1000,
  },

  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'playwright-report/results.json' }],
    ['list', { printSteps: true }],
  ],

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: process.env.BASE_URL || getBaseUrl('id', 4301),

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',

    /* Screenshot on failure */
    screenshot: 'only-on-failure',

    /* Video on failure */
    video: 'retain-on-failure',

    /* Action timeout - increased for slow form interactions */
    actionTimeout: 60 * 1000,

    /* Navigation timeout - increased for Angular bootstrap */
    navigationTimeout: 90 * 1000,
  },

  /* Configure projects for setup, browsers, and regions */
  projects: [
    // ============================================
    // SETUP PROJECTS (Run before test projects)
    // ============================================
    {
      name: 'setup-id',
      testMatch: /auth\.setup\.ts/,
      grep: /authenticate as ID user/,
      use: {
        baseURL: process.env.BASE_URL || getBaseUrl('id', 4301),
      },
    },
    {
      name: 'setup-vn',
      testMatch: /auth\.setup\.ts/,
      grep: /authenticate as VN user/,
      use: {
        baseURL: process.env.VN_BASE_URL || getBaseUrl('vn', 4201),
      },
    },
    {
      name: 'setup-th',
      testMatch: /auth\.setup\.ts/,
      grep: /authenticate as TH user/,
      use: {
        baseURL: process.env.TH_BASE_URL || getBaseUrl('th', 4401),
      },
    },

    // ============================================
    // UNAUTHENTICATED TESTS (sign-up, sign-in, account-activation, access-control)
    // ============================================
    {
      name: 'chromium-id-unauth',
      testMatch: /e2e\/tests\/auth\/(sign-up|sign-in|account-activation|access-control).*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL || getBaseUrl('id', 4301),
      },
    },
    {
      name: 'chromium-vn-unauth',
      testMatch: /e2e\/tests\/auth\/(sign-up|sign-in|account-activation|access-control).*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.VN_BASE_URL || getBaseUrl('vn', 4201),
      },
    },
    {
      name: 'chromium-th-unauth',
      testMatch: /e2e\/tests\/auth\/(sign-up|sign-in|account-activation|access-control).*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.TH_BASE_URL || getBaseUrl('th', 4401),
      },
    },

    // ============================================
    // INDONESIA (ID) - All Browsers (Authenticated)
    // ============================================
    {
      name: 'chromium-id',
      testIgnore: /e2e\/tests\/auth\/(sign-up|sign-in|account-activation|access-control).*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL || getBaseUrl('id', 4301),
        storageState: path.join(__dirname, 'e2e/.auth/id-user.json'),
      },
      dependencies: ['setup-id'],
    },
    // {
    //   name: 'firefox-id',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     baseURL: 'http://localhost:4301',
    //     storageState: path.join(__dirname, 'e2e/.auth/id-user.json'),
    //   },
    //   dependencies: ['setup-id'],
    // },
    // {
    //   name: 'webkit-id',
    //   use: {
    //     ...devices['Desktop Safari'],
    //     baseURL: 'http://localhost:4301',
    //     storageState: path.join(__dirname, 'e2e/.auth/id-user.json'),
    //   },
    //   dependencies: ['setup-id'],
    // },

    // ============================================
    // VIETNAM (VN) - All Browsers (Authenticated)
    // ============================================
    // Temporarily disabled until multi-server setup is configured
    {
      name: 'chromium-vn',
      testIgnore: /e2e\/tests\/auth\/(sign-up|sign-in|account-activation)\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.VN_BASE_URL || getBaseUrl('vn', 4201),
        storageState: path.join(__dirname, 'e2e/.auth/vn-user.json'),
      },
      dependencies: ['setup-vn'],
    },
    // {
    //   name: 'firefox-vn',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     baseURL: 'http://localhost:4201',
    //     storageState: path.join(__dirname, 'e2e/.auth/vn-user.json'),
    //   },
    //   dependencies: ['setup-vn'],
    // },
    // {
    //   name: 'webkit-vn',
    //   use: {
    //     ...devices['Desktop Safari'],
    //     baseURL: 'http://localhost:4201',
    //     storageState: path.join(__dirname, 'e2e/.auth/vn-user.json'),
    //   },
    //   dependencies: ['setup-vn'],
    // },

    // ============================================
    // THAILAND (TH) - All Browsers (Authenticated)
    // ============================================
    // Temporarily disabled until multi-server setup is configured
    {
      name: 'chromium-th',
      testIgnore: /e2e\/tests\/auth\/(sign-up|sign-in|account-activation)\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.TH_BASE_URL || getBaseUrl('th', 4401),
        storageState: path.join(__dirname, 'e2e/.auth/th-user.json'),
      },
      dependencies: ['setup-th'],
    },
    // {
    //   name: 'firefox-th',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     baseURL: 'http://localhost:4401',
    //     storageState: path.join(__dirname, 'e2e/.auth/th-user.json'),
    //   },
    //   dependencies: ['setup-th'],
    // },
    // {
    //   name: 'webkit-th',
    //   use: {
    //     ...devices['Desktop Safari'],
    //     baseURL: 'http://localhost:4401',
    //     storageState: path.join(__dirname, 'e2e/.auth/th-user.json'),
    //   },
    //   dependencies: ['setup-th'],
    // },

    // ============================================
    // MOBILE TESTING (Optional)
    // ============================================
    // Uncomment to enable mobile testing
    // {
    //   name: 'mobile-chrome-id',
    //   use: {
    //     ...devices['Pixel 5'],
    //     baseURL: 'http://localhost:4301',
    //     storageState: path.join(__dirname, 'e2e/.auth/id-user.json'),
    //   },
    //   dependencies: ['setup-id'],
    // },
    // {
    //   name: 'mobile-safari-id',
    //   use: {
    //     ...devices['iPhone 12'],
    //     baseURL: 'http://localhost:4301',
    //     storageState: path.join(__dirname, 'e2e/.auth/id-user.json'),
    //   },
    //   dependencies: ['setup-id'],
    // },
  ],

  /* Run your local dev servers before starting the tests */
  /* Disabled in Docker environment - docker-compose manages the servers */
  webServer: !isDocker ? [
    {
      command: 'npm run "start ID staging"',
      url: 'http://localhost:4301',
      reuseExistingServer: !process.env.CI,
      timeout: 180 * 1000,
    },
    {
      command: 'npm run "start VN staging"',
      url: 'http://localhost:4201',
      reuseExistingServer: !process.env.CI,
      timeout: 180 * 1000,
    },
    {
      command: 'npm run "start TH staging"',
      url: 'http://localhost:4401',
      reuseExistingServer: !process.env.CI,
      timeout: 180 * 1000,
    },
  ] : undefined,
});
