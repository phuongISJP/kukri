/**
 * Test Data Factories - Central Export
 *
 * This file exports all test data factories and types for easy importing.
 *
 * Usage:
 * ```typescript
 * import { UserFactory, ConversionFactory, ID_ENVIRONMENT_DATA } from '../fixtures/test-data';
 *
 * const user = UserFactory.createPublisher();
 * const conversion = ConversionFactory.createConversion();
 * ```
 */

// Environment Data
export {
  LocalStorageData,
  ID_ENVIRONMENT_DATA,
  VN_ENVIRONMENT_DATA,
  TH_ENVIRONMENT_DATA,
  TEST_USERS,
  getEnvironmentData,
  hasRealCredentials,
} from './environment.data';

// User Factory
export {
  UserFactory,
  TestUser,
  PublisherAccount,
} from './user.factory';

// Conversion Factory
export {
  ConversionFactory,
  ConversionData,
  CampaignData,
  FieldPreferencesData,
  DeviceData,
  FieldName,
  VALID_FIELD_NAMES,
} from './conversion.factory';
