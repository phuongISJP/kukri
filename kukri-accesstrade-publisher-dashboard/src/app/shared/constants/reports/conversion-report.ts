import { ItemGroup } from "../../models/common/item-group.model";
import { FilterTab, GroupFilterTab } from "../../components/filter-tabs/filter-tabs.component";


export namespace conversionStatusIconClass {
    export const approved: string = 'badge-success';
    export const pending: string = 'badge-warning';
    export const rejected: string = 'badge-danger';
};

export enum exportConversionHeaderKeys {
    siteName,
    campaignId,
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
    opt10,
    postbackStatus,
    postbackErrorCount,
    lastedPostbackTime,
    postbackUrl
}

export const fixedExportHeaders: { [key: string]: string } = {
    'Site': exportConversionHeaderKeys[exportConversionHeaderKeys.siteName],
    'campaignId': exportConversionHeaderKeys[exportConversionHeaderKeys.campaignId],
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

export const fixedExportConversionPostbackHeaders: { [key: string]: string } = {
    'Site': exportConversionHeaderKeys[exportConversionHeaderKeys.siteName],
    'campaignId': exportConversionHeaderKeys[exportConversionHeaderKeys.campaignId],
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
    'Postback Status': exportConversionHeaderKeys[exportConversionHeaderKeys.postbackStatus],
    'Postback Error Count': exportConversionHeaderKeys[exportConversionHeaderKeys.postbackErrorCount],
    'Postback Time': exportConversionHeaderKeys[exportConversionHeaderKeys.lastedPostbackTime],
    'Postback URL': exportConversionHeaderKeys[exportConversionHeaderKeys.postbackUrl],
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

export const fixedExportConversionPostbacHeaderLabels = Object.keys(fixedExportConversionPostbackHeaders);

export module conversionLocalizationMessages {
    export const confirmationPopupTitle: string = "ConfirmationPopupTitle";
    export const confirmationPopupMessage: string = "ConfirmationPopupMessage";
    export const informationPopupTitle: string = "InformationPopupTitle";
    export const informationPopupMessage: string = "InformationPopupMessage";
}

export const csvFileMIMEType: string = "text/csv";

export const pageSizes: ItemGroup[] = [
    new ItemGroup('10', 10),
    new ItemGroup('20', 20),
    new ItemGroup('30', 30),
    new ItemGroup('50', 50),
    new ItemGroup('100', 100)
];

export const CAMPAIGN_CONVERSION_FILTER_TAB_GROUPS: GroupFilterTab[] = [
    { groupName: 'Confirmation Time', groupKey: 'confirmationTime', selected: false, items: [] },
    {
        groupName: 'Device', groupKey: 'device', selected: false, items: [
            { name: 'Browser', key: 'browser', selected: false },
            { name: 'Device Brand', key: 'deviceBrand', selected: false },
            { name: 'Device Type', key: 'deviceType', selected: false },
            { name: 'User Agent', key: 'userAgent', selected: false }
        ]
    },
    {
        groupName: 'Location', groupKey: 'location', selected: false, items: [
            { name: 'City', key: 'city', selected: false },
            { name: 'Country', key: 'country', selected: false },
            { name: 'IP Address', key: 'ipAddress', selected: false }
        ]
    },
    {
        groupName: 'Parameters', groupKey: 'parameters', selected: false, items: [
            { name: 'Custom Sub ID', key: 'customSubId', selected: false },
            { name: 'OPT Sub ID', key: 'optSubId', selected: false },
            { name: 'Target Sub ID', key: 'targetSubId', selected: false },
            { name: 'UTM Sub ID', key: 'utmSubId', selected: false }
        ]
    },
    {
        groupName: 'Referral', groupKey: 'referral', selected: false, items: [
            { name: 'Clicked Affiliation Link', key: 'clickedAffiliationLink', selected: false },
            { name: 'Referral Domain', key: 'referralDomain', selected: false },
            { name: 'Referral URL', key: 'referralUrl', selected: false }
        ]
    }
];

export const ARRAY_FIELD_KEYS: string[] = ['utmSubId', 'targetSubId', 'optSubId', 'customSubId'];
