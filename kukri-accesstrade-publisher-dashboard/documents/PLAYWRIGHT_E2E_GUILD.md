# Playwright E2E Testing - Kukri AccessTrade Publisher Dashboard

## 🎯 Testing Strategy: Multi-Region BDD + TDD Hybrid

**BDD Approach** for:
- Critical user journeys (authentication, reports, payments)
- Multi-region functionality (VN, ID, TH)
- Stakeholder collaboration and acceptance criteria

**TDD Approach** for:
- Component interactions
- Form validations
- Edge cases and error handling

## 📁 Project Structure

```
e2e/
├── fixtures/                    # Test data and custom fixtures
│   ├── api-mocks/              # API response mocks
│   ├── test-data/              # Data factories and environment data
│   └── authenticated.fixture.ts # Authentication fixtures
├── pages/                      # Page Object Model
│   ├── auth/                   # Authentication pages
│   ├── dashboard/              # Dashboard pages
│   ├── reports/                # Report pages
│   └── base.page.ts            # Base page class
├── setup/                      # Authentication setup
│   └── auth.setup.ts           # Multi-region auth setup
├── tests/                      # Test specifications
│   ├── auth/                   # Authentication tests
│   ├── reports/                # Report tests
│   └── *.spec.ts              # Other test files
├── types/                      # TypeScript definitions
├── utils/                      # Helper utilities
└── playwright.config.ts        # Playwright configuration
```

## ✅ Core Best Practices

### 1. Page Object Model (POM)
```typescript
export class SignInPage extends BasePage {
  readonly form: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    // Use centralized selectors
    this.form = page.locator(AUTH_SELECTORS.signIn.form);
    this.emailInput = page.locator(AUTH_SELECTORS.signIn.emailInput);
    this.passwordInput = page.locator(AUTH_SELECTORS.signIn.passwordInput);
    this.submitButton = page.locator(AUTH_SELECTORS.signIn.submitButton);
    this.rememberMeCheckbox = page.locator(AUTH_SELECTORS.signIn.rememberMeCheckbox);
    this.errorMessage = page.locator(AUTH_SELECTORS.signIn.errorMessage);
  }

  async signIn(email: string, password: string, rememberMe: boolean = false) {
    await this.waitForFormReady();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    
    if (rememberMe) {
      await this.rememberMeCheckbox.click();
    }
    
    await this.submitButton.click();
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
- ✅ Use centralized selectors from utils/selectors.ts
- ✅ Extend BasePage for common functionality
- ✅ One action per method with proper error handling

### 2. Multi-Region Authentication Fixtures
```typescript
// fixtures/authenticated.fixture.ts
export const test = baseTest.extend<{
  authenticatedPage: Page;
}>({
  authenticatedPage: async ({ browser, baseURL }, use, testInfo) => {
    const projectName = testInfo.project.name;
    const environmentData = getEnvironmentData(projectName);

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
    await page.goto(baseURL || '/');
    await use(page);
  },
});
```

### 3. Multi-Region Authentication Setup
```typescript
// setup/auth.setup.ts
setup('authenticate as ID user', async ({ page, baseURL }) => {
  await page.goto(baseURL || 'http://localhost:4301');
  
  // Use localStorage injection for authentication
  await page.evaluate((environmentData) => {
    Object.entries(environmentData).forEach(([key, value]) => {
      localStorage.setItem(key, String(value));
    });
  }, ID_ENVIRONMENT_DATA);

  await page.reload({ waitUntil: 'domcontentloaded' });
  
  // Verify authentication
  await page.waitForSelector('#site-head', { state: 'visible', timeout: 15000 });
  
  // Save authenticated state
  await page.context().storageState({ 
    path: path.join(authDir, 'id-user.json') 
  });
});
```

### 4. Multi-Region Test Data Management
```typescript
// fixtures/test-data/user.factory.ts
export class UserFactory {
  static createPublisher() {
    return {
      email: 'test-publisher@example.com',
      password: 'TestPassword123!',
      firstName: 'Test',
      lastName: 'Publisher',
      country: 'ID',
    };
  }

  static createInvalidUser() {
    return {
      email: 'invalid@example.com',
      password: 'WrongPassword123!',
    };
  }
}

// fixtures/test-data/environment.data.ts
export const TEST_USERS = {
  ID: {
    email: process.env.TEST_USER_ID || 'test-id@example.com',
    password: process.env.TEST_PASSWORD_ID || 'TestPassword123!',
  },
  VN: {
    email: process.env.TEST_USER_VN || 'test-vn@example.com',
    password: process.env.TEST_PASSWORD_VN || 'TestPassword123!',
  },
  TH: {
    email: process.env.TEST_USER_TH || 'test-th@example.com',
    password: process.env.TEST_PASSWORD_TH || 'TestPassword123!',
  },
};

export const ID_ENVIRONMENT_DATA = {
  userUid: process.env.TEST_USER_UID_ID,
  secretKey: process.env.TEST_SECRET_KEY_ID,
  accountId: process.env.TEST_ACCOUNT_ID_ID,
  locale: 'id',
  // ... other required localStorage data
};
```

### 5. BDD Test Structure with SHOULD...WHEN Pattern
```typescript
test.describe('Sign-In - Valid Credentials @auth @smoke', () => {
  test('SHOULD authenticate successfully WHEN valid ID credentials are provided', async ({ page }) => {
    await test.step('Navigate to sign-in page', async () => {
      // given
      const signInPage = new SignInPage(page);
      
      // when
      await signInPage.goto();
      
      // then
      expect(await signInPage.isFormVisible()).toBe(true);
    });

    await test.step('Fill in valid credentials', async () => {
      // given
      const signInPage = new SignInPage(page);
      const credentials = TEST_USERS.ID;
      
      // when
      await signInPage.fillEmail(credentials.email);
      await signInPage.fillPassword(credentials.password);
      
      // then
      expect(await signInPage.getEmailValue()).toBe(credentials.email);
    });

    await test.step('Submit form and verify authentication', async () => {
      // given
      const signInPage = new SignInPage(page);
      
      // when
      await signInPage.submit();
      
      // then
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

## ⚙️ Configuration

### playwright.config.ts
```typescript
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 2 : 0,
  
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results.json' }],
    ['junit', { outputFile: 'junit.xml' }],
  ],
  
  use: {
    headless: true,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10000,
  },
  
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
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
    strategy:
      matrix:
        region: [ID, VN, TH]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run "test:e2e:${{ matrix.region }}"
        env:
          TEST_USER_ID: ${{ secrets.TEST_USER_ID }}
          TEST_PASSWORD_ID: ${{ secrets.TEST_PASSWORD_ID }}
          TEST_USER_VN: ${{ secrets.TEST_USER_VN }}
          TEST_PASSWORD_VN: ${{ secrets.TEST_PASSWORD_VN }}
          TEST_USER_TH: ${{ secrets.TEST_USER_TH }}
          TEST_PASSWORD_TH: ${{ secrets.TEST_PASSWORD_TH }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report-${{ matrix.region }}
          path: playwright-report/
```

### Multi-Region Testing Strategy
- **PR**: Smoke tests for ID region (~5 min)
- **Merge**: Full regression suite for all regions (~45 min)
- **Nightly**: Complete E2E + performance + visual regression tests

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

### Multi-Region BDD Scenarios
```typescript
// tests/reports/conversion-report.spec.ts
test.describe('Conversion Report - Multi-Region @reports @critical', () => {
  test('SHOULD display conversion data WHEN user views reports for ID region', async ({ authenticatedPage }) => {
    await test.step('Navigate to conversion reports', async () => {
      await authenticatedPage.goto('/dashboard/sites/reports/conversion');
      await expect(authenticatedPage.locator('[data-testid="conversion-report"]')).toBeVisible();
    });

    await test.step('Verify region-specific data is loaded', async () => {
      const reportData = await authenticatedPage.locator('[data-testid="report-data"]').textContent();
      expect(reportData).toContain('ID'); // Indonesia specific data
    });

    await test.step('Apply date range filter', async () => {
      const datePicker = new DateRangePicker(authenticatedPage);
      await datePicker.selectLast30Days();
      await datePicker.applyFilter();
    });

    await test.step('Verify filtered results', async () => {
      await expect(authenticatedPage.locator('[data-testid="loading"]')).not.toBeVisible();
      await expect(authenticatedPage.locator('[data-testid="conversion-count"]')).toBeVisible();
    });
  });
});
```

### BDD Helper Functions
```typescript
// utils/bdd-helpers.ts
export class BDDHelpers {
  static async givenUserIsOnPage(page: Page, pageName: string) {
    await test.step(`Given user is on ${pageName}`, async () => {
      const pageMap = {
        'sign-in': () => new SignInPage(page).goto(),
        'dashboard': () => new DashboardPage(page).goto(),
        'reports': () => new ReportsPage(page).goto(),
      };
      
      await pageMap[pageName]();
    });
  }

  static async whenUserPerformsAction(page: Page, action: string, data?: any) {
    await test.step(`When user ${action}`, async () => {
      const actionMap = {
        'enters valid credentials': () => new SignInPage(page).signIn(TEST_USERS.ID.email, TEST_USERS.ID.password),
        'clicks submit button': () => new SignInPage(page).submit(),
        'selects date range': () => new DateRangePicker(page).selectLast30Days(),
        'applies filter': () => new FilterComponent(page).apply(),
      };
      
      await actionMap[action]();
    });
  }

  static async thenUserShouldSee(page: Page, expected: string) {
    await test.step(`Then user should see ${expected}`, async () => {
      const expectationMap = {
        'dashboard': () => expect(page.url()).toContain('dashboard'),
        'success message': () => expect(page.locator('[data-testid="success-message"]')).toBeVisible(),
        'error message': () => expect(page.locator('[data-testid="error-message"]')).toBeVisible(),
        'report data': () => expect(page.locator('[data-testid="report-data"]')).toBeVisible(),
      };
      
      await expectationMap[expected]();
    });
  }
}
```

### BDD Test Tags and Organization
```typescript
// Test organization by BDD scenarios
test.describe('User Authentication @auth', () => {
  test.describe('Sign-In Flow @smoke', () => {
    test('SHOULD authenticate successfully WHEN valid credentials provided');
    test('SHOULD show error WHEN invalid credentials provided');
    test('SHOULD remember user WHEN remember me is checked');
  });
  
  test.describe('Sign-Up Flow @critical', () => {
    test('SHOULD create account WHEN valid registration data provided');
    test('SHOULD validate email format WHEN invalid email entered');
  });
});

test.describe('Report Generation @reports', () => {
  test.describe('Conversion Reports @critical', () => {
    test('SHOULD display data WHEN valid date range selected');
    test('SHOULD filter results WHEN specific campaign selected');
  });
});
```

## 🧪 Advanced Features

### API Testing
```typescript
test('API + UI combination', async ({ page, request }) => {
  // Setup via API
  const product = await request.post('/api/products', {
    data: ProductFactory.createProduct(),
  });
  
  // Test UI
  await page.goto('/products');
  await page.getByText(product.name).click();
  
  // Verify via API
  const cart = await request.get('/api/cart');
  expect(await cart.json()).toHaveLength(1);
});
```

### Visual Regression
```typescript
test('Visual test', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage.png', {
    maxDiffPixels: 100,
  });
});
```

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

### Multi-Region Support
- **Vietnam (VN)**: Port 4201, Vietnamese locale, VN-specific features
- **Indonesia (ID)**: Port 4301, Indonesian locale, ID-specific features  
- **Thailand (TH)**: Port 4401, Thai locale, TH-specific features

### Authentication Strategy
- Uses localStorage injection for authentication (no real API calls)
- Environment-specific test data in `fixtures/test-data/environment.data.ts`
- Setup projects create authenticated state files for reuse

### Test Organization
- **@auth**: Authentication-related tests (sign-in, sign-up, account-activation)
- **@smoke**: Critical path tests for quick validation
- **@reports**: Report generation and filtering tests
- **@critical**: High-priority user journeys

### Selector Strategy
- Centralized selectors in `utils/selectors.ts`
- Avoid CSS/XPath selectors in favor of data attributes
- Use role-based selectors when possible

## 🎯 Golden Rules

1. **Test Independence**: Each test must run standalone
2. **Centralized Selectors**: Use utils/selectors.ts, avoid inline selectors
3. **Multi-Region Aware**: Consider region-specific behavior in tests
4. **Clean Data**: Use factories for test data, avoid hardcoded values
5. **BDD Naming**: Use SHOULD...WHEN pattern for test descriptions
6. **Fast Feedback**: Smoke tests < 5 minutes per region
7. **Parallel First**: Design for parallel execution across regions
8. **Document with Steps**: Use test.step() liberally for clarity
9. **localStorage Auth**: Use localStorage injection, not UI login
10. **Monitor Flakiness**: Track and fix flaky tests, especially cross-region

## 📚 Essential Commands

### Development Server Commands
```bash
# Start development servers for each region
npm run "start VN dev"    # Vietnam (port 4200)
npm run "start ID dev"    # Indonesia (port 4300)  
npm run "start TH dev"    # Thailand (port 4400)

# Start staging servers for E2E testing
npm run "start VN staging"  # Vietnam (port 4201)
npm run "start ID staging"  # Indonesia (port 4301)
npm run "start TH staging"  # Thailand (port 4401)
```

### E2E Testing Commands
```bash
# Run all E2E tests
npm run test:e2e

# Run tests for specific region
npm run test:e2e:vn    # Vietnam only
npm run test:e2e:id    # Indonesia only
npm run test:e2e:th    # Thailand only

# Run with UI
npm run test:e2e:ui

# Debug mode
npm run test:e2e:debug

# Run with visible browser
npm run test:e2e:headed

# Show test report
npm run test:e2e:report

# Generate test code
npm run test:e2e:codegen

# Run specific test file
npx playwright test e2e/tests/auth/sign-in.spec.ts

# Run by tag
npx playwright test --grep @smoke
npx playwright test --grep @auth

# Update snapshots
npx playwright test --update-snapshots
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
- **Test Data**: `e2e/fixtures/test-data/`
- **Page Objects**: `e2e/pages/`
- **Selectors**: `e2e/utils/selectors.ts`
- **Environment Config**: `src/environments/`

### Angular-Specific
- **Angular Testing Guide**: [Angular Testing](https://angular.io/guide/testing)
- **NgRx Testing**: [NgRx Testing](https://ngrx.io/guide/store/testing)
- **Angular Material Testing**: [Material Testing](https://material.angular.io/guide/testing)

### Multi-Region Testing
- **Environment Files**: `src/environments/environment.*.ts`
- **Build Commands**: See `package.json` scripts
- **Port Configuration**: VN(4201), ID(4301), TH(4401)

---

**Remember**: This is a multi-region Angular application with localStorage-based authentication. Always consider region-specific behavior and use the established patterns for consistency across the team.