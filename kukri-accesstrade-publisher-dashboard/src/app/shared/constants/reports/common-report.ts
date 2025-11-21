/**
 * Created by n_ngo on 2017/07/20.
 */

export const fractionalDigitCountInExportedReport: number = 4;

export module reportFontColor {
    export const red: string = '#f44336';
    export const green: string = '#4caf50';
}

export module reportChangeTitle{
    export const change: string = "change";
    export const changeRate: string = "rate of change";
}

export module reportLeave {
    export const title = 'Do you want to leave this page?';
    export const description = 'Your report will not be saved.';
    export const leave = 'Leave';
}

export const numberOfElementComparisonReportGroup: number = 4;

export const accepted = 'OK';
export const cancel = 'Cancel';

/**
 * Report type enum for field preferences API
 */
export enum ReportType {
    CONVERSION_REPORT = 'CONVERSION_REPORT',
    DAILY_REPORT = 'DAILY_REPORT',
    MONTHLY_REPORT = 'MONTHLY_REPORT'
}
