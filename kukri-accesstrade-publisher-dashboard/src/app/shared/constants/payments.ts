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
    export const rewardApproved: string = "Reward Approved";
    export const rewardBeingProcessedPayment: string = "Reward Being Processed Payment";
    export const rewardToBePaid: string = "Reward To Be Paid";
}

export const MIN_PAYMENT_TOOLTIP = 'MinimumPaymentToolTip{}';
export const MIN_PAYMENT_INTERNAL_VALUE_ID = '100.000';
export const MIN_PAYMENT_INTERNATIONAL_VALUE_ID = '500';
export const MIN_PAYMENT_INTERNAL_VALUE_SG = '50';
export const MIN_PAYMENT_INTERNATIONAL_VALUE_SG = '500';
export const MIN_PAYMENT_INTERNAL_VALUE_MY = '60';
export const MIN_PAYMENT_INTERNATIONAL_VALUE_MY = '600';
export const MIN_PAYMENT_INTERNAL_VALUE_TH = '500';
export const MIN_PAYMENT_INTERNATIONAL_VALUE_TH = '10,000';
