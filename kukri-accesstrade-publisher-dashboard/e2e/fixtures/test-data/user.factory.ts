/**
 * User Test Data Factory
 *
 * Provides factory methods for generating test user data
 * for authentication and user management testing.
 *
 * Usage:
 * ```typescript
 * const user = UserFactory.createPublisher();
 * const customUser = UserFactory.createPublisher({ email: 'custom@example.com' });
 * ```
 */

export interface TestUser {
  email: string;
  password: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  accountId?: string;
  siteId?: string;
}

export interface PublisherAccount {
  accountId: string;
  accountName: string;
  email: string;
  country: 'VN' | 'ID' | 'TH';
  userUid: string;
  secretKey: string;
  currentSiteId: string;
  locale: string;
}

/**
 * User Factory for creating test user data
 */
export class UserFactory {
  private static counter = 0;

  /**
   * Generate a unique email address for testing
   */
  static generateUniqueEmail(prefix: string = 'test'): string {
    const timestamp = Date.now();
    this.counter++;
    return `${prefix}_${timestamp}_${this.counter}@example.com`;
  }

  /**
   * Generate a random username
   */
  static generateUsername(prefix: string = 'user'): string {
    const timestamp = Date.now();
    this.counter++;
    return `${prefix}_${timestamp}_${this.counter}`;
  }

  /**
   * Create a test publisher user
   */
  static createPublisher(overrides: Partial<TestUser> = {}): TestUser {
    return {
      email: this.generateUniqueEmail('publisher'),
      password: 'TestPassword123!',
      username: this.generateUsername('publisher'),
      firstName: 'Test',
      lastName: 'Publisher',
      accountId: String(Math.floor(Math.random() * 100000)),
      siteId: String(Math.floor(Math.random() * 100000)),
      ...overrides,
    };
  }

  /**
   * Create a test user with specific region
   */
  static createRegionalUser(region: 'VN' | 'ID' | 'TH', overrides: Partial<TestUser> = {}): TestUser {
    const regionSuffix = region.toLowerCase();
    return {
      email: this.generateUniqueEmail(`publisher_${regionSuffix}`),
      password: 'TestPassword123!',
      username: this.generateUsername(`publisher_${regionSuffix}`),
      firstName: 'Test',
      lastName: `Publisher ${region}`,
      accountId: String(Math.floor(Math.random() * 100000)),
      siteId: String(Math.floor(Math.random() * 100000)),
      ...overrides,
    };
  }

  /**
   * Create a publisher account with full details
   */
  static createPublisherAccount(
    region: 'VN' | 'ID' | 'TH',
    overrides: Partial<PublisherAccount> = {}
  ): PublisherAccount {
    const localeMap = {
      VN: 'vi',
      ID: 'en',
      TH: 'th',
    };

    return {
      accountId: String(Math.floor(Math.random() * 100000)),
      accountName: `Test Publisher ${region} ${Date.now()}`,
      email: this.generateUniqueEmail(`publisher_${region.toLowerCase()}`),
      country: region,
      userUid: this.generateRandomHash(32),
      secretKey: this.generateRandomHash(32),
      currentSiteId: String(Math.floor(Math.random() * 100000)),
      locale: localeMap[region],
      ...overrides,
    };
  }

  /**
   * Create a user for sign-up testing
   */
  static createSignUpUser(overrides: Partial<TestUser> = {}): TestUser {
    return {
      email: this.generateUniqueEmail('signup'),
      password: 'SignUp123!@#',
      username: this.generateUsername('signup'),
      firstName: 'New',
      lastName: 'User',
      ...overrides,
    };
  }

  /**
   * Create an invalid user for negative testing
   */
  static createInvalidUser(): TestUser {
    return {
      email: 'invalid-email',
      password: '123', // Too short
      username: '',
      firstName: '',
      lastName: '',
    };
  }

  /**
   * Generate random hash string (simulating userUid, secretKey)
   */
  private static generateRandomHash(length: number = 32): string {
    const chars = '0123456789abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Create a batch of test users
   */
  static createBatch(count: number, overrides: Partial<TestUser> = {}): TestUser[] {
    const users: TestUser[] = [];
    for (let i = 0; i < count; i++) {
      users.push(this.createPublisher(overrides));
    }
    return users;
  }

  /**
   * Create a test user for sign-up testing (legacy compatibility)
   * Note: For comprehensive sign-up testing, use SignUpFactory instead
   */
  static createForSignUp(region: 'VN' | 'ID' | 'TH', overrides: Partial<TestUser> = {}): TestUser {
    return this.createRegionalUser(region, overrides);
  }

  /**
   * Reset the counter (useful for test isolation)
   */
  static resetCounter(): void {
    this.counter = 0;
  }
}
