import {
    reportColumnName, reportTableColumnNames, reportChartSeriesNames,
    reportTableColumnNamesByConfirmationTime
} from './report-columns';

export const dailyReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );

export const dailyReportTableColumnNamesByConfirmationDate: string[] = ([
    reportColumnName[reportColumnName.date]
]).concat(reportTableColumnNamesByConfirmationTime);
export const dailyReportChartSeriesNames: string[] = reportChartSeriesNames;