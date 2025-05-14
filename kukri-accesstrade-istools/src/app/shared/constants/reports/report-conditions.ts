import { Item, ItemGroup} from '../../models';

export module conversionStatus {
    export const approved: string = 'APPROVED';
    export const pending: string = 'PENDING';
    export const rejected: string = 'REJECTED';
    export const pendingForMerchantPayment: string = 'PENDING_FOR_MERCHANT_PAYMENT';
    export const merchantPaymentApproved: string = "MERCHANTS_PAYMENT_APPROVED";
}

export module deviceType {
    export const unknown: string = 'UNKNOWN';
    export const desktop: string = 'DESKTOP';
    export const android: string = 'ANDROID';
    export const androidTab: string = 'ANDROID_TAB';
    export const iphone: string = 'IPHONE';
    export const ipad: string = 'IPAD';
}

export module periodBase {
    export const conversionDate: string = 'CONVERSION_DATE';
    export const confirmationDate: string = 'CONFIRMATION_DATE';
    export const occurrenceDate: string = 'OCCURRENCE_DATE';
}

export module bonusType {
    export const fixed: string = 'FIXED';
    export const conversion: string = 'CONVERSION';
    export const all: string = 'ALL';
    export const fixedBonusText: string = 'Fixed';
    export const conversionBonusText: string = 'Conversion';
}

export const conversionStatuses: string[] = [conversionStatus.approved, conversionStatus.pending, conversionStatus.rejected];
export module conversionStatusNames{
    export const APPROVED: string = 'Approved';
    export const PENDING: string = 'Pending';
    export const REJECTED: string = 'Rejected';
    export const PENDING_FOR_MERCHANT_PAYMENT: string = "Approved and pending for merchant's payment";
    export const MERCHANTS_PAYMENT_APPROVED: string = "Merchant's payment approved";
}

export const deviceTypes: string[] = [deviceType.unknown, deviceType.desktop, deviceType.android, deviceType.androidTab, deviceType.iphone, deviceType.ipad];
export module deviceTypeNames{
    export const UNKNOWN: string = 'Unknown';
    export const DESKTOP: string = 'PC';
    export const ANDROID: string = 'Android Phone';
    export const ANDROID_TAB: string = 'Android Tablet';
    export const IPHONE: string = 'iPhone';
    export const IPAD: string = 'iPad';
}

export const publisherTypes = [
    { 'name': 'Unspecified', "value": 'UNSPECIFIED' },
    { 'name': 'Yes', 'value': 'GLOBAL' },
    { 'name': 'No', 'value': 'LOCAL' }
];

export const defaultPeriodForDailyReport: number = 6;
export const dailyReportMaxDays: number = 180;
export const conversionReportMaxDays: number = 31;
export const maxOneYearPeriod: number = 365;
export const monthlyReportDefaultFromMonthsBefore: number = 11;
export const reportMinDate: string = '2013-01-01';
export const defaultEmailReportPeriod: number = 30;
export const defaultTableOption: number = 2;
export const maximumNumberOfFutureMonths: number = 2;
export const maxThreeMonthsPeriod: number = 90;

export const tablePageSizes:number[] = [10, 20, 30, 50, 100];
export module periodExportLocalizationNames {
    export const periodFrom: string = "periodFrom";
    export const periodTo: string = "periodTo";
}

export module exportFileLocalizationNames {
    export const campaignReport: string = "CampaignReport {}";
    export const siteReport: string = "PublisherSiteReport {}";
    export const dailyReport: string = "DailyReport {}";
}

export const notSelectedItem: Item = {
    value: -1,
    name: 'Not selected',
};

export const accountTypesForOnboardingEmailReport = [
    { 'name': 'Publisher', 'value': 'Publisher' },
    { 'name': 'Influencer', 'value': 'Influencer' }
];

export const MAX_IDS_MESSAGE = 'The maximum allowed values in this field is {}';
export const MAX_LINES = 1000;
export const MAX_CONVERSION_REPORT_ITEM_DISPLAY = 1000;

