export enum reportColumnName {
    date,
    month,
    impressions,
    clicks,
    clickThroughRate,
    conversions,
    conversionRate,
    transactionItems,
    transactionAmount,
    reward,
    earningsPerClick,
    creativeId,
    creativeName,
    campaignId,
    campaignName,
    deviceType,
    creativeDisplayedName,
    campaignDisplayedName,
    refereeId,
    refereeStatus,
    subIdDisplayedName,
    subIdType
};

export const reportTableColumnNames: string[] = [
    reportColumnName[reportColumnName.impressions],
    reportColumnName[reportColumnName.clicks],
    reportColumnName[reportColumnName.clickThroughRate],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.conversionRate],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward],
    reportColumnName[reportColumnName.earningsPerClick]
];

export const reportTableColumnNamesForDeviceByConfirmationDate: string[] = [
    reportColumnName[reportColumnName.deviceType],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward],
];

export module reportColumnType {
    export const date: string[] = [reportColumnName[reportColumnName.date]];
    export const month: string[] = [reportColumnName[reportColumnName.month]];
    export const number: string[] = [
        reportColumnName[reportColumnName.impressions],
        reportColumnName[reportColumnName.clicks],
        reportColumnName[reportColumnName.conversions],
        reportColumnName[reportColumnName.transactionItems],
        reportColumnName[reportColumnName.transactionAmount],
        reportColumnName[reportColumnName.reward],
        reportColumnName[reportColumnName.earningsPerClick]
    ];
    export const percentage: string[] = [
        reportColumnName[reportColumnName.clickThroughRate],
        reportColumnName[reportColumnName.conversionRate]
    ];
    export const string: string[] = [
        reportColumnName[reportColumnName.creativeId],
        reportColumnName[reportColumnName.campaignId]
    ];
};

export const reportChartSeriesNames: string[] = [
    reportColumnName[reportColumnName.impressions],
    reportColumnName[reportColumnName.clicks],
    reportColumnName[reportColumnName.clickThroughRate],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.conversionRate],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward],
    reportColumnName[reportColumnName.earningsPerClick]
];

export module columnNameForChangeTitle {
    export const date: string = reportColumnName[reportColumnName.date];
    export const month: string = reportColumnName[reportColumnName.month];
}

export const reportChartSeriesByConfirmationDate: string[] = [
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.transactionItems],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward]
];

export const reportChartSeriesBySubID: string[] = [
    reportColumnName[reportColumnName.clicks],
    reportColumnName[reportColumnName.conversions],
    reportColumnName[reportColumnName.conversionRate],
    reportColumnName[reportColumnName.transactionAmount],
    reportColumnName[reportColumnName.reward],
    reportColumnName[reportColumnName.earningsPerClick]
];