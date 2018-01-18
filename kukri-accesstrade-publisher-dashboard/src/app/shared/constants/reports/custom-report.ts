import {
    reportColumnName, reportTableColumnNames, reportChartSeriesNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const customReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );

export const customReportTableColumnNamesByConfirmationDate: string[] = ([
    reportColumnName[reportColumnName.date]
]).concat(reportChartSeriesByConfirmationDate);

export const customReportChartSeriesNames: string[] = reportChartSeriesNames;