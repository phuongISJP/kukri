import { conversionStatus } from './report-conditions';

/**
 *  Conversion statuses
 */
export const conversionStatuses: string[] = [conversionStatus.approved, conversionStatus.pending, conversionStatus.rejected];
export module conversionStatusIconClass {
    export const approved: string = 'btn-info ion-checkmark';
    export const pending: string = 'btn-primary ion-ios-clock';
    export const rejected: string = 'btn-danger ion-close';
};
export const fixedExportHeaders: {[key: string]: string} = {
    siteName: "Site",
    campaignName: "Campaign Name",
    verificationId: "Transaction ID",
    status: "Status",
    clickTime: "Click Time",
    conversionTime: "Conversion Time",
    confirmationTime: "Confirmation Time",
    creativeId: "Creative Id",
    reward: "Reward",
    transactionAmount: "Total Price",
    conversionId: "Sequence Number",
    sessionId: "Session ID",
};