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
export const campaignClosureSummaryPath: string = "/v1/staff/campaign-closure/summary";
export const pendingForMerchantPaymentConfigurationsPath: string = "/v1/staff/countries/find-pending-for-merchant-payment-configurations";