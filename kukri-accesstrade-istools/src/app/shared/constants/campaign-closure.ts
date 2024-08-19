export module campaignClosureStatus {
    export const validating: string = 'VALIDATING';
    export const approvedAndPendingForMerchantPayment: string = `PENDING_FOR_MERCHANT_PAYMENT`;
    export const closed: string = 'CLOSED';
}
export module statusToChanges {
    export const finish: string = `Finish validation and pend for merchant's payment`;
    export const close: string = 'Close';
}
export module campaignClosureActionType {
    export const finishVadidation: string = 'FINISH_VALIDATION';
    export const closeCampaign: string = 'CLOSE_CAMPAIGN';
}

export const lastMonth = 1;
export const campaignClosurePath: string = "/v1/staff/campaign-closure";
export const campaignClosureFindSummaryPath: string = "/v1/staff/campaign-closure/find-summary";
export const campaignClosureRequestSummaryPath: string = "/v1/staff/campaign-closure/request-summary";
export const pendingForMerchantPaymentConfigurationsPath: string = "/v1/staff/countries/find-pending-for-merchant-payment-configurations";
export const MAX_RETRIES: number = 15;
export const MAX_RETRIES_WITH_CAMPAIGN: number = 29;
export const tablePageSizes:number[] = [10, 25, 50];