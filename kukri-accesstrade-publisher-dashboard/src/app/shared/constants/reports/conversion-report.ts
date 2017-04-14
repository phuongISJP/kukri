export enum conversionReportColumnName {
    campaignName,
    verificationId,
    clickTime,
    conversionTime,
    confirmationTime,
    reward,
    status
};

export module conversionReportColumnType {
    export const date: number[] = [
        conversionReportColumnName.clickTime,
        conversionReportColumnName.conversionTime,
        conversionReportColumnName.confirmationTime
    ];
};