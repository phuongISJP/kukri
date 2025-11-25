import { Page } from '@playwright/test';

declare global {
  namespace PlaywrightTest {
    interface TestArgs {
      authenticatedPage: Page;
    }
  }
}

export { };