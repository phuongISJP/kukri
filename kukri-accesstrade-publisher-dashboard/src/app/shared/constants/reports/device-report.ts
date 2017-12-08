import {
    reportColumnName, reportTableColumnNames, reportChartSeriesNames,
    reportTableColumnNamesForDeviceByConfirmationDate
} from './report-columns';

export const monthlyDeviceReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.month],
    reportColumnName[reportColumnName.deviceType]
] ).concat( reportTableColumnNames );

export const monthlyDeviceReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.month],
] ).concat( reportTableColumnNamesForDeviceByConfirmationDate );

export const dailyDeviceReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.date],
] ).concat( reportTableColumnNamesForDeviceByConfirmationDate );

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
