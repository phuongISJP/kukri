# E2E Playwright Tests

This directory contains end-to-end tests written with Playwright.

## Quick Start

```bash
# Run all tests
npm run test:e2e

# Run tests with UI
npm run test:e2e:ui

# Run specific environment
npm run test:e2e:vn  # Vietnam
npm run test:e2e:id  # Indonesia
npm run test:e2e:th  # Thailand
```

## Directory Structure

```
e2e/
├── pages/                  # Page Object Models
│   ├── base.page.ts       # Base class for all page objects
│   ├── auth/              # Authentication page objects
│   ├── dashboard/         # Dashboard page objects
│   └── reports/           # Report page objects
├── fixtures/              # Test fixtures and mocks
│   ├── authenticated.fixture.ts
│   ├── api-mocks/         # API response mocks
│   └── test-data/         # Test data factories
├── tests/                 # Test specifications
│   ├── auth/              # Authentication tests
│   ├── dashboard/         # Dashboard tests
│   └── reports/           # Report tests
├── setup/                 # Test setup scripts
├── utils/                 # Helper utilities and functions
├── types/                 # TypeScript definitions
└── README.md             # This file
```

## Writing Tests

1. Create a page object in `pages/` (organized by feature)
2. Extend the `BasePage` class
3. Create test specs in `tests/` (organized by feature)
4. Use the page object in your tests

Example:

```typescript
// pages/my-feature/my-page.page.ts
import { Page } from '@playwright/test';
import { BasePage } from '../base.page';

export class MyPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async doSomething() {
    await this.click('button');
  }
}

// tests/my-feature/my-page.spec.ts
import { test, expect } from '../../fixtures/authenticated.fixture';
import { MyPage } from '../../pages/my-feature/my-page.page';

test('should do something', async ({ page }) => {
  const myPage = new MyPage(page);
  await myPage.goto('/my-page');
  await myPage.doSomething();
  // assertions...
});
```

## More Information

See the main [E2E-TESTING.md](../E2E-TESTING.md) documentation for comprehensive guides on:
- Writing tests
- Best practices
- CI/CD integration
- Troubleshooting
