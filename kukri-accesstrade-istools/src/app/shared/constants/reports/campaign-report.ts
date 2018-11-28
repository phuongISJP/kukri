import { reportColumnName, reportTableColumnNamesByConversionDate, reportTableColumnNamesByConfirmationDate
} from './report-columns';

export const campaignReportTableColumnNamesByConversionDate: string[] = ( [
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName],
    reportColumnName[reportColumnName.campaignStatus],
    reportColumnName[reportColumnName.merchantId],
    reportColumnName[reportColumnName.merchantName]
] ).concat( reportTableColumnNamesByConversionDate );

export const campaignReportTableColumnNamesByConfirmationDate: string[] = ( [
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName],
    reportColumnName[reportColumnName.campaignStatus],
    reportColumnName[reportColumnName.merchantId],
    reportColumnName[reportColumnName.merchantName]
] ).concat( reportTableColumnNamesByConfirmationDate );