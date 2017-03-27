export enum customReportColumnName {
    date,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionAmount,
    reward,
    earningsPerClick
};

export module customReportColumnType {
    export const date: number[] = [customReportColumnName.date];
    export const number: number[] = [
        customReportColumnName.impressions,
        customReportColumnName.clicks,
        customReportColumnName.conversions,
        customReportColumnName.transactionAmount,
        customReportColumnName.reward,
        customReportColumnName.earningsPerClick
    ];
    export const percentage: number[] = [
        customReportColumnName.clickThroughRate,
        customReportColumnName.conversionRate
    ];
};

export module conversionStatus {
    export const all: string = 'ALL';
    export const approved: string = 'APPROVED';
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
export const deviceTypes: string[] = [deviceType.all, deviceType.desktop, deviceType.android, deviceType.iphone, deviceType.androidTab, deviceType.ipad];

export const dailyReportDefaultFromDateDaysBeforeToday: number = 6;
export const dailyReportMaxDays: number = 180;
export const reportMinDate: string = '2013-01-01';