export enum monthlyReportColumnName {
    month,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionAmount,
    reward,
    earningsPerClick
};

export module monthlyReportColumnType {
    export const date: number[] = [monthlyReportColumnName.month];
    export const number: number[] = [
        monthlyReportColumnName.impressions,
        monthlyReportColumnName.clicks,
        monthlyReportColumnName.conversions,
        monthlyReportColumnName.transactionAmount,
        monthlyReportColumnName.reward,
        monthlyReportColumnName.earningsPerClick
    ];
    export const percentage: number[] = [
        monthlyReportColumnName.clickThroughRate,
        monthlyReportColumnName.conversionRate
    ];
};