export enum reportColumnName {
    date,
    month,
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
};

export enum siteReportColumnName {
    siteId,
    siteName,
    siteType,
    siteCategory,
    siteUrl,
    siteStatus,
    publisherId,
    publisherName,
    publisherType,
    publisherReferrerId,
    mediaSource,
}

export enum publisherOnboardingEmailReportColumnName {
    onboardingEmailType,
    sendCount,
    openCount,
    openRate,
    clickCount,
    clickRate
}

export const reportTableColumnNamesByConversionDate: string[] = [
    reportColumnName[reportColumnName.impressions],
    reportColumnName[reportColumnName.clicks],
    reportColumnName[reportColumnName.clickThroughRate],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.conversionRate],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.clickReward],
    reportColumnName[reportColumnName.salesReward],
    reportColumnName[reportColumnName.transactionAmountReward],
    reportColumnName[reportColumnName.atCommission],
    reportColumnName[reportColumnName.merchantAgentCommission],
    reportColumnName[reportColumnName.publisherAgentCommission],
    reportColumnName[reportColumnName.totalCommission],
    reportColumnName[reportColumnName.campaignFixedFee],
    reportColumnName[reportColumnName.pendingConversions],
    reportColumnName[reportColumnName.rejectedConversions],
    reportColumnName[reportColumnName.approvedConversions],
    reportColumnName[reportColumnName.approvalRate]
];

export const reportTableColumnNamesByConfirmationDate: string[] = [
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.clickReward],
    reportColumnName[reportColumnName.salesReward],
    reportColumnName[reportColumnName.transactionAmountReward],
    reportColumnName[reportColumnName.atCommission],
    reportColumnName[reportColumnName.merchantAgentCommission],
    reportColumnName[reportColumnName.publisherAgentCommission],
    reportColumnName[reportColumnName.totalCommission],
    reportColumnName[reportColumnName.campaignFixedFee],
    reportColumnName[reportColumnName.pendingConversions],
    reportColumnName[reportColumnName.rejectedConversions],
    reportColumnName[reportColumnName.approvedConversions],
    reportColumnName[reportColumnName.approvalRate]
];

export module reportColumnType {
    export const date: string[] = [reportColumnName[reportColumnName.date]];
    export const month: string[] = [reportColumnName[reportColumnName.month]];
    export const number: string[] = [
        reportColumnName[reportColumnName.impressions],
        reportColumnName[reportColumnName.clicks],
        reportColumnName[reportColumnName.conversions],
        reportColumnName[reportColumnName.transactionItems],
        reportColumnName[reportColumnName.transactionAmount],
        reportColumnName[reportColumnName.transactionAmountReward],
        reportColumnName[reportColumnName.atCommission],
        reportColumnName[reportColumnName.merchantAgentCommission],
        reportColumnName[reportColumnName.publisherAgentCommission],
        reportColumnName[reportColumnName.totalCommission],
        reportColumnName[reportColumnName.campaignFixedFee],
        reportColumnName[reportColumnName.pendingConversions],
        reportColumnName[reportColumnName.rejectedConversions],
        reportColumnName[reportColumnName.approvedConversions],
        publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.clickCount],
        publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.openCount],
        publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.sendCount]
    ];
    export const percentage: string[] = [
        reportColumnName[reportColumnName.clickThroughRate],
        reportColumnName[reportColumnName.conversionRate],
        reportColumnName[reportColumnName.approvalRate],
        publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.openRate],
        publisherOnboardingEmailReportColumnName[publisherOnboardingEmailReportColumnName.clickRate]
    ];
    export const string: string[] = [
        siteReportColumnName[siteReportColumnName.publisherId],
        siteReportColumnName[siteReportColumnName.siteId],
        reportColumnName[reportColumnName.campaignId],
        reportColumnName[reportColumnName.campaignName],
        reportColumnName[reportColumnName.campaignStatus],
        reportColumnName[reportColumnName.merchantId],
        reportColumnName[reportColumnName.merchantName]
    ];
};