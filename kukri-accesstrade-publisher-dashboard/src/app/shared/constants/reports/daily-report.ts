import {
    reportColumnName, reportTableColumnNames, reportChartSeriesNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const dailyReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );

export const dailyReportTableColumnNamesByConfirmationDate: string[] = ([
    reportColumnName[reportColumnName.date]
]).concat(reportChartSeriesByConfirmationDate);
export const dailyReportChartSeriesNames: string[] = reportChartSeriesNames;