export module conversionStatus {
    export const all: string = 'ALL';
    export const approved: string = 'APPROVED';
    export const pending: string = 'PENDING';
    export const rejected: string = 'REJECTED';
};

export module deviceType {
    export const all: string = 'ALL';
    export const desktop: string = 'DESKTOP';
    export const android: string = 'ANDROID';
    export const iphone: string = 'IPHONE';
    export const androidTab: string = 'ANDROID_TAB';
    export const ipad: string = 'IPAD';
};

export module periodBase {
    export const conversionDate: string = 'CONVERSION_DATE';
    export const confirmationDate: string = 'CONFIRMATION_DATE';
}

export const deviceTypes: string[] = [deviceType.all, deviceType.desktop, deviceType.android, deviceType.iphone, deviceType.androidTab, deviceType.ipad];

export const dailyReportDefaultFromDateDaysBeforeToday: number = 6;
export const dailyReportMaxDays: number = 180;
export const monthlyReportMaxDays: number = 365;
export const monthlyReportDefaultFromMonthsBefore: number = 11;
export const reportMinDate: string = '2013-01-01';

export module tableChartSizesModule {
    export const size1: number = 10;
    export const size2: number = 20;
    export const size3: number = 30;
    export const size4: number = 50;
    export const size5: number = 100;
}

export const tableChartSizes:number[] = [
    tableChartSizesModule.size1,
    tableChartSizesModule.size2,
    tableChartSizesModule.size3,
    tableChartSizesModule.size4,
    tableChartSizesModule.size5
];