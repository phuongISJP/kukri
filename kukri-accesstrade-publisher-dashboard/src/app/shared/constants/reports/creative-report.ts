import { reportColumnName, reportTableColumnNames, reportChartSeriesNames } from './report-columns';

export const creativeReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.creativeId],
    reportColumnName[reportColumnName.creativeName],
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName]
] ).concat( reportTableColumnNames );

export const creativeReportChartSeriesNames: string[] = reportChartSeriesNames;

export const dailyCreativeReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );

export const dailyCreativeReportChartSeriesNames: string[] = reportChartSeriesNames;