export enum creativeReportColumnName {
    creativeId,
    creativeName,
    campaignName,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionAmount,
    reward,
    earningsPerClick
};

export const creativeReportTableColumnNames: string[] = [
    creativeReportColumnName[creativeReportColumnName.creativeId],
    creativeReportColumnName[creativeReportColumnName.creativeName],
    creativeReportColumnName[creativeReportColumnName.campaignName],
    creativeReportColumnName[creativeReportColumnName.impressions],
    creativeReportColumnName[creativeReportColumnName.clicks],
    creativeReportColumnName[creativeReportColumnName.clickThroughRate],
    creativeReportColumnName[creativeReportColumnName.conversions],
    creativeReportColumnName[creativeReportColumnName.conversionRate],
    creativeReportColumnName[creativeReportColumnName.transactionAmount],
    creativeReportColumnName[creativeReportColumnName.reward],
    creativeReportColumnName[creativeReportColumnName.earningsPerClick]
];

export const creativeReportChartSeriesNames: string[] = [
    creativeReportColumnName[creativeReportColumnName.impressions],
    creativeReportColumnName[creativeReportColumnName.clicks],
    creativeReportColumnName[creativeReportColumnName.clickThroughRate],
    creativeReportColumnName[creativeReportColumnName.conversions],
    creativeReportColumnName[creativeReportColumnName.conversionRate],
    creativeReportColumnName[creativeReportColumnName.transactionAmount],
    creativeReportColumnName[creativeReportColumnName.reward],
    creativeReportColumnName[creativeReportColumnName.earningsPerClick]
];

export module creativeReportColumnType {
    export const date: number[] = [];
    export const month: number[] = [];
    export const number: number[] = [
        creativeReportColumnName.creativeId,
        creativeReportColumnName.impressions,
        creativeReportColumnName.clicks,
        creativeReportColumnName.conversions,
        creativeReportColumnName.transactionAmount,
        creativeReportColumnName.reward,
        creativeReportColumnName.earningsPerClick
    ];
    export const percentage: number[] = [
        creativeReportColumnName.clickThroughRate,
        creativeReportColumnName.conversionRate
    ];
};