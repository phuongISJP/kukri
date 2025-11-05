# E2E Tests

End-to-end tests for AccessTrade ISTools NextGen using Playwright.

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Set Up Test Credentials (Required for Authenticated Tests)

Create a `.env` file in the project root with valid test credentials:

```bash
TEST_USER_ID=your-test-user-id
TEST_USER_PASSWORD=your-test-password
```

**Important:** Without valid credentials, authenticated tests will be skipped.

## Running Tests

### Run All E2E Tests

```bash
npm run test:e2e
```

### Run Specific Test Suite

```bash
npx playwright test e2e/tests/high-priority/
```

### Run Tests in UI Mode (Interactive)

```bash
npx playwright test --ui
```

### Run Tests in Headed Mode (See Browser)

```bash
npx playwright test --headed
```

### Run Tests on Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Structure

```
e2e/
├── fixtures/           # Test fixtures and utilities
│   └── auth.fixture.ts # Authentication helpers
├── pages/              # Page Object Models
│   └── cfd.page.ts     # CFD page objects
├── tests/              # Test files
│   └── high-priority/  # High priority tests
└── global-setup.ts     # Global test setup
└── global-teardown.ts  # Global test teardown
```

## Authentication

### Pre-authenticated Tests

Tests using the `authenticatedPage` fixture require valid credentials:

```typescript
test('my test', async ({ authenticatedPage }) => {
  // This test requires TEST_USER_ID and TEST_USER_PASSWORD
});
```

### Manual Authentication in Tests

For tests that need to authenticate manually:

```typescript
import { signIn } from '../fixtures/auth.fixture';

test('my test', async ({ page }) => {
  await signIn(page, 'user-id', 'password');
  // Continue test...
});
```

### Unauthenticated Tests

Tests using the regular `page` fixture don't require credentials:

```typescript
test('my test', async ({ page }) => {
  // This test doesn't require authentication
});
```

## Debugging

### View Test Report

```bash
npx playwright show-report
```

### Debug Specific Test

```bash
npx playwright test --debug e2e/tests/high-priority/01-auth-navigation.spec.ts
```

### Generate Trace

```bash
npx playwright test --trace on
```

## Best Practices

1. **Use Page Objects**: Keep selectors and page logic in page objects
2. **Use Test Fixtures**: Leverage fixtures for common setup
3. **Use data-testid**: Prefer `data-testid` selectors over CSS/text
4. **Keep Tests Independent**: Each test should be able to run standalone
5. **Clean Up**: Use afterEach hooks to clean up test data
6. **Use Meaningful Names**: Test names should describe what they verify

## Troubleshooting

### Tests Timing Out

- Ensure dev server is running: `npm run dev`
- Increase timeout in test: `test.setTimeout(60000)`
- Check if selectors are correct

### Authentication Failing

- Verify `TEST_USER_ID` and `TEST_USER_PASSWORD` are correct
- Check that dev server is accessible
- Ensure auth state file exists: `e2e/.auth/user.json`

### Tests Skipped

- Check if valid test credentials are set
- Some tests require authentication and will skip without credentials
