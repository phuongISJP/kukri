export enum monthlyDeviceReportColumnName {
    month,
    deviceType,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionAmount,
    reward,
    earningsPerClick
};

export const monthlyDeviceReportTableColumnNames: string[] = [
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.month],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.deviceType],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.impressions],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.clicks],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.clickThroughRate],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.conversions],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.conversionRate],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.transactionAmount],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.reward],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.earningsPerClick]
];

export const monthlyDeviceReportChartSeriesNames: string[] = [
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.impressions],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.clicks],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.conversions],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.transactionAmount],
    monthlyDeviceReportColumnName[monthlyDeviceReportColumnName.reward]
];

export module monthlyDeviceReportColumnType {
    export const date: number[] = [];
    export const month: number[] = [monthlyDeviceReportColumnName.month];
    export const number: number[] = [
        monthlyDeviceReportColumnName.impressions,
        monthlyDeviceReportColumnName.clicks,
        monthlyDeviceReportColumnName.conversions,
        monthlyDeviceReportColumnName.transactionAmount,
        monthlyDeviceReportColumnName.reward,
        monthlyDeviceReportColumnName.earningsPerClick
    ];
    export const percentage: number[] = [
        monthlyDeviceReportColumnName.clickThroughRate,
        monthlyDeviceReportColumnName.conversionRate
    ];
};

export module deviceReportDeviceType {
    export const unknown: string = 'UNKNOWN';
    export const desktop: string = 'DESKTOP';
    export const android: string = 'ANDROID';
    export const iphone: string = 'IPHONE';
    export const androidTab: string = 'ANDROID_TAB';
    export const ipad: string = 'IPAD';
};

export const deviceReportDeviceTypes: string[] = [
    deviceReportDeviceType.unknown,
    deviceReportDeviceType.desktop,
    deviceReportDeviceType.android,
    deviceReportDeviceType.iphone,
    deviceReportDeviceType.androidTab,
    deviceReportDeviceType.ipad
];

export const monthlyDeviceReportPageSize: number = deviceReportDeviceTypes.length * 2;