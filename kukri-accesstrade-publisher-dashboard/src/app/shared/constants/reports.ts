export enum reportColumnName {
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

export module conversionStatus {
    export const approved: string = 'APPROVED';
    export const pending: string = 'PENDING';
    export const rejected: string = 'REJECTED';
};

export module deviceType {
    export const all: string = 'ALL';
    export const desktop: string = 'DESKTOP';
    export const mobile: string = 'MOBILE';
    export const tablet: string = 'TABLET';
};

export const dailyReportDefaultFromDateDaysBeforeToday: number = 6;
export const dailyReportMaxDays: number = 180;
export const reportMinDate: string = '2013-01-01';