import { reportColumnName, reportTableColumnNamesByConversionDate, reportTableColumnNamesByConfirmationDate
} from './report-columns';

export enum exportCampaignHeaderKeys {
    campaignId,
    campaignName,
    campaignStatus,
    merchantId,
    merchantName,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionItems,
    transactionAmount,
    clickReward,
    salesReward,
    transactionAmountReward,
    atCommission,
    merchantAgentCommission,
    publisherAgentCommission,
    totalCommission,
    campaignFixedFee,
    pendingConversions,
    rejectedConversions,
    approvedConversions,
    approvalRate
}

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