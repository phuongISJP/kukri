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

export const monthlyReportTableColumnNames: string[] = [
    monthlyReportColumnName[monthlyReportColumnName.month],
    monthlyReportColumnName[monthlyReportColumnName.impressions],
    monthlyReportColumnName[monthlyReportColumnName.clicks],
    monthlyReportColumnName[monthlyReportColumnName.clickThroughRate],
    monthlyReportColumnName[monthlyReportColumnName.conversions],
    monthlyReportColumnName[monthlyReportColumnName.conversionRate],
    monthlyReportColumnName[monthlyReportColumnName.transactionAmount],
    monthlyReportColumnName[monthlyReportColumnName.reward],
    monthlyReportColumnName[monthlyReportColumnName.earningsPerClick]
];

export const monthlyReportChartSeriesNames: string[] = [
    monthlyReportColumnName[monthlyReportColumnName.impressions],
    monthlyReportColumnName[monthlyReportColumnName.clicks],
    monthlyReportColumnName[monthlyReportColumnName.clickThroughRate],
    monthlyReportColumnName[monthlyReportColumnName.conversions],
    monthlyReportColumnName[monthlyReportColumnName.conversionRate],
    monthlyReportColumnName[monthlyReportColumnName.transactionAmount],
    monthlyReportColumnName[monthlyReportColumnName.reward],
    monthlyReportColumnName[monthlyReportColumnName.earningsPerClick]
];

export module monthlyReportColumnType {
    export const date: number[] = [];
    export const month: number[] = [monthlyReportColumnName.month];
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