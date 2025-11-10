/**
 * Sign-Up Test Data Factory
 *
 * Provides factory methods for generating test data for sign-up/registration testing.
 * Supports Individual (with/without website) and Corporation sign-up flows.
 *
 * Usage:
 * ```typescript
 * const individualData = SignUpFactory.createIndividualWithWebsite();
 * const facebookData = SignUpFactory.createIndividualWithFacebook();
 * const corporationData = SignUpFactory.createCorporation();
 * ```
 */

export interface SignUpIndividualWebsite {
  email: string;
  password: string;
  siteUrl: string;
  siteName: string;
  countryCode?: string;
  acceptTerms?: boolean;
  siteUrlScheme?: string;
}

export interface SignUpIndividualFacebook {
  email: string;
  password: string;
  facebookUserName: string;
  firstName: string;
  lastName: string;
  countryCode?: string;
  acceptTerms?: boolean;
}

export interface SignUpCorporation {
  email: string;
  password: string;
  corporateName: string;
  siteUrl: string;
  siteName: string;
  countryCode?: string;
  acceptTerms?: boolean;
  siteUrlScheme?: string;
}

export interface InvalidSignUpData {
  email?: string;
  password?: string;
  siteUrl?: string;
  siteName?: string;
}

/**
 * Sign-Up Factory for creating test data
 */
export class SignUpFactory {
  private static counter = 0;

  /**
   * Generate a unique email address for testing
   */
  static generateUniqueEmail(prefix: string = 'signup'): string {
    const timestamp = Date.now();
    this.counter++;
    return `${prefix}_${timestamp}_${this.counter}@example.com`;
  }

  /**
   * Generate a random website URL
   */
  static generateWebsiteUrl(prefix: string = 'website'): string {
    const timestamp = Date.now();
    this.counter++;
    return `${prefix}${this.counter}.example.com`;
  }

  /**
   * Generate a random site name
   */
  static generateSiteName(prefix: string = 'Test Site'): string {
    this.counter++;
    return `${prefix} ${this.counter}`;
  }

  /**
   * Generate a random Facebook username
   */
  static generateFacebookUsername(prefix: string = 'testuser'): string {
    const timestamp = Date.now();
    this.counter++;
    return `${prefix}.${timestamp}.${this.counter}`;
  }

  /**
   * Generate a random corporate name
   */
  static generateCorporateName(prefix: string = 'Test Corporation'): string {
    this.counter++;
    return `${prefix} ${this.counter}`;
  }

  /**
   * Create Individual sign-up data with website
   */
  static createIndividualWithWebsite(overrides: Partial<SignUpIndividualWebsite> = {}): SignUpIndividualWebsite {
    return {
      email: this.generateUniqueEmail('individual_web'),
      password: 'TestPassword123!',
      siteUrl: this.generateWebsiteUrl('mywebsite'),
      siteName: this.generateSiteName('My Website'),
      countryCode: 'VN',
      acceptTerms: true,
      siteUrlScheme: 'https://',
      ...overrides,
    };
  }

  /**
   * Create Individual sign-up data with Facebook profile
   */
  static createIndividualWithFacebook(overrides: Partial<SignUpIndividualFacebook> = {}): SignUpIndividualFacebook {
    return {
      email: this.generateUniqueEmail('individual_fb'),
      password: 'TestPassword123!',
      facebookUserName: this.generateFacebookUsername('publisher'),
      firstName: 'Test',
      lastName: 'Publisher',
      countryCode: 'VN',
      acceptTerms: true,
      ...overrides,
    };
  }

  /**
   * Create Corporation sign-up data
   */
  static createCorporation(overrides: Partial<SignUpCorporation> = {}): SignUpCorporation {
    return {
      email: this.generateUniqueEmail('corporation'),
      password: 'TestPassword123!',
      corporateName: this.generateCorporateName('Test Corp'),
      siteUrl: this.generateWebsiteUrl('company'),
      siteName: this.generateSiteName('Company Website'),
      countryCode: 'VN',
      acceptTerms: true,
      siteUrlScheme: 'https://',
      ...overrides,
    };
  }

  /**
   * Create Individual with website for Indonesia (with country selection)
   */
  static createIndonesiaIndividual(overrides: Partial<SignUpIndividualWebsite> = {}): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      countryCode: 'ID',
      ...overrides,
    });
  }

  /**
   * Create Individual with website for Vietnam
   */
  static createVietnamIndividual(overrides: Partial<SignUpIndividualWebsite> = {}): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      countryCode: 'VN',
      ...overrides,
    });
  }

  /**
   * Create Individual with website for Thailand
   */
  static createThailandIndividual(overrides: Partial<SignUpIndividualWebsite> = {}): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      countryCode: 'TH',
      ...overrides,
    });
  }

  /**
   * Create Corporation for Indonesia (with country selection)
   */
  static createIndonesiaCorporation(overrides: Partial<SignUpCorporation> = {}): SignUpCorporation {
    return this.createCorporation({
      countryCode: 'ID',
      ...overrides,
    });
  }

  /**
   * Create Corporation for Vietnam
   */
  static createVietnamCorporation(overrides: Partial<SignUpCorporation> = {}): SignUpCorporation {
    return this.createCorporation({
      countryCode: 'VN',
      ...overrides,
    });
  }

  /**
   * Create Corporation for Thailand
   */
  static createThailandCorporation(overrides: Partial<SignUpCorporation> = {}): SignUpCorporation {
    return this.createCorporation({
      countryCode: 'TH',
      ...overrides,
    });
  }

  /**
   * Create invalid sign-up data for negative testing
   */
  static createInvalidData(type: 'email' | 'password' | 'url' | 'required'): InvalidSignUpData {
    switch (type) {
      case 'email':
        return {
          email: 'invalid-email',
          password: 'ValidPassword123!',
          siteUrl: 'example.com',
          siteName: 'Test Site',
        };
      case 'password':
        return {
          email: this.generateUniqueEmail('invalid'),
          password: '123', // Too short
          siteUrl: 'example.com',
          siteName: 'Test Site',
        };
      case 'url':
        return {
          email: this.generateUniqueEmail('invalid'),
          password: 'ValidPassword123!',
          siteUrl: 'not a valid url',
          siteName: 'Test Site',
        };
      case 'required':
        return {
          email: '',
          password: '',
          siteUrl: '',
          siteName: '',
        };
      default:
        return {};
    }
  }

  /**
   * Create sign-up data with email containing '+' character (should be invalid)
   */
  static createInvalidEmailWithPlus(): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      email: `test+invalid${Date.now()}@example.com`,
    });
  }

  /**
   * Create sign-up data with password too long
   */
  static createInvalidPasswordTooLong(): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      password: 'a'.repeat(33), // Max is 32
    });
  }

  /**
   * Create sign-up data with password too short
   */
  static createInvalidPasswordTooShort(): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      password: '12345', // Min is 6
    });
  }

  /**
   * Create sign-up data with existing email (for duplicate testing)
   */
  static createDuplicateEmail(existingEmail: string): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      email: existingEmail,
    });
  }

  /**
   * Create sign-up data with inaccessible URL
   */
  static createInaccessibleUrl(): SignUpIndividualWebsite {
    return this.createIndividualWithWebsite({
      siteUrl: 'non-existent-domain-12345.com',
    });
  }

  /**
   * Create Facebook sign-up data with various URL formats
   */
  static createFacebookWithVariousUrls(): SignUpIndividualFacebook[] {
    const baseData = this.createIndividualWithFacebook();

    return [
      // Plain username
      { ...baseData, facebookUserName: 'testuser' },
      // With http://facebook.com/ prefix
      { ...baseData, facebookUserName: 'http://facebook.com/testuser' },
      // With https://facebook.com/ prefix
      { ...baseData, facebookUserName: 'https://facebook.com/testuser' },
      // With www.facebook.com/ prefix
      { ...baseData, facebookUserName: 'www.facebook.com/testuser' },
      // With facebook.com/ prefix
      { ...baseData, facebookUserName: 'facebook.com/testuser' },
    ];
  }

  /**
   * Create batch of sign-up data
   */
  static createBatch(
    count: number,
    type: 'individual-website' | 'individual-facebook' | 'corporation',
    overrides: any = {}
  ): any[] {
    const batch: any[] = [];

    for (let i = 0; i < count; i++) {
      switch (type) {
        case 'individual-website':
          batch.push(this.createIndividualWithWebsite(overrides));
          break;
        case 'individual-facebook':
          batch.push(this.createIndividualWithFacebook(overrides));
          break;
        case 'corporation':
          batch.push(this.createCorporation(overrides));
          break;
      }
    }

    return batch;
  }

  /**
   * Reset the counter (useful for test isolation)
   */
  static resetCounter(): void {
    this.counter = 0;
  }
}
