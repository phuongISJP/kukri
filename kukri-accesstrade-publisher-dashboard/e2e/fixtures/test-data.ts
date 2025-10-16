/**
 * Test data and environment configurations
 */

export interface LocalStorageData {
  [key: string]: string;
}

/**
 * Indonesia (ID) environment configuration
 */
export const ID_ENVIRONMENT_DATA: LocalStorageData = {
  canShowNoActiveSitePopup: "1",
  countDownDate: "1757319683829",
  errorBackupLog: "",
  isAppRunning: "1",
  isReloaded: "1",
  isSingleSignOn: "0",
  locale: "en",
  referralUrl: "http://localhost:4301/",
  theMomentOfGettingApiTimestamp: "1758597678",
  timestampApi: "1758597678",
  secretKey: "8s2bf7000010360s2856d369b1460132",
  userUid: "396662u85u73w9x86suvswssss21vt64",
  accountId: "22156",
  currentSiteId: "19759",
  zoneId: "Asia/Singapore",
};

/**
 * Vietnam (VN) environment configuration
 * TODO: Update with actual VN environment data
 */
export const VN_ENVIRONMENT_DATA: LocalStorageData = {
  canShowNoActiveSitePopup: "1",
  countDownDate: "1757319683829",
  errorBackupLog: "",
  isAppRunning: "1",
  isReloaded: "1",
  isSingleSignOn: "0",
  locale: "vi",
  referralUrl: "http://localhost:4200/",
  theMomentOfGettingApiTimestamp: "1758597678",
  timestampApi: "1758597678",
  secretKey: "",  // Update with actual VN key
  userUid: "",    // Update with actual VN user
  accountId: "0",   // Update with actual account ID
  currentSiteId: "0", // Update with actual site ID
  zoneId: "Asia/Ho_Chi_Minh",
};

/**
 * Thailand (TH) environment configuration
 * TODO: Update with actual TH environment data
 */
export const TH_ENVIRONMENT_DATA: LocalStorageData = {
  canShowNoActiveSitePopup: "1",
  countDownDate: "1757319683829",
  errorBackupLog: "",
  isAppRunning: "1",
  isReloaded: "1",
  isSingleSignOn: "0",
  locale: "th",
  referralUrl: "http://localhost:4400/",
  theMomentOfGettingApiTimestamp: "1758597678",
  timestampApi: "1758597678",
  secretKey: "",  // Update with actual TH key
  userUid: "",    // Update with actual TH user
  accountId: "0",   // Update with actual account ID
  currentSiteId: "0", // Update with actual site ID
  zoneId: "Asia/Bangkok",
};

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
 * Test user credentials (example - update with actual credentials)
 */
export const TEST_USERS = {
  ID: {
    email: "test_id@example.com",
    password: "TestPassword123!",
    accountId: "22156",
    siteId: "19759",
  },
  VN: {
    email: "test_vn@example.com",
    password: "TestPassword123!",
    accountId: "0",  // Update with actual
    siteId: "0",     // Update with actual
  },
  TH: {
    email: "test_th@example.com",
    password: "TestPassword123!",
    accountId: "0",  // Update with actual
    siteId: "0",     // Update with actual
  },
};
