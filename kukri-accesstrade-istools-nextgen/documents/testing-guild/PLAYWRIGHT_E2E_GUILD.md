# Playwright E2E Testing - Kukri AccessTrade ISTools NextGen

## 🎯 Testing Strategy: Multi-Country BDD + TDD Hybrid

**BDD Approach** for:
- Critical user journeys (authentication, click flood detection, rank history reports)
- Multi-country functionality (VN, ID, TH)
- Stakeholder collaboration and acceptance criteria

**TDD Approach** for:
- Component interactions
- Form validations
- Edge cases and error handling

## 📁 Project Structure

```
e2e/
├── .auth/                       # Authenticated state files
│   └── user.json               # Pre-authenticated user state
├── fixtures/                    # Test data and custom fixtures
│   ├── auth.fixture.ts         # Authentication helpers
│   ├── campaign-data.fixture.ts # Campaign mock data
│   └── click-flood-mock-data.fixture.ts # CFD mock data
├── helpers/                     # Test helper utilities
│   └── auth.helper.ts          # Authentication helpers
├── pages/                       # Page Object Model
│   ├── cfd-filter-panel.page.ts # CFD filter panel page
│   ├── cfd-form-modal.page.ts   # CFD form modal page
│   ├── cfd.page.ts              # CFD main page
│   ├── rank-history-filter.page.ts # Rank history filter page
│   ├── rank-history.page.ts     # Rank history page
│   ├── sign-in.page.ts          # Sign-in page
│   └── super-sign-in.page.ts    # Super sign-in page
├── tests/                       # Test specifications
│   ├── click-flood-detection/   # CFD feature tests
│   ├── rank-history/            # Rank history tests
│   ├── authentication.spec.ts   # Authentication tests
│   ├── navigation.spec.ts       # Navigation tests
│   └── user-journeys.spec.ts    # End-to-end user journeys
├── utils/                       # Utility functions
│   └── mock-api.ts             # API mocking utilities
├── global-setup.ts              # Global test setup
├── global-teardown.ts           # Global test teardown
├── README.md                    # E2E testing documentation
└── tsconfig.json                # TypeScript configuration
```

## ✅ Core Best Practices

### 1. Page Object Model (POM)
```typescript
export class SignInPage {
  readonly page: Page;
  readonly userIdInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    // Use data-testid attributes for stable selectors
    this.userIdInput = page.locator('[data-testid="user-id-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.signInButton = page.locator('[data-testid="sign-in-button"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
  }

  async goto() {
    await this.page.goto('/sign-in');
    await this.page.waitForLoadState('networkidle');
  }

  async signIn(userId: string, password: string) {
    await this.userIdInput.fill(userId);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async isErrorMessageVisible(): Promise<boolean> {
    try {
      await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }
}
```

**POM Rules**:
- ❌ No assertions in Page Objects
- ❌ No locators in spec files
- ✅ Use data-testid attributes for stable selectors
- ✅ Keep page logic encapsulated in page objects
- ✅ One action per method with proper error handling

### 2. Authentication Setup

The project uses pre-authenticated state files created during global setup for faster test execution.

```typescript
// e2e/fixtures/auth.fixture.ts
import { test as base, Page } from '@playwright/test';
import * as path from 'path';

/**
 * Sign in helper function
 */
export async function signIn(page: Page, userId: string, password: string) {
  await page.goto('/sign-in');
  await page.waitForSelector('[data-testid="user-id-input"]', { timeout: 10000 });
  await page.fill('[data-testid="user-id-input"]', userId);
  await page.fill('[data-testid="password-input"]', password);
  await page.click('[data-testid="sign-in-button"]');
  await page.waitForURL('**/istools', { timeout: 15000 });
}

/**
 * Check if authenticated by verifying cookies
 */
export async function isAuthenticated(page: Page): Promise<boolean> {
  const cookies = await page.context().cookies();
  return cookies.some(c => c.name === 'accountId') && 
         cookies.some(c => c.name === 'userUid');
}
```

### 3. Global Authentication Setup

Global setup authenticates once before all tests and saves the state to `e2e/.auth/user.json`.

```typescript
// e2e/global-setup.ts
import { chromium, FullConfig } from '@playwright/test';
import * as path from 'path';

async function globalSetup(config: FullConfig) {
  const baseURL = config.projects?.[0]?.use?.baseURL || 'http://localhost:3800';
  const authStatePath = path.resolve(process.cwd(), 'e2e/.auth/user.json');
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    const userId = process.env.NEXT_PUBLIC_TEST_USER_ID;
    const password = process.env.NEXT_PUBLIC_TEST_USER_PASSWORD;

    if (userId && password) {
      // Navigate to sign-in page
      await page.goto(`${baseURL}/sign-in`, { waitUntil: 'networkidle' });
      
      // Fill sign-in form
      await page.fill('[data-testid="user-id-input"]', userId);
      await page.fill('[data-testid="password-input"]', password);
      await page.click('[data-testid="sign-in-button"]');
      
      // Wait for authentication
      await page.waitForURL(`${baseURL}/istools`, { timeout: 15000 });
      
      // Save authenticated state
      await page.context().storageState({ path: authStatePath });
      console.log('✅ Authentication state saved');
    }
  } finally {
    await browser.close();
  }
}

export default globalSetup;
```

### 4. Multi-Country Environment Configuration

The application uses environment variables to configure country-specific settings:

```typescript
// Environment Variables (.env.local)
NEXT_PUBLIC_API_URL=https://api-id.accesstrade.co.id
NEXT_PUBLIC_ISTOOLS_URL=https://istools-id.accesstrade.co.id
NEXT_PUBLIC_COUNTRY_CODE=ID
NEXT_PUBLIC_DEFAULT_SELECTED_COUNTRY_CODE=ID
NEXT_PUBLIC_IS_COUNTRY_SELECTION_ENABLED=true

// Test Credentials
NEXT_PUBLIC_TEST_USER_ID=your-test-user@example.com
NEXT_PUBLIC_TEST_USER_PASSWORD=your-password
```

**Multi-Country Support:**
- **Indonesia (ID)**: Default country, ID-specific API endpoints
- **Vietnam (VN)**: VN-specific API endpoints and locale
- **Thailand (TH)**: TH-specific API endpoints and locale

Country configuration is set via environment variables, not separate ports. The dev server runs on a single port (3800) with country determined by `NEXT_PUBLIC_COUNTRY_CODE`.

### 5. BDD Test Structure with SHOULD...WHEN Pattern
```typescript
import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/sign-in.page';

test.describe('Sign-In - Valid Credentials @auth @smoke', () => {
  test('SHOULD authenticate successfully WHEN valid credentials are provided', async ({ page }) => {
    await test.step('Navigate to sign-in page', async () => {
      // given
      const signInPage = new SignInPage(page);
      
      // when
      await signInPage.goto();
      
      // then
      await expect(page).toHaveURL(/\/sign-in/);
    });

    await test.step('Fill in valid credentials', async () => {
      // given
      const signInPage = new SignInPage(page);
      const userId = process.env.NEXT_PUBLIC_TEST_USER_ID!;
      const password = process.env.NEXT_PUBLIC_TEST_USER_PASSWORD!;
      
      // when
      await signInPage.signIn(userId, password);
      
      // then - wait for redirect to istools
      await page.waitForURL('**/istools', { timeout: 15000 });
    });

    await test.step('Verify authentication state', async () => {
      // then - verify cookies are set
      const cookies = await page.context().cookies();
      const hasAccountId = cookies.some(c => c.name === 'accountId');
      const hasUserUid = cookies.some(c => c.name === 'userUid');
      
      expect(hasAccountId).toBe(true);
      expect(hasUserUid).toBe(true);
    });
  });
});
```

## ⚙️ Configuration

### playwright.config.ts
```typescript
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/results.xml' }]
  ],
  
  use: {
    baseURL: 'http://localhost:3800',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },
  
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  
  // Start dev server before tests
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3800',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
  
  // Global setup and teardown
  globalSetup: require.resolve('./e2e/global-setup.ts'),
  globalTeardown: require.resolve('./e2e/global-teardown.ts'),
  
  timeout: 60 * 1000,
  expect: {
    timeout: 10 * 1000,
  },
  
  outputDir: 'test-results/',
});
```

## 🔄 CI/CD Integration

### GitHub Actions
```yaml
name: Playwright E2E Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '22'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
        env:
          NEXT_PUBLIC_API_URL: ${{ secrets.NEXT_PUBLIC_API_URL }}
          NEXT_PUBLIC_ISTOOLS_URL: ${{ secrets.NEXT_PUBLIC_ISTOOLS_URL }}
          NEXT_PUBLIC_COUNTRY_CODE: ${{ secrets.NEXT_PUBLIC_COUNTRY_CODE }}
          NEXT_PUBLIC_TEST_USER_ID: ${{ secrets.NEXT_PUBLIC_TEST_USER_ID }}
          NEXT_PUBLIC_TEST_USER_PASSWORD: ${{ secrets.NEXT_PUBLIC_TEST_USER_PASSWORD }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: test-results
          path: test-results/
```

### Testing Strategy
- **PR**: Smoke tests (@smoke tagged) (~5-10 min)
- **Merge**: Full regression suite (~15-20 min)
- **Nightly**: Complete E2E + performance + visual regression tests
- **Multi-Country**: Configure via environment variables for different deployments

## 🎨 BDD with Playwright

### BDD Test Structure (SHOULD...WHEN Pattern)
```typescript
// tests/auth/sign-in.spec.ts
test.describe('Sign-In - Valid Credentials @auth @smoke', () => {
  test('SHOULD authenticate successfully WHEN valid ID credentials are provided', async ({ page }) => {
    // Given: User is on the sign-in page
    await test.step('Navigate to sign-in page', async () => {
      const signInPage = new SignInPage(page);
      await signInPage.goto();
      expect(await signInPage.isFormVisible()).toBe(true);
    });

    // When: User enters valid credentials
    await test.step('Fill in valid credentials', async () => {
      const signInPage = new SignInPage(page);
      const credentials = TEST_USERS.ID;
      
      await signInPage.fillEmail(credentials.email);
      await signInPage.fillPassword(credentials.password);
      
      expect(await signInPage.getEmailValue()).toBe(credentials.email);
    });

    // And: User clicks the sign-in button
    await test.step('Submit form and verify authentication', async () => {
      const signInPage = new SignInPage(page);
      await signInPage.submit();
      
      // Then: User should be redirected to dashboard
      const hasValidCredentials = hasRealCredentials('ID');
      await page.waitForLoadState('networkidle');
      
      if (hasValidCredentials) {
        const isDashboard = page.url().includes('dashboard');
        const hasAuth = await page.evaluate(() => {
          return !!localStorage.getItem('userUid') && !!localStorage.getItem('secretKey');
        });
        expect(isDashboard || hasAuth).toBe(true);
      }
    });
  });
});
```

### Multi-Country BDD Scenarios
```typescript
// e2e/tests/click-flood-detection/cfd-crud.spec.ts
import { test, expect } from '@playwright/test';
import { CFDPage } from '../../pages/cfd.page';
import { CFDFormModalPage } from '../../pages/cfd-form-modal.page';

test.describe('Click Flood Detection - CRUD Operations @cfd @critical', () => {
  test('SHOULD create new CFD rule WHEN user submits valid data', async ({ page }) => {
    await test.step('Navigate to CFD page', async () => {
      const cfdPage = new CFDPage(page);
      await cfdPage.goto();
      await expect(page).toHaveURL(/\/click-flood-detection/);
    });

    await test.step('Open create rule modal', async () => {
      const cfdPage = new CFDPage(page);
      await cfdPage.clickCreateRuleButton();
      
      const modal = new CFDFormModalPage(page);
      await expect(modal.modalTitle).toBeVisible();
    });

    await test.step('Fill in rule details', async () => {
      const modal = new CFDFormModalPage(page);
      await modal.fillRuleName('Test CFD Rule');
      await modal.selectRuleLevel('campaign');
      await modal.fillThreshold(100);
      await modal.fillTimeWindow(60);
    });

    await test.step('Submit and verify rule created', async () => {
      const modal = new CFDFormModalPage(page);
      await modal.clickSaveButton();
      
      // Verify success message
      await expect(page.locator('[data-testid="success-toast"]')).toBeVisible();
      
      // Verify rule appears in table
      const cfdPage = new CFDPage(page);
      await expect(cfdPage.getRuleByName('Test CFD Rule')).toBeVisible();
    });
  });
});
```

### Test Organization and Tags

Tests are organized by feature and tagged for selective execution:

```typescript
// Test tags
// @auth - Authentication-related tests
// @smoke - Critical path smoke tests
// @cfd - Click Flood Detection tests
// @rank-history - Rank History Report tests
// @navigation - Navigation and layout tests
// @critical - High-priority business-critical tests

// Example usage
test.describe('Click Flood Detection @cfd @critical', () => {
  // Tests here
});

test('SHOULD authenticate successfully @auth @smoke', async ({ page }) => {
  // Test implementation
});
```

**Running Tests by Tag:**
```bash
# Run all smoke tests
npx playwright test --grep @smoke

# Run all CFD tests
npx playwright test --grep @cfd

# Run critical tests only
npx playwright test --grep @critical

# Exclude specific tests
npx playwright test --grep-invert @slow
```

### Feature-Based Test Organization

Tests are organized by feature in the `e2e/tests/` directory:

```
e2e/tests/
├── authentication.spec.ts          # 55 tests - Sign-in, sign-out, route protection
├── navigation.spec.ts              # 8 tests - Sidebar, mobile navigation
├── user-journeys.spec.ts           # 5 tests - End-to-end user workflows
├── click-flood-detection/
│   ├── cfd-crud.spec.ts           # CRUD operations
│   ├── cfd-filters.spec.ts        # Filter and search
│   ├── cfd-status.spec.ts         # Status management
│   └── cfd-bulk-actions.spec.ts   # Bulk operations
└── rank-history/
    ├── rank-search.spec.ts        # Search functionality
    ├── rank-filters.spec.ts       # Filter functionality
    └── rank-export.spec.ts        # Export functionality
```

**Total Test Count:** ~220 tests across all features

## 🧪 Advanced Features

### API Testing with Playwright
```typescript
import { test, expect } from '@playwright/test';

test('API + UI combination - CFD rule creation', async ({ page, request }) => {
  // Setup: Verify API is accessible
  const response = await request.get('/api/click-flood-detection/rules');
  expect(response.ok()).toBeTruthy();
  
  // Test UI
  await page.goto('/istools/click-flood-detection');
  
  // Perform UI actions
  await page.click('[data-testid="create-rule-button"]');
  await page.fill('[data-testid="rule-name-input"]', 'Test Rule');
  await page.click('[data-testid="save-button"]');
  
  // Verify via API
  const rulesResponse = await request.get('/api/click-flood-detection/rules');
  const rules = await rulesResponse.json();
  expect(rules.data.some((r: any) => r.name === 'Test Rule')).toBeTruthy();
});
```

### Visual Regression (Optional)
```typescript
import { test, expect } from '@playwright/test';

test('Visual regression - CFD page', async ({ page }) => {
  await page.goto('/istools/click-flood-detection');
  await page.waitForLoadState('networkidle');
  
  await expect(page).toHaveScreenshot('cfd-page.png', {
    maxDiffPixels: 100,
    fullPage: true,
  });
});
```

**Note:** Visual regression testing is optional and requires baseline screenshots to be generated first.

### Error Handling
```typescript
// Config level
retries: process.env.CI ? 2 : 0,

// Test level
test('Flaky test', async ({ page }) => {
  // Implementation
}, { retries: 3 });
```

## 🎯 Project-Specific Features

### Multi-Country Support
- **Indonesia (ID)**: Default country, ID-specific API endpoints
- **Vietnam (VN)**: VN-specific API endpoints and locale
- **Thailand (TH)**: TH-specific API endpoints and locale
- Configuration via environment variables (`NEXT_PUBLIC_COUNTRY_CODE`)
- Single dev server port (3800) with country determined by env vars

### Authentication Strategy
- Uses real API authentication via sign-in form
- Global setup pre-authenticates and saves state to `e2e/.auth/user.json`
- Authentication state includes cookies (`accountId`, `userUid`, `secretKey`)
- Tests reuse authenticated state for faster execution
- Super sign-in support with AES-256 encryption

### Technology Stack
- **Framework**: Next.js 15 with App Router
- **State Management**: Redux Toolkit with RTK Query
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **Testing**: Playwright for E2E, Jest for unit tests

### Test Organization
- **@auth**: Authentication tests (sign-in, sign-out, super sign-in)
- **@smoke**: Critical path tests for quick validation
- **@cfd**: Click Flood Detection feature tests
- **@rank-history**: Publisher Rank History feature tests
- **@navigation**: Navigation and layout tests
- **@critical**: High-priority business-critical tests

### Selector Strategy
- Prefer `data-testid` attributes for stable selectors
- Format: `data-testid="component-name-element"`
- Examples: `data-testid="user-id-input"`, `data-testid="sign-in-button"`
- Avoid CSS/XPath selectors that break with styling changes
- Use role-based selectors when `data-testid` is not available

## 🎯 Golden Rules

1. **Test Independence**: Each test must run standalone, no dependencies between tests
2. **Stable Selectors**: Use `data-testid` attributes, avoid CSS/XPath selectors
3. **Multi-Country Aware**: Consider country-specific behavior when testing
4. **Clean Test Data**: Use fixtures for mock data, avoid hardcoded values
5. **BDD Naming**: Use SHOULD...WHEN pattern for test descriptions
6. **Fast Feedback**: Smoke tests < 5-10 minutes for quick validation
7. **Parallel First**: Design tests for parallel execution (fully parallel enabled)
8. **Document with Steps**: Use `test.step()` liberally for clarity and debugging
9. **Pre-Authentication**: Reuse global auth state, avoid repeated UI logins
10. **Monitor Flakiness**: Track and fix flaky tests, use retries sparingly
11. **Page Objects**: Keep selectors and page logic in page objects, not specs
12. **Wait Strategies**: Use Playwright's auto-waiting, avoid hard timeouts

## 📚 Essential Commands

### Development Server Commands
```bash
# Start development server (port 3800)
npm run dev

# Build production bundle
npm run build

# Start production server (port 3900)
npm start

# Run linter
npm run lint

# Run unit tests
npm test
npm run test:watch
npm run test:coverage
```

### E2E Testing Commands
```bash
# Run all E2E tests
npm run test:e2e

# Run with UI mode (interactive)
npm run test:e2e:ui

# Debug mode (step through tests)
npm run test:e2e:debug

# Run with visible browser (headed mode)
npm run test:e2e:headed

# Show test report
npm run test:e2e:report

# Generate test code (Codegen)
npx playwright codegen http://localhost:3800

# Run specific test file
npx playwright test e2e/tests/authentication.spec.ts

# Run specific test by name
npx playwright test -g "SHOULD authenticate successfully"

# Run by tag
npx playwright test --grep @smoke
npx playwright test --grep @cfd
npx playwright test --grep @critical

# Run specific browser
npx playwright test --project=chromium

# Run in parallel with specific workers
npx playwright test --workers=4

# Update snapshots
npx playwright test --update-snapshots

# Show trace viewer
npx playwright show-trace trace.zip
```

## 🔗 Key Resources

### Playwright Documentation
- [Playwright Docs](https://playwright.dev)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Page Object Model](https://playwright.dev/docs/pom)
- [Authentication Guide](https://playwright.dev/docs/auth)
- [API Testing](https://playwright.dev/docs/api-testing)

### Project-Specific Resources
- **Project Documentation**: `documents/` folder
- **E2E Documentation**: `e2e/README.md`
- **Test Fixtures**: `e2e/fixtures/`
- **Page Objects**: `e2e/pages/`
- **Environment Config**: `src/lib/environment.ts`
- **API Config**: `src/lib/api-config.ts`

### Next.js & React Specific
- **Next.js Testing**: [Next.js Testing Documentation](https://nextjs.org/docs/testing)
- **React Testing Library**: [Testing Library Docs](https://testing-library.com/docs/react-testing-library/intro)
- **Playwright Docs**: [Playwright Documentation](https://playwright.dev)
- **Redux Toolkit Testing**: [RTK Testing Guide](https://redux-toolkit.js.org/usage/usage-guide#testing)

### Multi-Country Configuration
- **Environment Variables**: `.env.local` file
- **Country Codes**: ID (Indonesia), VN (Vietnam), TH (Thailand)
- **Configuration**: Via `NEXT_PUBLIC_COUNTRY_CODE` environment variable
- **Port Configuration**: Dev (3800), Production (3900)

---

## 💡 Best Practices Summary

1. **Always use `data-testid` attributes** for stable, maintainable selectors
2. **Leverage global authentication** - Don't repeat sign-in in every test
3. **Keep page objects clean** - No assertions, just actions and locators
4. **Use test.step()** for better test organization and debugging
5. **Follow BDD naming** - SHOULD...WHEN pattern for clarity
6. **Test independence** - Each test should run alone without side effects
7. **Parallel execution** - Design tests to run concurrently
8. **Mock data via fixtures** - Keep test data organized and reusable
9. **Tag your tests** - Enable selective test execution
10. **Monitor and fix flakiness** - Reliable tests are valuable tests

---

**Remember**: This is a Next.js 15 application with multi-country support (VN, ID, TH) configured via environment variables. The application uses Redux Toolkit for state management, Next.js App Router for routing, and real API authentication. Always consider country-specific behavior and use the established patterns for consistency across the team.