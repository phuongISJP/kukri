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