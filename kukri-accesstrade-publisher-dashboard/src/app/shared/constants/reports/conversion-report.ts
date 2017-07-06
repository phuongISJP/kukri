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
export const exportHeader: {[key: string]: string} = {
    siteName: "Site",
    campaignName: "Campaign Name",
    status: "Status",
    clickTime: "Click Date",
    conversionTime: "Occur Date",
    confirmationTime: "Approved Date",
    creativeId: "Creative Id",
    reward: "Reward Amount",
    transactionAmount: "Total Price",
    conversionId: "seqNo",
    sessionId: "Session ID",
    click_referer: "click_referer",
    click_url: "click_url",
    click_user_agent: "click_user_agent",
    utm_content: "utm_content",
    utm_source: "utm_source",
    utm_tool: "utm_tool"
}