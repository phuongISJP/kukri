import { reportColumnName, reportTableColumnNames, reportChartSeriesNames } from './report-columns';

export const campaignReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName]
] ).concat( reportTableColumnNames );

export const campaignReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward]
] );

export const campaignReportChartSeriesNames: string[] = reportChartSeriesNames;
