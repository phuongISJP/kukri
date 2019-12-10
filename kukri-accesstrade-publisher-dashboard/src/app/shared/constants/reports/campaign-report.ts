import { reportColumnName, reportTableColumnNames, reportChartSeriesNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const campaignReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName]
] ).concat( reportTableColumnNames );

export const campaignReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName],
] ).concat( reportChartSeriesByConfirmationDate );

export const campaignReportChartSeriesNames: string[] = reportChartSeriesNames;
