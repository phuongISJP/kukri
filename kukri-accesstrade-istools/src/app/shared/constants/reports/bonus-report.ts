export const bonusTableColumnNames: { [key: string]: string } = {
    bonusId: 'Bonus ID',
    status: 'Status',
    campaignId: 'Campaign ID',
    campaignName: 'Campaign Name',
    confirmationTime: 'Confirmation Date',
    publisherBonus: 'Publisher Bonus',
    atBonus: 'AT Bonus',
    publisherAgentBonus: 'Publisher Agent Bonus',
    merchantAgentBonus: 'Merchant Agent Bonus',
    siteId: 'Site ID',
    bonusSettingId: 'Bonus Setting ID',
    mapping: 'Mapping',
    sequenceNumber : 'Sequence Number',
    conversionId: 'Conversion ID',
    conversionTime: 'Conversion Date',
};
export const emptyCell : string = '--';
export const messageIgnoreApprove : string = 'Can not approve already approved bonus';
export const messageIgnoreReject : string = 'Can not reject already rejected bonus';

export module bonusReportPopupTitleOptions {
    export const requestAcceptedTitle: string = "Your request has been accepted!";
    export const requestFailedTitle: string = "Sorry! Your request failed.";
    export const updateTitle: string = "Update";
}

export module bonusReportPopupActionsButtonClass {
    export const xsW30: string = "text-center-xs buttons-xs w30-xs";
}

export module bonusReportPopupActionsButtonName {
    export const confirmation: string = "Yes";
    export const cancellation: string = "No";
}

export module bonusReportUpdateConfirmParamNames {
    export const bonusStatus: string = "bonusStatus";
    export const confirmationDate: string = "confirmationDate";
    export const bonusIds: string = "bonusIds";
    export const email: string = "email";
    export const bonusCount: string = "bonusCount";
}

export module bonusReportLocalizationMessages {
    export const updateEmailMessage: string = "updateEmailMessage";
    export const updateConfirmMessage: string = "updateBonusConfirmMessage";
    export const updateFailMessage: string = "updateBonusFailMessage";
}

export module bonusReportUpdateEmailParamNames {
    export const updateStaffEmailUrl: string = "updateStaffEmailUrl";
}

export module bonusReportUpdateMessages {
    export const updateSuccessMessage: string = "It may take several minutes for the system to update the bonus. Please kindly wait for the email. Thank you.";
    export const updateFailMessage: string = "Sorry!Your request failed";
    export const updateStaffEmailUrl: string = "/s/account-setting";
}

export module bonusReportUpdateFailParamNames {
    export const errorCode: string = "errorCode";
    export const errorMessage: string = "errorMessage";
}
