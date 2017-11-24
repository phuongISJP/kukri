import {
    reportColumnName,
    reportTableColumnNames,
    reportChartSeriesNames,
    reportTableColumnNamesByConfirmationTime
} from './report-columns';

export const monthlyReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.month]
] ).concat( reportTableColumnNames );

export const monthlyReportTableColumnNamesByConfirmationDate: string[] = ([
    reportColumnName[reportColumnName.month]
]).concat( reportTableColumnNamesByConfirmationTime );
export const monthlyReportChartSeriesNames: string[] = reportChartSeriesNames;