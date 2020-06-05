import {
    reportColumnName,
    reportTableColumnNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const refereeRegistrationMaxDate: string = '2050-12-31';
export const refereeRegistrationMinDate: string = '2000-01-01';

export const refereeReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.refereeId],
] ).concat( reportTableColumnNames );

export const refereeReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.refereeId],
] ).concat( reportChartSeriesByConfirmationDate );
