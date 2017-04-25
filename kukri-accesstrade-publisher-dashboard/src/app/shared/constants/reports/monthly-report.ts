import { reportColumnName, reportTableColumnNames, reportChartSeriesNames } from './report-columns';

export const monthlyReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.month]
] ).concat( reportTableColumnNames );

export const monthlyReportChartSeriesNames: string[] = reportChartSeriesNames;