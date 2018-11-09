import { reportColumnName, reportTableColumnNamesByConversionDate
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
    salesAmountReward,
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

export const fixedCampaignExportHeaders: { [key: string]: string } = {
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.campaignId]]: 'Campaign ID',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.campaignName]]: 'Campaign Name',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.campaignStatus]]: 'Campaign Status',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.merchantId]]: 'Merchant ID',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.merchantName]]: 'Merchant Name',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.impressions]]: 'Impressions',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.clicks]]: 'Clicks',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.clickThroughRate]]: 'CTR',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.conversions]]: 'Conversions',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.conversionRate]]: 'CVR',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.transactionItems]]: 'Transaction Items',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.transactionAmount]]: 'Transaction Amount',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.clickReward]]: 'CPC Commission',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.salesReward]]: 'CPL/CPA Commission',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.salesAmountReward]]: 'CPS Commission',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.atCommission]]: 'AT Commission',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.merchantAgentCommission]]: 'Merchant Agent Commission',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.publisherAgentCommission]]: 'Publisher Agent Commission',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.totalCommission]]: 'Total Commission',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.campaignFixedFee]]: 'Campaign Fee',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.pendingConversions]]: 'Pending Conversions',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.rejectedConversions]]: 'Rejected Conversions',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.approvedConversions]]: 'Approved Conversions',
    [exportCampaignHeaderKeys[exportCampaignHeaderKeys.approvalRate]]: 'Approval Rate'
};

export const campaignReportTableColumnNamesByConversionDate: string[] = ( [
    reportColumnName[reportColumnName.campaignId],
    reportColumnName[reportColumnName.campaignName],
    reportColumnName[reportColumnName.campaignStatus],
    reportColumnName[reportColumnName.merchantId],
    reportColumnName[reportColumnName.merchantName]
] ).concat( reportTableColumnNamesByConversionDate );