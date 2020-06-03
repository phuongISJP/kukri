import {
    reportColumnName,
    reportTableColumnNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const refereeReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.refereeId],
] ).concat( reportTableColumnNames );

export const refereeReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.refereeId],
] ).concat( reportChartSeriesByConfirmationDate );
