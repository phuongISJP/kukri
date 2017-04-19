import { reportColumnName, reportTableColumnNames, reportChartSeriesNames } from './report-columns';

export const dailyReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );

export const dailyReportChartSeriesNames: string[] = reportChartSeriesNames;