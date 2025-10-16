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
e2e-playwright/
├── fixtures/           # Page Object Models and test fixtures
│   ├── base-page.ts   # Base class for all page objects
│   └── pages/         # Page-specific page objects
├── tests/             # Test specifications
├── utils/             # Helper utilities and functions
└── README.md          # This file
```

## Writing Tests

1. Create a page object in `fixtures/pages/`
2. Extend the `BasePage` class
3. Create test specs in `tests/`
4. Use the page object in your tests

Example:

```typescript
// fixtures/pages/my-page.page.ts
import { Page } from '@playwright/test';
import { BasePage } from '../base-page';

export class MyPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async doSomething() {
    await this.click('button');
  }
}

// tests/my-page.spec.ts
import { test, expect } from '@playwright/test';
import { MyPage } from '../fixtures/pages/my-page.page';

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
