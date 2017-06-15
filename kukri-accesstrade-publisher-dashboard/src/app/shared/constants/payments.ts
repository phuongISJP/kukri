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
export const InvoiceDefaultFileName: string = "Invoice";
export const ExelFileExtension: string = "application/vnd.ms-excel";

