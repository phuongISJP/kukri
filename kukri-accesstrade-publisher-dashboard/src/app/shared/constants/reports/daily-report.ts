export enum dailyReportColumnName {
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

export module dailyReportColumnType {
    export const date: number[] = [dailyReportColumnName.date];
    export const number: number[] = [
        dailyReportColumnName.impressions,
        dailyReportColumnName.clicks,
        dailyReportColumnName.conversions,
        dailyReportColumnName.transactionAmount,
        dailyReportColumnName.reward,
        dailyReportColumnName.earningsPerClick
    ];
    export const percentage: number[] = [
        dailyReportColumnName.clickThroughRate,
        dailyReportColumnName.conversionRate
    ];
};