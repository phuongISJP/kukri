export module PaymentStatus {
    export const unpaid: string = 'UNPAID';
    export const paid: string = 'PAID';
    export const underProcess: string = 'UNDER_PROCESS';
    export const confirmed: string = 'CONFIRMED';
    export const problemReported: string = 'PROBLEM_REPORTED';
}
;

export module PaymentStatusIconClass {
    export const paid: string = "ion-social-usd btn-primary";
    export const underProcess: string = "ion-ios-clock btn-info ";
    export const confirmed: string = 'ion-checkmark btn-success';
    export const problemReported: string = 'ion-help btn-warning';
}
;
export const excelFileMIMEType: string = "application/vnd.ms-excel";
export const zipFileMIMEType: string = "application/zip";

export module PaymentLocalizationNames {
    export const paymentRequest: string = "Are you sure you'd like to request a payout of {} for {}?";
    export const confirmPayment: string = "Are you sure you'd like to confirm the payment for {}?";
    export const problemReport: string = "Are you sure you'd like to report a problem for the payment of {}?";
}
export module PaymentLocalizationParameterNames {
    export const unpaidAmount: string = "unpaidAmount";
    export const rewardApprovedMonth: string = "rewardApprovedMonth";
    export const paymentDate: string = "paymentDate";
}

export module PaymentProcessStageDetailTitles {
    export const REWARD_PENDING: string = "Reward Pending for Approval";
    export const REWARD_PENDING_MERCHANT_PAYMENT: string = "Reward Pending for Merchant's Payment";
    export const REWARD_PENDING_INVOICE_CONFIRMATION: string = "Pending for Invoice Confirmation";
    export const BALANCE_FORWARDED_FROM: string = "Balance Forwarded from";
    export const REWARD_APPROVED_LAST_MONTH: string = "Reward Approved Last Month";
    export const REWARD_BEING_PROCESSED_PAYMENT: string = "Reward Being Processed for Payment";
    export const REWARD_PAID_THIS_MONTH: string = "Reward Paid This Month";
    export const BALANCE_FORWARDING_NEXT_MONTH: string = "Balance Forwarding to Next Month";
}

export const MIN_PAYMENT_TOOLTIP_ID = 'MinimumPaymentToolTipID{}';
export const MIN_PAYMENT_TOOLTIP_SG = 'MinimumPaymentToolTipSG{}';
export const MIN_PAYMENT_TOOLTIP_MY = 'MinimumPaymentToolTipMY{}';
export const MIN_PAYMENT_TOOLTIP_TH = 'MinimumPaymentToolTipTH{}';

export enum MinimumPayment {
    ID = 100000,
    SG = 50,
    MY = 60,
    TH = 500,
    ID_INTERNATIONAL = 500,
    SG_INTERNATIONAL = 500,
    MY_INTERNATIONAL = 600,
    TH_INTERNATIONAL = 10000
}

export enum UserCurrencies {
    IDR = 'IDR',
    SGD = 'SGD',
    MYR = 'MYR',
    THB = 'THB'
}
