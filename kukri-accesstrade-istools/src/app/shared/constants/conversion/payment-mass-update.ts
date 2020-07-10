export module paymentMassUpdateConfirmParamNames {
    export const paidDate: string = "paidDate";
    export const paymentStatus: string = "paymentStatus";
    export const invoiceNumbers: string = "invoiceNumbers";
    export const email: string = "email";
    export const paymentCount: string = "paymentCount";
}

export module paymentLocalizationMessages {
    export const paymentUpdateEmailMessage: string = "paymentUpdateEmailMessage";
    export const paymentUpdateConfirmMessage: string = "paymentUpdateConfirmMessage";
    export const updateFailMessage: string = "updateFailMessage";
    export const registerConfirmMessage: string = "registerConfirmMessage";
}

export module paymentUpdateMessages {
    export const updateSuccessMessage: string = "It may take several minutes for the system to update the payments. Please kindly wait for the email. Thank you.";
    export const updateFailMessage: string = "Sorry!Your request failed";
    export const updateStaffEmailUrl: string = "/s/account-setting";
    export const registerSuccessMessage: string = "It may take several minutes for the system to register the report. Please kindly wait for the email. Thank you.";
}
