export module PaymentStatus {
    export const unpaid: string = 'UNPAID';
    export const paid: string = 'PAID';
    export const underProcess: string = 'UNDER_PROCESS';
    export const confirmed: string = 'CONFIRMED';
    export const problemReported: string = 'PROBLEM_REPORTED';
};

export module PaymentStatusIconClass {
    export const paid: string = "ion-social-usd btn-primary";
    export const underProcess: string = "ion-ios-clock btn-info ";
    export const confirmed: string = 'ion-checkmark btn-success';
    export const problemReported: string = 'ion-help btn-warning';
};
export const excelFileMIMEType: string = "application/vnd.ms-excel";
export const zipFileMIMEType: string = "application/zip";

export module PaymentLocalizationNames{
    export const paymentRequest: string = "Are you sure you'd like to request a payout of {} for {}?";
    export const confirmPayment: string = "Are you sure you'd like to confirm the payment for {}?";
    export const problemReport: string = "Are you sure you'd like to report a problem for the payment of {}?";
}
export module PaymentLocalizationParameterNames{
    export const unpaidAmount: string = "unpaidAmount";
    export const rewardApprovedMonth: string = "rewardApprovedMonth";
    export const paymentDate: string = "paymentDate";
}

export module PaymentProcessStageDetailTitles {
    export const rewardPending: string = "Reward Pending for Approval";
    export const rewardPendingMerchantPayment: string = "Reward Pending for Merchant's Payment";
    export const rewardPendingInvoiceConfirmation: string = "Pending for Invoice Confirmation";
    export const balanceForwardedFrom: string = "Balance Forwarded from";
    export const rewardApprovedLastMonth: string = "Reward Approved Last Month";
    export const rewardBeingProcessedPayment: string = "Reward Being Processed for Payment";
    export const rewardPaidThisMonth: string = "Reward Paid This Month";
    export const balanceForwardingNextMonth: string = "Balance Forwarding to Next Month";
}