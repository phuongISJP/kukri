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