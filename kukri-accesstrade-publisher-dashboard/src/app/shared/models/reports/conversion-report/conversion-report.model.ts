import { CampaignSummary } from "../../";

export enum ReportQueryPeriodBase {
  CONVERSION_DATE = "CONVERSION_DATE",
  CONFIRMATION_DATE = "CONFIRMATION_DATE",
  POSTBACK_ERROR_DATE = "POSTBACK_ERROR_DATE",
  UPDATED_DATE = "UPDATED_DATE",
  PAID_DATE = "PAID_DATE",
}

export enum DeviceType {
  DESKTOP = "DESKTOP",
  MOBILE = "MOBILE",
  TABLET = "TABLET",
}

export enum ConversionStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}

export interface ClickParameter {
  name: string;
  value: string;
}

export type ComparisonPeriodOption = "previousPeriod" | "samePeriodLastYear";
export const comparisonOptions = [
  {
    labelKey: "Previous Period",
    value: "previousPeriod" as ComparisonPeriodOption,
  },
  {
    labelKey: "Previous Year",
    value: "samePeriodLastYear" as ComparisonPeriodOption,
  },
];

export interface ConversionReportDetail {
  verificationId: string;
  status: ConversionStatus;
  clickTime: string;
  conversionTime: string;
  confirmationTime: string;
  customerType: string;
  reward: number;
  hasProduct: boolean;
  deviceType: DeviceType;
  brandName: string;
  ipAddress: string;
  country: string;
  city: string;
  userAgent: string;
  deviceBrand: string;
  browser: string;
  referrerDomain: string;
  referrerUrl: string;
  utmSubId: ClickParameter[];
  targetSubId: ClickParameter[];
  optSubId: ClickParameter[];
  customSubId: ClickParameter[];
  clickUserAgent: string;
  clickedAffiliationLink: string;
}

export interface ConversionReportDetailsResponse {
  totalItems: number;
  content: ConversionReportDetail[];
}

export class ConversionReportConditions {
  public fromDate?: string;
  public toDate?: string;
  public siteId?: number;
  public campaignId?: number;
  public invoiceNumber?: string;
  public conversionStatuses?: ConversionStatus[];
  public periodBase?: ReportQueryPeriodBase;
  public isPendingForMerchantPayment?: boolean;
  public isMerchantPaymentApproved?: boolean;
  public customerType?: string;
  public selectedPeriodBase?: string;
  public selectedConversionStatus?: string;
  public selectedCampaignIds?: string;
  public selectedCampaignNames?: string[];
  public selectedCampaignId?: string;
  public selectedCreativeId?: string;
  public selectedDeviceType?: string;
  public compareFromDate?: string;
  public compareToDate?: string;
  public fromMonth?: string;
  public toMonth?: string;
  public isDateRangeComparison?: boolean;
  public compareFromMonth?: string;
  public compareToMonth?: string;
  public isMonthRangeComparison?: boolean;
  public comparisonPeriodOption?: ComparisonPeriodOption;
  public selectedFields?: string[];
  public selectedSubIdType?: string;
  public page?: number;
  public limit?: number;
}

export class ConversionReportDetails {
  public campaignSummaries: CampaignSummary[];
  public totalReward: number;
  public conversionCount: number;
  public currencyCode: string;
  public campaignCount: number;
  public isPostbackEnabled: boolean;

  constructor(
    campaignSummaries: CampaignSummary[],
    totalReward: number,
    totalConversionsCount: number,
    isPostbackEnabled: boolean,
    campaignCount: number,
    currencyCode: string,
  ) {
    this.campaignSummaries = campaignSummaries;
    this.totalReward = totalReward;
    this.conversionCount = totalConversionsCount;
    this.isPostbackEnabled = isPostbackEnabled;
    this.campaignCount = campaignCount;
    this.currencyCode = currencyCode;
  }
}
