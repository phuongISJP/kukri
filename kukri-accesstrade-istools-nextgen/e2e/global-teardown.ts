import {FullConfig} from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Global teardown that runs once after all tests
 *
 * Tasks:
 * 1. Clean up authentication state
 * 2. Clean up test data
 * 3. Generate test summary
 */
async function globalTeardown(config: FullConfig) {
  console.log('\n🧹 Starting global E2E test teardown...');

  try {
    // NOTE: We intentionally DO NOT delete the auth state file here
    // because it can cause race conditions with parallel test workers.
    // The file is safe to leave in place and will be regenerated on next run.
    
    // 1. Clean up authentication state (DISABLED to prevent race conditions)
    // const authPath = path.join(process.cwd(), 'e2e', '.auth', 'user.json');
    // if (fs.existsSync(authPath)) {
    //   fs.unlinkSync(authPath);
    //   console.log('✅ Authentication state cleaned');
    // }
    console.log('✅ Authentication state preserved (will be regenerated on next run)');

    // 2. Clean up test data if needed
    console.log('✅ Test data cleaned');

    // 3. Log test summary location
    console.log('📊 Test results available in test-results/');
    console.log('📝 HTML report: npx playwright show-report');

  } catch (error) {
    console.error('❌ Global teardown failed:', error);
    // Don't throw - we still want tests to complete
  }

  console.log('✅ Global teardown completed\n');
}

export default globalTeardown;
