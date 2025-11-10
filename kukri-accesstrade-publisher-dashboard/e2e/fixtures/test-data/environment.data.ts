/**
 * Test data and environment configurations
 *
 * SECURITY NOTE: Environment data objects are now externalized to environment variables
 * as complete JSON objects. Set these in .env.test file or your test environment.
 * These environment variables are REQUIRED and must be set.
 *
 * Required environment variables:
 * - TEST_ID_ENVIRONMENT_DATA (complete ID environment object as JSON)
 * - TEST_VN_ENVIRONMENT_DATA (complete VN environment object as JSON)
 * - TEST_TH_ENVIRONMENT_DATA (complete TH environment object as JSON)
 */

export interface LocalStorageData {
  [key: string]: string;
}

/**
 * Parse required environment data JSON
 * Throws error if environment variable is not set or invalid
 */
function parseRequiredEnvironmentData(envVar: string | undefined, varName: string): LocalStorageData {
  if (!envVar) {
    throw new Error(`Required environment variable ${varName} is not set. Please configure it in your .env.test file.`);
  }

  try {
    return JSON.parse(envVar);
  } catch (error) {
    throw new Error(`Failed to parse environment variable ${varName}: ${error}. Please ensure it contains valid JSON.`);
  }
}

/**
 * Indonesia (ID) environment configuration
 * REQUIRED: Must be set via TEST_ID_ENVIRONMENT_DATA environment variable
 */
export const ID_ENVIRONMENT_DATA: LocalStorageData = parseRequiredEnvironmentData(
  process.env.TEST_ID_ENVIRONMENT_DATA,
  'TEST_ID_ENVIRONMENT_DATA'
);

/**
 * Vietnam (VN) environment configuration
 * REQUIRED: Must be set via TEST_VN_ENVIRONMENT_DATA environment variable
 */
export const VN_ENVIRONMENT_DATA: LocalStorageData = parseRequiredEnvironmentData(
  process.env.TEST_VN_ENVIRONMENT_DATA,
  'TEST_VN_ENVIRONMENT_DATA'
);

/**
 * Thailand (TH) environment configuration
 * REQUIRED: Must be set via TEST_TH_ENVIRONMENT_DATA environment variable
 */
export const TH_ENVIRONMENT_DATA: LocalStorageData = parseRequiredEnvironmentData(
  process.env.TEST_TH_ENVIRONMENT_DATA,
  'TEST_TH_ENVIRONMENT_DATA'
);

/**
 * Get environment data by project name
 */
export function getEnvironmentData(projectName?: string): LocalStorageData {
  console.log(`Getting environment data for project: ${projectName}`);

  if (projectName?.includes('vn')) {
    console.log('Using VN environment data');
    return VN_ENVIRONMENT_DATA;
  } else if (projectName?.includes('id')) {
    console.log('Using ID environment data');
    return ID_ENVIRONMENT_DATA;
  } else if (projectName?.includes('th')) {
    console.log('Using TH environment data');
    return TH_ENVIRONMENT_DATA;
  }

  // Default to ID instead of VN since ID has proper test credentials
  console.log('Using default ID environment data');
  return ID_ENVIRONMENT_DATA;
}

/**
 * Test user credentials
 * Note: These are placeholder credentials for testing form interactions.
 * For actual authentication tests, real credentials should be provided via environment variables.
 */
export const TEST_USERS = {
  ID: {
    email: process.env.TEST_ID_EMAIL || "test_id@example.com",
    password: process.env.TEST_ID_PASSWORD || "TestPassword123!",
    accountId: "22156",
    siteId: "19759",
  },
  VN: {
    email: process.env.TEST_VN_EMAIL || "test_vn@example.com",
    password: process.env.TEST_VN_PASSWORD || "TestPassword123!",
    accountId: "1",  // Update with actual
    siteId: "1",     // Update with actual
  },
  TH: {
    email: process.env.TEST_TH_EMAIL || "test_th@example.com",
    password: process.env.TEST_TH_PASSWORD || "TestPassword123!",
    accountId: "1",  // Update with actual
    siteId: "1",     // Update with actual
  },
};

/**
 * Check if we have real test credentials configured
 */
export function hasRealCredentials(region: 'ID' | 'VN' | 'TH'): boolean {
  switch (region) {
    case 'ID':
      return !!(process.env.TEST_ID_EMAIL && process.env.TEST_ID_PASSWORD);
    case 'VN':
      return !!(process.env.TEST_VN_EMAIL && process.env.TEST_VN_PASSWORD);
    case 'TH':
      return !!(process.env.TEST_TH_EMAIL && process.env.TEST_TH_PASSWORD);
    default:
      return false;
  }
}

/**
 * Check if environment data objects are properly configured
 * These are now required, so this function validates they exist and are valid JSON
 */
export function hasEnvironmentConfig(region: 'ID' | 'VN' | 'TH'): boolean {
  try {
    switch (region) {
      case 'ID':
        return !!(process.env.TEST_ID_ENVIRONMENT_DATA && JSON.parse(process.env.TEST_ID_ENVIRONMENT_DATA));
      case 'VN':
        return !!(process.env.TEST_VN_ENVIRONMENT_DATA && JSON.parse(process.env.TEST_VN_ENVIRONMENT_DATA));
      case 'TH':
        return !!(process.env.TEST_TH_ENVIRONMENT_DATA && JSON.parse(process.env.TEST_TH_ENVIRONMENT_DATA));
      default:
        return false;
    }
  } catch (error) {
    return false;
  }
}

/**
 * Log environment configuration status for debugging
 */
export function logEnvironmentStatus(): void {
  const regions: Array<'ID' | 'VN' | 'TH'> = ['ID', 'VN', 'TH'];

  console.log('=== Environment Configuration Status ===');
  console.log('NOTE: All environment data configurations are now REQUIRED');
  regions.forEach(region => {
    const hasEnvConfig = hasEnvironmentConfig(region);
    const hasCredentials = hasRealCredentials(region);
    console.log(`${region}: Environment Config: ${hasEnvConfig ? '✓' : '✗ REQUIRED'}, Credentials: ${hasCredentials ? '✓' : '✗'}`);
  });
  console.log('========================================');
}
