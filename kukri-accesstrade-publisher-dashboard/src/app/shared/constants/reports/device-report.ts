import { reportColumnName, reportTableColumnNames, reportChartSeriesNames } from './report-columns';

export const monthlyDeviceReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.month],
    reportColumnName[reportColumnName.deviceType]
] ).concat( reportTableColumnNames );

export const dailyDeviceReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date],
    reportColumnName[reportColumnName.deviceType]
] ).concat( reportTableColumnNames );

export const monthlyDeviceReportChartSeriesNames: string[] = [
    reportColumnName[reportColumnName.impressions],
    reportColumnName[reportColumnName.clicks],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward]
];

export const dailyDeviceReportChartSeriesNames: string[] = reportChartSeriesNames;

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

export const deviceReportPageSize: number = deviceReportDeviceTypes.length * 2;