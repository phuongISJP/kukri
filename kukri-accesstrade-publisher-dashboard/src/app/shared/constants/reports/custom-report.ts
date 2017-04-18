import { reportColumnName, reportTableColumnNames, reportChartSeriesNames } from './report-columns';

export const customReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );

export const customReportChartSeriesNames: string[] = reportChartSeriesNames;