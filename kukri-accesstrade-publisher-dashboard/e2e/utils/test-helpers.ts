/**
 * Test Helper Utilities
 * Provides retry logic and flaky test handling
 */

import { test, expect } from '@playwright/test';

/**
 * Retry a test step multiple times with exponential backoff
 * Useful for handling flaky network requests or timing issues
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  initialDelay: number = 1000
): Promise<T> {
  let lastError: Error | undefined;
  
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, attempt);
        console.log(`Attempt ${attempt + 1} failed, retrying in ${delay}ms...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw lastError;
}

/**
 * Mark a test as flaky - it will be retried if it fails
 * Use this temporarily while fixing the root cause
 */
export function flakyTest(title: string, testFn: Parameters<typeof test>[1]) {
  test(title, async (testInfo) => {
    // Increase retries for this specific test
    testInfo.annotations.push({ type: 'flaky', description: 'Test is known to be flaky' });
    
    // Allow up to 3 retries for flaky tests
    if (testInfo.retry < 3) {
      try {
        await testFn(testInfo);
      } catch (error) {
        console.log(`Flaky test failed on attempt ${testInfo.retry + 1}, will retry...`);
        throw error;
      }
    } else {
      await testFn(testInfo);
    }
  });
}

/**
 * Temporarily skip a test with a reason
 */
export function skipTest(title: string, reason: string, testFn: Parameters<typeof test>[1]) {
  test.skip(title, testFn);
  console.log(`⚠️  Test skipped: ${title}`);
  console.log(`   Reason: ${reason}`);
}

/**
 * Mark a test as expected to fail
 * The test will pass if it fails, and fail if it passes
 */
export function expectedFailTest(title: string, reason: string, testFn: Parameters<typeof test>[1]) {
  test(title, async (testInfo) => {
    testInfo.annotations.push({ 
      type: 'expected-fail', 
      description: reason 
    });
    
    // Mark this test as expected to fail
    test.fail();
    
    await testFn(testInfo);
  });
}
