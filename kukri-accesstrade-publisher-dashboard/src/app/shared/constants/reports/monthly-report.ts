import {
    reportColumnName,
    reportTableColumnNames,
    reportChartSeriesNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const monthlyReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.month]
] ).concat( reportTableColumnNames );

export const monthlyReportTableColumnNamesByConfirmationDate: string[] = ([
    reportColumnName[reportColumnName.month]
]).concat( reportChartSeriesByConfirmationDate );
export const monthlyReportChartSeriesNames: string[] = reportChartSeriesNames;