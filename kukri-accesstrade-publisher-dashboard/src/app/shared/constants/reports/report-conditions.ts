
export module conversionStatus {
    export const all: string = 'ALL STATUS';
    export const approved: string = 'APPROVED';
    export const approvedAndPendingForMerchant: string = "APPROVED AND PENDING FOR MERCHANT'S PAYMENT";
    export const merchantPaymentApproved: string = "MERCHANT'S PAYMENT APPROVED";
    export const pending: string = 'PENDING';
    export const rejected: string = 'REJECTED';
};

export module deviceType {
    export const all: string = 'ALL';
    export const desktop: string = 'DESKTOP';
    export const android: string = 'ANDROID';
    export const iphone: string = 'IPHONE';
    export const androidTab: string = 'ANDROID_TAB';
    export const ipad: string = 'IPAD';
};

export module periodBase {
    export const conversionDate: string = 'CONVERSION_DATE';
    export const confirmationDate: string = 'CONFIRMATION_DATE';
    export const paidDate: string = 'PAID_DATE';
}

export module performanceBy {
    export const referee: string = 'REFEREE';
    export const campaign: string = 'CAMPAIGN';
}

export const deviceTypes: string[] = [deviceType.all, deviceType.desktop, deviceType.android, deviceType.iphone, deviceType.androidTab, deviceType.ipad];

export const defaultPeriodForDailyReport: number = 6;

export const defaultPeriodForMonthlyReport: number = 30;
export const dailyReportMaxDays: number = 180;
export const monthlyReportMaxDays: number = 365;
export const monthlyReportDefaultFromMonthsBefore: number = 11;
export const reportMinDate: string = '2013-01-01';
export const maximumNumberOfFutureMonths: number = 2;
export const periodToDateForSubIdReport: number = 1;

export const tablePageSizes:number[] = [10, 20, 30, 50, 100];
export namespace exportFileLocalizationNames{
    export const dailyReport: string = "DailyReport {}";
    export const monthlyReport: string = "MonthlyReport {}";
    export const dailyDeviceReport: string = "DailyDeviceReport {}";
    export const monthlyDeviceReport: string = "MonthlyDeviceReport {}";
    export const campaignReport: string = "CampaignReport {}";
    export const creativeReport: string = "CreativeReport {}";
    export const creativeDailyReport: string = "CreativeDailyReport {}";
    export const customReport: string = "CustomReport {}";
    export const conversionReport: string = "ConversionReport {}";
    export const refereeReport: string = "RefereeReport {}";
    export const subIdReport: string = "SubIdReport {}";
    export const downloadAllTitle = 'Download all';
    export const downloadAllDescription = 'Download all {} description';
    export const downloadAllSubtitle = 'Download all {}'
}
export module periodExportLocalizationNames{
    export const periodFrom: string = "periodFrom";
    export const periodTo: string = "periodTo";
}
