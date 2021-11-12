export module campaignClosureStatus {
    export const validating: string = 'Validating';
    export const approvedAndPendingForMerchantPayment: string = `Approved and pending for merchant's payment`;
    export const closed: string = 'Closed';
}

export module statusToChanges {
    export const finish: string = `Finish validation and pend for merchant's payment`;
    export const close: string = 'Close';
}
export const lastMonth = 1;
