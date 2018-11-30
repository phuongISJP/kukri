import { reportColumnName, reportTableColumnNamesByConversionDate, reportTableColumnNamesByConfirmationDate
} from './report-columns';

export const dailyReportTableColumnNamesByConversionDate: string[] = ( [
    reportColumnName[reportColumnName.date],
] ).concat( reportTableColumnNamesByConversionDate );

export const dailyReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.date],
] ).concat( reportTableColumnNamesByConfirmationDate );