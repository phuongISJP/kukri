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

export const customReportTableColumnNames: string[] = [
    customReportColumnName[customReportColumnName.date],
    customReportColumnName[customReportColumnName.impressions],
    customReportColumnName[customReportColumnName.clicks],
    customReportColumnName[customReportColumnName.clickThroughRate],
    customReportColumnName[customReportColumnName.conversions],
    customReportColumnName[customReportColumnName.conversionRate],
    customReportColumnName[customReportColumnName.transactionAmount],
    customReportColumnName[customReportColumnName.reward],
    customReportColumnName[customReportColumnName.earningsPerClick]
];

export const customReportChartSeriesNames: string[] = [
    customReportColumnName[customReportColumnName.impressions],
    customReportColumnName[customReportColumnName.clicks],
    customReportColumnName[customReportColumnName.clickThroughRate],
    customReportColumnName[customReportColumnName.conversions],
    customReportColumnName[customReportColumnName.conversionRate],
    customReportColumnName[customReportColumnName.transactionAmount],
    customReportColumnName[customReportColumnName.reward],
    customReportColumnName[customReportColumnName.earningsPerClick]
];

export module customReportColumnType {
    export const date: number[] = [customReportColumnName.date];
    export const month: number[] = [];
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