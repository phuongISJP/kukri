export enum customReportColumnName {
    date,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionAmount,
    reward,
    earningsPerClick
};

export module customReportColumnType {
    export const date: number[] = [customReportColumnName.date];
    export const number: number[] = [
        customReportColumnName.impressions,
        customReportColumnName.clicks,
        customReportColumnName.conversions,
        customReportColumnName.transactionAmount,
        customReportColumnName.reward,
        customReportColumnName.earningsPerClick
    ];
    export const percentage: number[] = [
        customReportColumnName.clickThroughRate,
        customReportColumnName.conversionRate
    ];
};