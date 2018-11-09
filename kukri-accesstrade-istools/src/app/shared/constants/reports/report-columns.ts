export enum reportColumnName {
    date,
    month,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionItems,
    transactionAmount,
    reward,
    earningsPerClick,
    creativeId,
    creativeName,
    campaignId,
    campaignName,
    deviceType,
    campaignStatus,
    merchantId,
    merchantName,
    clickReward,
    salesReward,
    atCommission,
    merchantAgentCommission,
    publisherAgentCommission,
    totalCommission,
    campaignFixedFee,
    pendingConversionCount,
    rejectedConversionCount,
    approvedConversionCount,
    approvalRate
};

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
    reportColumnName[reportColumnName.reward],
    reportColumnName[reportColumnName.atCommission],
    reportColumnName[reportColumnName.merchantAgentCommission],
    reportColumnName[reportColumnName.publisherAgentCommission],
    reportColumnName[reportColumnName.totalCommission],
    reportColumnName[reportColumnName.campaignFixedFee],
    reportColumnName[reportColumnName.pendingConversionCount],
    reportColumnName[reportColumnName.rejectedConversionCount],
    reportColumnName[reportColumnName.approvedConversionCount],
    reportColumnName[reportColumnName.approvalRate]
];

export const reportTableColumnNamesForDeviceByConfirmationDate: string[] = [
    reportColumnName[reportColumnName.deviceType],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward],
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
        reportColumnName[reportColumnName.reward],
        reportColumnName[reportColumnName.earningsPerClick]
    ];
    export const percentage: string[] = [
        reportColumnName[reportColumnName.clickThroughRate],
        reportColumnName[reportColumnName.conversionRate]
    ];
    export const string: string[] = [
        reportColumnName[reportColumnName.creativeId],
        reportColumnName[reportColumnName.campaignId]
    ];
};

export const reportChartSeriesNames: string[] = [
    reportColumnName[reportColumnName.impressions],
    reportColumnName[reportColumnName.clicks],
    reportColumnName[reportColumnName.clickThroughRate],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.conversionRate],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward],
    reportColumnName[reportColumnName.earningsPerClick]
];

export module columnNameForChangeTitle {
    export const date: string = reportColumnName[reportColumnName.date];
    export const month: string = reportColumnName[reportColumnName.month];
}

export const reportChartSeriesByConfirmationDate: string[] = [
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward]
];