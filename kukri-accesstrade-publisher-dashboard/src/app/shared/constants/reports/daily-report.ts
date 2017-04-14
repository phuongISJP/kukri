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

export const dailyReportTableColumnNames: string[] = [
    dailyReportColumnName[dailyReportColumnName.date],
    dailyReportColumnName[dailyReportColumnName.impressions],
    dailyReportColumnName[dailyReportColumnName.clicks],
    dailyReportColumnName[dailyReportColumnName.clickThroughRate],
    dailyReportColumnName[dailyReportColumnName.conversions],
    dailyReportColumnName[dailyReportColumnName.conversionRate],
    dailyReportColumnName[dailyReportColumnName.transactionAmount],
    dailyReportColumnName[dailyReportColumnName.reward],
    dailyReportColumnName[dailyReportColumnName.earningsPerClick]
];

export const dailyReportChartSeriesNames: string[] = [
    dailyReportColumnName[dailyReportColumnName.impressions],
    dailyReportColumnName[dailyReportColumnName.clicks],
    dailyReportColumnName[dailyReportColumnName.clickThroughRate],
    dailyReportColumnName[dailyReportColumnName.conversions],
    dailyReportColumnName[dailyReportColumnName.conversionRate],
    dailyReportColumnName[dailyReportColumnName.transactionAmount],
    dailyReportColumnName[dailyReportColumnName.reward],
    dailyReportColumnName[dailyReportColumnName.earningsPerClick]
];

export module dailyReportColumnType {
    export const date: number[] = [dailyReportColumnName.date];
    export const month: number[] = [];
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