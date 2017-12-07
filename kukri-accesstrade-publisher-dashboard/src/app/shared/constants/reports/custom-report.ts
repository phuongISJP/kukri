import { reportColumnName, reportTableColumnNames, reportChartSeriesNames } from './report-columns';

export const customReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );

export const customReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.date],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward]
] );

export const customReportChartSeriesNames: string[] = reportChartSeriesNames;