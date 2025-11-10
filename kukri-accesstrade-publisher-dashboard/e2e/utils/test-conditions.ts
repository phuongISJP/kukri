/**
 * Conditional Test Execution
 * Skip tests based on environment or other conditions
 */

import { test } from '@playwright/test';

/**
 * Skip slow tests in CI if needed
 */
export function skipInCI(title: string, testFn: Parameters<typeof test>[1]) {
  if (process.env.CI) {
    test.skip(title, testFn);
  } else {
    test(title, testFn);
  }
}

/**
 * Only run tests in specific regions
 */
export function onlyForRegion(
  region: 'ID' | 'VN' | 'TH',
  title: string,
  testFn: Parameters<typeof test>[1]
) {
  const currentRegion = process.env.TEST_REGION;
  
  if (currentRegion === region) {
    test(title, testFn);
  } else {
    test.skip(title, testFn);
  }
}

/**
 * Skip tests that require real API (run only with mocks)
 */
export function skipWithoutMocks(title: string, testFn: Parameters<typeof test>[1]) {
  const useMocks = process.env.USE_MOCKS !== 'false';
  
  if (!useMocks) {
    test.skip(title, testFn);
  } else {
    test(title, testFn);
  }
}

/**
 * Run test with custom retry logic
 */
export function testWithRetry(
  title: string,
  testFn: Parameters<typeof test>[1],
  maxRetries: number = 3
) {
  test(title, async (testInfo) => {
    // Set custom retry count for this test
    if (testInfo.retry < maxRetries) {
      try {
        await testFn(testInfo);
      } catch (error) {
        console.log(`Test failed on attempt ${testInfo.retry + 1}/${maxRetries}`);
        throw error;
      }
    } else {
      await testFn(testInfo);
    }
  });
}
