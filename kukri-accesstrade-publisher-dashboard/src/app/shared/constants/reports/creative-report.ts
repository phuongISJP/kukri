import {
    reportColumnName, reportTableColumnNames, reportChartSeriesNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const creativeReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.creativeId],
    reportColumnName[reportColumnName.creativeName],
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName]
] ).concat( reportTableColumnNames );

export const creativeReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.creativeId],
    reportColumnName[reportColumnName.creativeName],
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName],
] ).concat(reportChartSeriesByConfirmationDate);

export const creativeReportChartSeriesNames: string[] = reportChartSeriesNames;

export const dailyCreativeReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.date]
] ).concat( reportTableColumnNames );