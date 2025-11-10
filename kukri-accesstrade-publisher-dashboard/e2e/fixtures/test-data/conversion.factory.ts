/**
 * Conversion Report Test Data Factory
 *
 * Provides factory methods for generating test data for conversion reports,
 * campaigns, and field preferences testing.
 *
 * Usage:
 * ```typescript
 * const conversion = ConversionFactory.createConversion();
 * const campaign = ConversionFactory.createCampaign();
 * const fieldPrefs = ConversionFactory.createFieldPreferences(['browser', 'city']);
 * ```
 */

export interface ConversionData {
  transactionId: string;
  campaignId: number;
  campaignName: string;
  clicks: number;
  conversions: number;
  revenue: number;
  commission: number;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface CampaignData {
  campaignId: number;
  campaignName: string;
  advertiserName: string;
  categoryName: string;
  commissionType: 'CPS' | 'CPA' | 'CPL';
  commissionRate: string;
  status: 'active' | 'inactive' | 'pending';
  startDate?: string;
  endDate?: string;
}

export interface FieldPreferencesData {
  reportType: 'CONVERSION_REPORT' | 'DAILY_REPORT' | 'MONTHLY_REPORT';
  selectedFields: string[];
}

export interface DeviceData {
  deviceType: 'desktop' | 'mobile' | 'tablet';
  clicks: number;
  conversions: number;
  revenue: number;
}

/**
 * Valid field names for conversion report
 */
export const VALID_FIELD_NAMES = [
  'browser',
  'city',
  'country',
  'deviceType',
  'os',
  'region',
  'subId',
  'subId1',
  'subId2',
  'subId3',
  'subId4',
  'source',
  'medium',
  'campaign',
  'term',
  'content',
] as const;

export type FieldName = typeof VALID_FIELD_NAMES[number];

/**
 * Conversion Report Factory for creating test data
 */
export class ConversionFactory {
  private static counter = 0;

  /**
   * Generate a unique transaction ID
   */
  static generateTransactionId(): string {
    const timestamp = Date.now();
    this.counter++;
    return `TXN_${timestamp}_${this.counter}`;
  }

  /**
   * Generate a unique campaign ID
   */
  static generateCampaignId(): number {
    this.counter++;
    return 1000 + this.counter;
  }

  /**
   * Create a test conversion record
   */
  static createConversion(overrides: Partial<ConversionData> = {}): ConversionData {
    return {
      transactionId: this.generateTransactionId(),
      campaignId: this.generateCampaignId(),
      campaignName: `Test Campaign ${this.counter}`,
      clicks: Math.floor(Math.random() * 1000) + 1,
      conversions: Math.floor(Math.random() * 50) + 1,
      revenue: parseFloat((Math.random() * 10000).toFixed(2)),
      commission: parseFloat((Math.random() * 1000).toFixed(2)),
      date: this.generateRecentDate(),
      status: 'approved',
      ...overrides,
    };
  }

  /**
   * Create a test campaign
   */
  static createCampaign(overrides: Partial<CampaignData> = {}): CampaignData {
    const categories = ['Fashion', 'Electronics', 'Travel', 'Food', 'Beauty', 'Fitness'];
    const commissionTypes: ('CPS' | 'CPA' | 'CPL')[] = ['CPS', 'CPA', 'CPL'];

    return {
      campaignId: this.generateCampaignId(),
      campaignName: `Test Campaign ${this.counter}`,
      advertiserName: `Advertiser ${this.counter}`,
      categoryName: categories[Math.floor(Math.random() * categories.length)],
      commissionType: commissionTypes[Math.floor(Math.random() * commissionTypes.length)],
      commissionRate: `${Math.floor(Math.random() * 20) + 1}%`,
      status: 'active',
      ...overrides,
    };
  }

  /**
   * Create field preferences data
   */
  static createFieldPreferences(
    selectedFields: FieldName[] = [],
    reportType: 'CONVERSION_REPORT' | 'DAILY_REPORT' | 'MONTHLY_REPORT' = 'CONVERSION_REPORT'
  ): FieldPreferencesData {
    return {
      reportType,
      selectedFields,
    };
  }

  /**
   * Create field preferences with all fields selected
   */
  static createAllFieldsPreferences(): FieldPreferencesData {
    return {
      reportType: 'CONVERSION_REPORT',
      selectedFields: [...VALID_FIELD_NAMES],
    };
  }

  /**
   * Create empty field preferences
   */
  static createEmptyFieldPreferences(): FieldPreferencesData {
    return {
      reportType: 'CONVERSION_REPORT',
      selectedFields: [],
    };
  }

  /**
   * Create device statistics data
   */
  static createDeviceData(overrides: Partial<DeviceData> = {}): DeviceData {
    const deviceTypes: ('desktop' | 'mobile' | 'tablet')[] = ['desktop', 'mobile', 'tablet'];

    return {
      deviceType: deviceTypes[Math.floor(Math.random() * deviceTypes.length)],
      clicks: Math.floor(Math.random() * 500) + 1,
      conversions: Math.floor(Math.random() * 25) + 1,
      revenue: parseFloat((Math.random() * 5000).toFixed(2)),
      ...overrides,
    };
  }

  /**
   * Create a batch of conversion records
   */
  static createConversionBatch(count: number, overrides: Partial<ConversionData> = {}): ConversionData[] {
    const conversions: ConversionData[] = [];
    for (let i = 0; i < count; i++) {
      conversions.push(this.createConversion(overrides));
    }
    return conversions;
  }

  /**
   * Create a batch of campaigns
   */
  static createCampaignBatch(count: number, overrides: Partial<CampaignData> = {}): CampaignData[] {
    const campaigns: CampaignData[] = [];
    for (let i = 0; i < count; i++) {
      campaigns.push(this.createCampaign(overrides));
    }
    return campaigns;
  }

  /**
   * Generate a recent date (within last 30 days)
   */
  private static generateRecentDate(): string {
    const now = new Date();
    const daysAgo = Math.floor(Math.random() * 30);
    const date = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    return date.toISOString().split('T')[0];
  }

  /**
   * Generate a date range (start and end dates)
   */
  static generateDateRange(daysBack: number = 30): { startDate: string; endDate: string } {
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - daysBack * 24 * 60 * 60 * 1000);

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    };
  }

  /**
   * Create conversion data with specific status distribution
   */
  static createConversionBatchWithStatus(
    approved: number,
    pending: number,
    rejected: number
  ): ConversionData[] {
    const conversions: ConversionData[] = [];

    for (let i = 0; i < approved; i++) {
      conversions.push(this.createConversion({ status: 'approved' }));
    }
    for (let i = 0; i < pending; i++) {
      conversions.push(this.createConversion({ status: 'pending' }));
    }
    for (let i = 0; i < rejected; i++) {
      conversions.push(this.createConversion({ status: 'rejected' }));
    }

    return conversions;
  }

  /**
   * Create random field selection (for testing various combinations)
   */
  static createRandomFieldSelection(minFields: number = 1, maxFields: number = 5): FieldName[] {
    const count = Math.floor(Math.random() * (maxFields - minFields + 1)) + minFields;
    const shuffled = [...VALID_FIELD_NAMES].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count) as FieldName[];
  }

  /**
   * Reset the counter (useful for test isolation)
   */
  static resetCounter(): void {
    this.counter = 0;
  }

  /**
   * Create campaigns for pagination testing
   */
  static createCampaignsForPagination(count: number): CampaignData[] {
    const campaigns: CampaignData[] = [];
    const commissionTypes: ('CPS' | 'CPA' | 'CPL')[] = ['CPS', 'CPA', 'CPL'];
    
    for (let i = 0; i < count; i++) {
      campaigns.push({
        campaignId: 1000 + i,
        campaignName: `Campaign ${String(i + 1).padStart(3, '0')}`,
        advertiserName: `Advertiser ${Math.floor(i / 5) + 1}`,
        categoryName: ['Fashion', 'Electronics', 'Travel', 'Food', 'Beauty'][i % 5],
        commissionType: commissionTypes[i % 3],
        commissionRate: `${5 + (i % 15)}%`,
        status: 'active',
      });
    }
    return campaigns;
  }

  /**
   * Create conversion with all optional fields
   */
  static createDetailedConversion(): ConversionData {
    return {
      ...this.createConversion(),
      date: this.generateRecentDate(),
    };
  }

  /**
   * Create empty campaign batch
   */
  static createEmptyCampaignBatch(): CampaignData[] {
    return [];
  }

  /**
   * Create campaign with specific status
   */
  static createCampaignWithStatus(status: 'active' | 'inactive' | 'pending'): CampaignData {
    return this.createCampaign({ status });
  }

  /**
   * Create conversion for specific date
   */
  static createConversionForDate(date: string): ConversionData {
    return this.createConversion({ date });
  }

  /**
   * Create conversions spread across date range
   */
  static createConversionsAcrossDateRange(
    count: number,
    startDate: string,
    endDate: string
  ): ConversionData[] {
    const conversions: ConversionData[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    const daysDiff = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    
    for (let i = 0; i < count; i++) {
      const randomDays = Math.floor(Math.random() * daysDiff);
      const conversionDate = new Date(start.getTime() + randomDays * 24 * 60 * 60 * 1000);
      const dateStr = conversionDate.toISOString().split('T')[0];
      conversions.push(this.createConversion({ date: dateStr }));
    }
    
    return conversions;
  }

  /**
   * Create campaign summary data for mock API
   */
  static createCampaignSummary(overrides: any = {}): any {
    return {
      campaignId: this.generateCampaignId(),
      campaignName: `Campaign ${this.counter}`,
      customerType: ['CPS', 'CPA', 'CPL'][Math.floor(Math.random() * 3)],
      conversionsCount: Math.floor(Math.random() * 100) + 1,
      totalReward: parseFloat((Math.random() * 5000).toFixed(2)),
      completed: false,
      ...overrides,
    };
  }

  /**
   * Create multiple campaign summaries
   */
  static createCampaignSummaries(count: number): any[] {
    const summaries = [];
    for (let i = 0; i < count; i++) {
      summaries.push(this.createCampaignSummary());
    }
    return summaries;
  }
}
