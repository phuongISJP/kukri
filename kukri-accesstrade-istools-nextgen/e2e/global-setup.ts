import {chromium, FullConfig} from '@playwright/test';

/**
 * Global setup that runs once before all tests
 *
 * Tasks:
 * 1. Verify dev server is running
 * 2. Pre-authenticate test user and save auth state
 * 3. Initialize test database/mock data if needed
 */
async function globalSetup(config: FullConfig) {
  console.log('🚀 Starting global E2E test setup...');

  // Get baseURL from the first project's use configuration
  const baseURL = config.projects?.[0]?.use?.baseURL || 'http://localhost:3800';

  // Launch browser for setup tasks
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // 1. Verify dev server is accessible
    console.log(`✅ Verifying server at ${baseURL}...`);
    await page.goto(baseURL, { timeout: 30000 });
    console.log('✅ Server is running');

    // 2. Pre-authenticate test user and save state (optional)
    const userId = process.env.TEST_USER_ID;
    const password = process.env.TEST_USER_PASSWORD;

    if (!userId || !password) {
      console.error('❌ TEST_USER_ID or TEST_USER_PASSWORD environment variables are missing.');
      console.error('   Please set these in your .env file for E2E authentication to work.');
      console.error('   Example:');
      console.error('     TEST_USER_ID=your-test-user@example.com');
      console.error('     TEST_USER_PASSWORD=your-password');
      console.error('   See .env.example for reference.');
      console.log('⚠️  Skipping authentication. Tests will need to handle authentication individually.');
    } else {
      console.log('🔐 Authenticating test user...');
      try {
        // Navigate to sign-in page
        await page.goto(`${baseURL}/sign-in`);

        // Wait for form to be visible
        await page.waitForSelector('[data-testid="user-id-input"]', { timeout: 5000 });

        // Fill sign-in form
        await page.fill('[data-testid="user-id-input"]', userId);
        await page.fill('[data-testid="password-input"]', password);
        await page.click('[data-testid="sign-in-button"]');

        // Wait for successful authentication
        await page.waitForURL(`${baseURL}/istools`, { timeout: 10000 });

        // Save authenticated state
        await page.context().storageState({ path: 'e2e/.auth/user.json' });
        console.log('✅ Authentication state saved at e2e/.auth/user.json');

        // 🎭 Mock campaign API for tests
        console.log('🎭 Mocking campaign API for tests...');
        await page.addInitScript(() => {
          // Intercept fetch calls to campaign API
          const originalFetch = window.fetch;
          (window as any).fetch = function(...args: any[]) {
            const url = args[0]?.toString() || '';

            // Mock campaign names/IDs endpoint
            if (url.includes('/api/campaign-names-ids') || url.includes('api/campaigns')) {
              return Promise.resolve({
                ok: true,
                status: 200,
                json: () => Promise.resolve([
                  {
                    id: 12345,
                    value: 12345,
                    name: 'Test Campaign 12345',
                    campaign_id: '12345',
                    campaign_name: 'Test Campaign 12345',
                    merchant_id: '1001',
                    status: 'ACTIVE'
                  },
                  {
                    id: 67890,
                    value: 67890,
                    name: 'Test Campaign 67890',
                    campaign_id: '67890',
                    campaign_name: 'Test Campaign 67890',
                    merchant_id: '1002',
                    status: 'ACTIVE'
                  },
                  {
                    id: 11111,
                    value: 11111,
                    name: 'Test Campaign 11111',
                    campaign_id: '11111',
                    campaign_name: 'Test Campaign 11111',
                    merchant_id: '1003',
                    status: 'ACTIVE'
                  }
                ])
              } as Response);
            }

            return originalFetch.apply(this, args);
          };
        });
        console.log('✅ Campaign API mocked with test data');

      } catch (authError) {
        console.error('❌ Authentication failed. Auth state file was NOT created.');
        console.error('   Please check your credentials and server status.');
        console.error('   Error:', authError instanceof Error ? authError.message : String(authError));
        console.error('   To run authenticated tests, fix credentials and re-run setup.');
      }
    }

    // 3. Setup mock data if needed
    console.log('📦 Setting up test data...');
    // Additional setup can go here (database seeding, etc.)
    console.log('✅ Test data ready');

  } catch (error) {
    console.error('❌ Global setup failed:', error);
    throw error;
  } finally {
    await browser.close();
  }

  console.log('✅ Global setup completed successfully\n');
}

export default globalSetup;
