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