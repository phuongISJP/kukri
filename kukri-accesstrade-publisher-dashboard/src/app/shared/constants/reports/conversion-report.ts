import { conversionStatus } from './report-conditions';

/**
 *  Conversion statuses
 */
export const conversionStatuses: string[] = [conversionStatus.approved, conversionStatus.pending, conversionStatus.rejected];
export module conversionStatusIconClass {
    export const approved: string = 'btn-info ion-checkmark';
    export const pending: string = 'btn-primary ion-ios-clock';
    export const rejected: string = 'btn-danger ion-close';
};

export enum exportConversionHeaderKeys {
    siteName,
    campaignName,
    verificationId,
    status,
    clickTime,
    conversionTime,
    confirmationTime,
    categoryId,
    id,
    unitPrice,
    quantity,
    transactionAmount,
    reward,
    productConversionId,
    creativeId,
    sessionId,
    products,
    conversionId,
    totalPrice,
    customerType,
    ipAddress,
    country,
    city,
    userAgent,
    deviceType,
    deviceBrand,
    browser,
    language,
    referralDomain,
    referralUrl,
    utmSource,
    utmMedium,
    utmContent,
    utmCampaign,
    utmTerm,
    targetAge,
    targetGender,
    targetInterest,
    targetMaritalStatus,
    targetParentalStatus,
    targetEducation,
    targetEmployment,
    targetLifeEvent,
    targetHomeownership,
    targetIncome,
    opt1,
    opt2,
    opt3,
    opt4,
    opt5,
    opt6,
    opt7,
    opt8,
    opt9,
    opt10
}

export const fixedExportHeaders: { [key: string]: string } = {
    'Site': exportConversionHeaderKeys[exportConversionHeaderKeys.siteName],
    'Campaign Name': exportConversionHeaderKeys[exportConversionHeaderKeys.campaignName],
    'Transaction ID': exportConversionHeaderKeys[exportConversionHeaderKeys.verificationId],
    'Customer Type': exportConversionHeaderKeys[exportConversionHeaderKeys.customerType],
    'Status': exportConversionHeaderKeys[exportConversionHeaderKeys.status],
    'Click Time': exportConversionHeaderKeys[exportConversionHeaderKeys.clickTime],
    'Conversion Time': exportConversionHeaderKeys[exportConversionHeaderKeys.conversionTime],
    'Confirmation Time': exportConversionHeaderKeys[exportConversionHeaderKeys.confirmationTime],
    'Category ID': exportConversionHeaderKeys[exportConversionHeaderKeys.categoryId],
    'Product ID': exportConversionHeaderKeys[exportConversionHeaderKeys.id],
    'Unit Price': exportConversionHeaderKeys[exportConversionHeaderKeys.unitPrice],
    'Quantity': exportConversionHeaderKeys[exportConversionHeaderKeys.quantity],
    'Total Price': exportConversionHeaderKeys[exportConversionHeaderKeys.totalPrice],
    'Reward': exportConversionHeaderKeys[exportConversionHeaderKeys.reward],
    'Sequence Number': exportConversionHeaderKeys[exportConversionHeaderKeys.productConversionId],
    'Creative ID': exportConversionHeaderKeys[exportConversionHeaderKeys.creativeId],
    'Session ID': exportConversionHeaderKeys[exportConversionHeaderKeys.sessionId],
    'IP Address': exportConversionHeaderKeys[exportConversionHeaderKeys.ipAddress],
    'Country': exportConversionHeaderKeys[exportConversionHeaderKeys.country],
    'City': exportConversionHeaderKeys[exportConversionHeaderKeys.city],
    'User Agent': exportConversionHeaderKeys[exportConversionHeaderKeys.userAgent],
    'Device Type': exportConversionHeaderKeys[exportConversionHeaderKeys.deviceType],
    'Device Brand': exportConversionHeaderKeys[exportConversionHeaderKeys.deviceBrand],
    'Browser': exportConversionHeaderKeys[exportConversionHeaderKeys.browser],
    'Language': exportConversionHeaderKeys[exportConversionHeaderKeys.language],
    'Referral Domain': exportConversionHeaderKeys[exportConversionHeaderKeys.referralDomain],
    'Referral Url': exportConversionHeaderKeys[exportConversionHeaderKeys.referralUrl],
    'utm_source': exportConversionHeaderKeys[exportConversionHeaderKeys.utmSource],
    'utm_medium': exportConversionHeaderKeys[exportConversionHeaderKeys.utmMedium],
    'utm_content': exportConversionHeaderKeys[exportConversionHeaderKeys.utmContent],
    'utm_campaign': exportConversionHeaderKeys[exportConversionHeaderKeys.utmCampaign],
    'utm_term': exportConversionHeaderKeys[exportConversionHeaderKeys.utmTerm],
    'target_age': exportConversionHeaderKeys[exportConversionHeaderKeys.targetAge],
    'target_gender': exportConversionHeaderKeys[exportConversionHeaderKeys.targetGender],
    'target_interest': exportConversionHeaderKeys[exportConversionHeaderKeys.targetInterest],
    'target_marital_status': exportConversionHeaderKeys[exportConversionHeaderKeys.targetMaritalStatus],
    'target_parental_status': exportConversionHeaderKeys[exportConversionHeaderKeys.targetParentalStatus],
    'target_education': exportConversionHeaderKeys[exportConversionHeaderKeys.targetEducation],
    'target_employment': exportConversionHeaderKeys[exportConversionHeaderKeys.targetEmployment],
    'target_life_event': exportConversionHeaderKeys[exportConversionHeaderKeys.targetLifeEvent],
    'target_homeownership': exportConversionHeaderKeys[exportConversionHeaderKeys.targetHomeownership],
    'target_income': exportConversionHeaderKeys[exportConversionHeaderKeys.targetIncome],
    'opt_1': exportConversionHeaderKeys[exportConversionHeaderKeys.opt1],
    'opt_2': exportConversionHeaderKeys[exportConversionHeaderKeys.opt2],
    'opt_3': exportConversionHeaderKeys[exportConversionHeaderKeys.opt3],
    'opt_4': exportConversionHeaderKeys[exportConversionHeaderKeys.opt4],
    'opt_5': exportConversionHeaderKeys[exportConversionHeaderKeys.opt5],
    'opt_6': exportConversionHeaderKeys[exportConversionHeaderKeys.opt6],
    'opt_7': exportConversionHeaderKeys[exportConversionHeaderKeys.opt7],
    'opt_8': exportConversionHeaderKeys[exportConversionHeaderKeys.opt8],
    'opt_9': exportConversionHeaderKeys[exportConversionHeaderKeys.opt9],
    'opt_10': exportConversionHeaderKeys[exportConversionHeaderKeys.opt10],
};

export const fixedExportHeaderLabels = Object.keys(fixedExportHeaders);

export module conversionLocalizationMessages {
    export const confirmationPopupTitle: string = "ConfirmationPopupTitle";
    export const confirmationPopupMessage: string = "ConfirmationPopupMessage";
    export const informationPopupTitle: string = "InformationPopupTitle";
    export const informationPopupMessage: string = "InformationPopupMessage";
}