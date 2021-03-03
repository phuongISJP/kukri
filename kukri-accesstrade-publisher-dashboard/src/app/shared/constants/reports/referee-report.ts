import {
    reportColumnName,
    reportTableColumnNames,
    reportChartSeriesByConfirmationDate
} from './report-columns';

export const reportMaxDate: string = '2099-12-31';
export const dateLimit: number = 35000;

export const refereeReportTableColumnNames: string[] = ( [
    reportColumnName[reportColumnName.refereeId],
    reportColumnName[reportColumnName.refereeStatus],
] ).concat( reportTableColumnNames );

export const refereeReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.refereeId],
    reportColumnName[reportColumnName.refereeStatus],
] ).concat( reportChartSeriesByConfirmationDate );
