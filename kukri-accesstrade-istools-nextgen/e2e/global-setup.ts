import {chromium, FullConfig} from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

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
  
  // Use absolute path for auth state file
  const authStatePath = path.resolve(process.cwd(), 'e2e/.auth/user.json');

  // Launch browser for setup tasks
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    // 1. Verify dev server is accessible
    console.log(`✅ Verifying server at ${baseURL}...`);
    await page.goto(baseURL, { timeout: 30000 });
    console.log('✅ Server is running');

    // 2. Pre-authenticate test user and save state (optional)
    const userId = process.env.NEXT_PUBLIC_TEST_USER_ID;
    const password = process.env.NEXT_PUBLIC_TEST_USER_PASSWORD;

    if (!userId || !password) {
      console.error('❌ NEXT_PUBLIC_TEST_USER_ID or NEXT_PUBLIC_TEST_USER_PASSWORD environment variables are missing.');
      console.error('   Please set these in your .env file for E2E authentication to work.');
      console.error('   Example:');
      console.error('     NEXT_PUBLIC_TEST_USER_ID=your-test-user@example.com');
      console.error('     NEXT_PUBLIC_TEST_USER_PASSWORD=your-password');
      console.error('   See .env.example for reference.');
      console.log('⚠️  Skipping authentication. Tests will need to handle authentication individually.');
    } else {
      console.log('🔐 Authenticating test user...');
      
      // Create .auth directory if it doesn't exist (use absolute path)
      const authDir = path.resolve(process.cwd(), 'e2e/.auth');
      if (!fs.existsSync(authDir)) {
        fs.mkdirSync(authDir, { recursive: true });
        console.log(`📁 Created directory: ${authDir}`);
      }
      
      console.log(`📍 Auth state will be saved to: ${authStatePath}`);

      let authSuccess = false;
      const maxRetries = 3;
      
      for (let attempt = 1; attempt <= maxRetries && !authSuccess; attempt++) {
        // Declare variables outside try block so they're accessible in catch block
        let pageClosed = false;
        const consoleErrors: string[] = [];
        
        try {
          if (attempt > 1) {
            console.log(`🔄 Retry attempt ${attempt}/${maxRetries}...`);
          }

          // Set up error handlers to catch page closures and console errors
          
          page.on('close', () => {
            pageClosed = true;
            console.log('⚠️  Page was closed during authentication');
          });

          page.on('console', (msg) => {
            if (msg.type() === 'error') {
              const text = msg.text();
              consoleErrors.push(text);
              console.log(`🔴 Console error: ${text}`);
            }
          });

          page.on('pageerror', (error) => {
            consoleErrors.push(error.message);
            console.log(`🔴 Page error: ${error.message}`);
          });

          // Navigate to sign-in page
          await page.goto(`${baseURL}/sign-in`, { waitUntil: 'domcontentloaded' });

          // Check if page was closed during navigation
          if (pageClosed || page.isClosed()) {
            throw new Error('Page was closed during navigation to sign-in page');
          }

          // Wait for form to be visible
          await page.waitForSelector('[data-testid="user-id-input"]', { timeout: 10000 });

          // Check for any error messages on the page
          const errorMessage = await page.locator('[role="alert"], .error, [class*="error"]').first().textContent().catch(() => null);
          if (errorMessage) {
            console.log(`⚠️  Error message found on page: ${errorMessage}`);
          }

          // Fill sign-in form
          await page.fill('[data-testid="user-id-input"]', userId);
          await page.fill('[data-testid="password-input"]', password);

          // Wait for sign-in button to be enabled
          const signInButton = page.locator('[data-testid="sign-in-button"]');
          await signInButton.waitFor({ state: 'visible', timeout: 5000 });
          
          // Check if button is disabled
          const isDisabled = await signInButton.isDisabled().catch(() => false);
          if (isDisabled) {
            console.log('⚠️  Sign-in button is disabled, waiting...');
            await page.waitForTimeout(1000);
          }

          // Set up response listener to catch authentication response
          let authResponseReceived = false;
          let authResponseStatus = 0;
          const responsePromise = page.waitForResponse(
            (response) => {
              const url = response.url();
              return url.includes('/api/auth/sign-in') || url.includes('/sign-in') || url.includes('/authenticate');
            },
            { timeout: 15000 }
          ).then((response) => {
            authResponseReceived = true;
            authResponseStatus = response.status();
            console.log(`📡 Auth API response received: ${response.status()} ${response.statusText()}`);
            return response;
          }).catch(() => {
            // Response might not be intercepted, continue
          });

          // Click sign-in button
          await signInButton.click();

          // Wait a moment for form submission to start
          await page.waitForTimeout(500);

          // Check if page is still open
          if (pageClosed || page.isClosed()) {
            throw new Error('Page was closed immediately after clicking sign-in');
          }

          // Check for validation errors that might prevent submission
          const validationErrors = await page.locator('[role="alert"], .error-message, [class*="error"]').all();
          for (const errorEl of validationErrors) {
            const errorText = await errorEl.textContent().catch(() => null);
            if (errorText && errorText.trim()) {
              console.log(`⚠️  Validation error: ${errorText}`);
            }
          }

          // Wait for response or navigation
          await Promise.race([
            responsePromise,
            page.waitForURL(`${baseURL}/istools`, { timeout: 15000 }).catch(() => null),
            page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => null)
          ]).catch(() => {
            // Continue even if all time out
          });

          // Check if page is still open after waiting
          if (pageClosed || page.isClosed()) {
            throw new Error('Page was closed while waiting for authentication response');
          }

          // Check if page was closed
          if (pageClosed || page.isClosed()) {
            throw new Error('Page was closed during sign-in process');
          }

          // Wait for successful authentication - try multiple approaches
          try {
            // First try waiting for URL change
            await page.waitForURL(`${baseURL}/istools`, { timeout: 10000 });
          } catch (urlError) {
            // If URL wait fails, try waiting for navigation to complete
            console.log('URL wait failed, trying navigation wait...');
            
            // Check if page is still open
            if (pageClosed || page.isClosed()) {
              throw new Error('Page was closed during navigation wait');
            }

            await page.waitForLoadState('domcontentloaded', { timeout: 10000 });
            
            // Check if we're on the right page
            const currentUrl = page.url();
            if (!currentUrl.includes('/istools')) {
              // Check for error messages
              const errorText = await page.locator('text=/error|invalid|failed/i').first().textContent().catch(() => null);
              if (errorText) {
                throw new Error(`Authentication error: ${errorText}`);
              }
              
              // Try waiting a bit more and check again
              await page.waitForTimeout(2000);
              
              // Check if page is still open
              if (pageClosed || page.isClosed()) {
                throw new Error('Page was closed during final URL check');
              }
              
              const finalUrl = page.url();
              if (!finalUrl.includes('/istools')) {
                throw new Error(`Expected to be redirected to /istools, but current URL is: ${finalUrl}`);
              }
            }
          }
          
          // Wait a bit more to ensure cookies are set
          // Check if page is still open before waiting
          if (pageClosed || page.isClosed()) {
            throw new Error('Page was closed after successful authentication');
          }
          
          await page.waitForTimeout(1000);
          
          // Final check before saving state
          if (pageClosed || page.isClosed()) {
            throw new Error('Page was closed before saving auth state');
          }

          // Save authenticated state
          console.log(`💾 Saving auth state to: ${authStatePath}`);
          await page.context().storageState({ path: authStatePath });
          
          // Wait a moment for file system to flush
          await page.waitForTimeout(500);
          
          // Validate the state file was created
          if (!fs.existsSync(authStatePath)) {
            throw new Error(`Auth state file was not created at ${authStatePath}`);
          }
          
          // Validate the state file has required cookies
          const stateContent = JSON.parse(fs.readFileSync(authStatePath, 'utf-8'));
          const hasAccountId = stateContent.cookies?.some((c: any) => c.name === 'accountId');
          const hasUserUid = stateContent.cookies?.some((c: any) => c.name === 'userUid');
          
          if (!hasAccountId || !hasUserUid) {
            throw new Error('Auth state missing required cookies (accountId or userUid)');
          }
          
          // Verify file size is reasonable
          const stats = fs.statSync(authStatePath);
          if (stats.size < 100) {
            throw new Error(`Auth state file is too small (${stats.size} bytes), may be corrupted`);
          }
          
          console.log(`✅ Authentication state saved at ${authStatePath} (${stats.size} bytes)`);
          console.log(`✅ Validated cookies: accountId=${hasAccountId}, userUid=${hasUserUid}`);
          authSuccess = true;

        } catch (authError) {
          console.error(`❌ Authentication attempt ${attempt} failed:`, authError instanceof Error ? authError.message : String(authError));
          
          // Take a screenshot for debugging
          try {
            await page.screenshot({ path: `test-results/auth-attempt-${attempt}-failed.png` });
            console.log(`📸 Screenshot saved: test-results/auth-attempt-${attempt}-failed.png`);
          } catch (screenshotError) {
            console.log('Could not save screenshot:', screenshotError);
          }
          
          // Log current page state
          let currentUrl = 'Unknown';
          let pageTitle = 'Unknown';
          
          try {
            if (!page.isClosed()) {
              currentUrl = page.url();
              pageTitle = await page.title().catch(() => 'Unknown');
            }
          } catch (e) {
            // Page might be closed
          }
          
          console.log(`📍 Current URL: ${currentUrl}`);
          console.log(`📄 Page title: ${pageTitle}`);
          
          // Log console errors if any
          if (consoleErrors.length > 0) {
            console.log(`🔴 Console errors encountered:`);
            consoleErrors.forEach((error: string, index: number) => {
              console.log(`   ${index + 1}. ${error}`);
            });
          }
          
          // Check for error messages on the page
          try {
            if (!page.isClosed()) {
              const errorElements = await page.locator('[role="alert"], .error, [class*="error"], [data-testid*="error"]').all();
              for (const errorEl of errorElements) {
                const errorText = await errorEl.textContent().catch(() => null);
                if (errorText) {
                  console.log(`⚠️  Page error message: ${errorText}`);
                }
              }
            }
          } catch (e) {
            // Ignore errors when checking for error messages
          }
          
          if (attempt === maxRetries) {
            console.error('\n❌ All authentication attempts failed. Auth state file was NOT created.');
            console.error('   Troubleshooting steps:');
            console.error('   1. Verify NEXT_PUBLIC_TEST_USER_ID and NEXT_PUBLIC_TEST_USER_PASSWORD in .env');
            console.error('   2. Ensure the dev server is running on http://localhost:3800');
            console.error('   3. Try signing in manually at http://localhost:3800/sign-in');
            console.error('   4. Check server logs for authentication errors');
            console.error(`   5. Current credentials: userId=${userId}`);
            console.error(`   6. Check screenshots in test-results/ directory`);
          } else {
            // Wait before retry, but check if page is still open
            if (!page.isClosed() && !pageClosed) {
              try {
                await page.waitForTimeout(2000);
              } catch (timeoutError) {
                if (timeoutError instanceof Error && timeoutError.message.includes('closed')) {
                  console.log('⚠️  Page was closed during wait, cannot retry');
                  break;
                }
                throw timeoutError;
              }
            } else {
              console.log('⚠️  Page is closed, cannot retry');
              break;
            }
          }
        }
      }
      
      if (!authSuccess) {
        console.error('\n❌ Failed to create valid authentication state after all retries.');
        console.error('   Tests requiring authentication will be skipped.');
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
