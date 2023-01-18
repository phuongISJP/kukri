export module updateIdType {
    export const conversionId: string = "CONVERSION_ID";
    export const transactionId: string = "TRANSACTION_ID";
}
export const updateIdTypes: string[] = [updateIdType.conversionId, updateIdType.transactionId];

export const dateMediumFormat: string = "MMM d, y";

export module conversionLocalizationMessages {
    export const updateEmailMessage: string = "updateEmailMessage";
    export const updateConfirmMessage: string = "updateConfirmMessage";
    export const updateConfirmMessageIgnoreConfirmmationDate: string = "updateConfirmMessageIgnoreConfirmmationDate";
    export const updateFailMessage: string = "updateFailMessage";
    export const registerConfirmMessage: string = "registerConfirmMessage";
    export const registerConfirmMessageCsv : string = 'registerConfirmMessageCsv'
}

export module conversionPopupActionsButtonClass {
    export const xsW30: string = "text-center-xs buttons-xs w30-xs";
}

export module conversionPopupActionsButtonName {
    export const confirmation: string = "Yes";
    export const cancellation: string = "No";
}

export module conversionPopupTitleOptions {
    export const requestAcceptedTitle: string = "Your request has been accepted!";
    export const requestFailedTitle: string = "Sorry! Your request failed.";
    export const updateTitle: string = "Update";
}

export module conversionUpdateConfirmParamNames {
    export const conversionStatus: string = "conversionStatus";
    export const confirmationDate: string = "confirmationDate";
    export const conversionIds: string = "conversionIds";
    export const email: string = "email";
    export const conversionCount: string = "conversionCount";
}

export module conversionUpdateEmailParamNames {
    export const updateStaffEmailUrl: string = "updateStaffEmailUrl";
}

export module conversionUpdateFailParamNames {
    export const errorCode: string = "errorCode";
    export const errorMessage: string = "errorMessage";
}

export module conversionUpdateMessages {
    export const updateSuccessMessage: string = "It may take several minutes for the system to update the conversions. Please kindly wait for the email. Thank you.";
    export const updateFailMessage: string = "Sorry!Your request failed";
    export const updateStaffEmailUrl: string = "/s/account-setting";
    export const registerSuccessMessage: string = "It may take several minutes for the system to register the report. Please kindly wait for the email. Thank you.";
    export const updateTotalPriceSuccessMessage: string = "Update process has started. You will be notified via email after completion."
}

export module conversionConfirmationTimeType {
    export const today: string = "TODAY";
    export const endOfTargetMonth: string = "END_OF_TARGET_MONTH";
    export const custom: string = "CUSTOM";
}
