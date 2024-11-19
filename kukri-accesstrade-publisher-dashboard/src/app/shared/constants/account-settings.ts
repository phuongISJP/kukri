import { Item, ItemGroup, SubId, ItemTab } from '../models';

export module AccountTabName {
    export const profile: string = 'Profile';
    export const changePassword: string = 'Change Password';
    export const bankAccount: string = 'Bank Account';
    export const properties: string = 'Properties';
};

export enum PropertyTabIndexes {
    details,
    subId,
    postback,
}

export const PropertyTabNames = {
    details: 'Details',
    trackingUrl: 'Tracking URL',
    postback: 'Postback',
};
export const PropertyTabPaths = {
    base: '/dashboard/account-settings/property',
    list: '/dashboard/account-settings/properties/list',
    new: '/dashboard/account-settings/property/new',
    details: '/dashboard/account-settings/property/details',
    edit: '/dashboard/account-settings/property/edit',
    showSubId: '/dashboard/account-settings/property/tracking-url/show',
    editSubId: '/dashboard/account-settings/property/tracking-url/edit',
    showPostback: '/dashboard/account-settings/property/postback/show',
    editPostback: '/dashboard/account-settings/property/postback/edit',
};

export const PropertyTabs: ItemTab[] = [
    new ItemTab(PropertyTabNames.details, PropertyTabPaths.details),
    new ItemTab(PropertyTabNames.trackingUrl, PropertyTabPaths.showSubId),
    new ItemTab(PropertyTabNames.postback, PropertyTabPaths.showPostback),
];

export const PropertyStatus = {
    approved: 'APPROVED',
    rejected: 'REJECTED',
};

export module AccountTabPath  {
    export const profile : string = "/dashboard/account-settings/publisher-account/show";
    export const bankAccount : string = "/dashboard/account-settings/bank-account/show";
    export const changePassword : string = "/dashboard/account-settings/publisher-account/update-password";
    export const properties : string = "/dashboard/account-settings/properties/list";
    export const bankAccountEdit : string = "/dashboard/account-settings/bank-account/edit";
    export const profileEdit : string = "/dashboard/account-settings/publisher-account/edit";
    export const otpVerification : string = "/dashboard/account-settings/bank-account/otp-verification";
};

export const AccountSettingsTabs: ItemTab[] = [
    new ItemTab(AccountTabName.profile, AccountTabPath.profile),
    new ItemTab(AccountTabName.changePassword, AccountTabPath.changePassword),
    new ItemTab(AccountTabName.bankAccount, AccountTabPath.bankAccount),
    new ItemTab(AccountTabName.properties, AccountTabPath.properties),
];

/**
 *  SITE
 */
export const siteTypes: ItemGroup[] = [
    new ItemGroup("EMPTY", 0),
    new ItemGroup("BLOG", 1),
    new ItemGroup("SOCIAL_NETWORK", 5),
    new ItemGroup("COUPON", 7),
    new ItemGroup("CASHBACK", 9),
    new ItemGroup("REWARD_POINT", 2),
    new ItemGroup("FORUM", 6),
    new ItemGroup("COMMUNITY", 4),
    new ItemGroup("PORTAL", 8),
    new ItemGroup("SEARCH_ENGINE", 3),
    new ItemGroup("AFFILIATE_NETWORK", 10),
    new ItemGroup("OTHER_ADVERTISING_NETWORK", 11),
    new ItemGroup("INFLUENCER", 12),
    new ItemGroup("MEDIA_BUYER", 13),
    new ItemGroup("COMPARISON", 14),
    new ItemGroup("MEDIA", 15)
];
export const hasSiteTypeChildren: boolean = false;
export module siteStatus {
    export const approved: string = 'APPROVED';
    export const reviewing: string = 'REVIEWING';
    export const rejected: string = 'REJECTED';
};
export module siteStatusIconClass {
    export const approved: string = "ion-checkmark btn-success";
    export const reviewing: string = "ion-ios-clock btn-primary";
    export const rejected: string = "ion-close btn-danger";
};

/**
 *  SUB ID 
 */
export const siteSubIdLimit: number = 8;
export const siteOptSubIdLimit: number = 10;
export const MAX_SUB_IDS_MESSAGE = 'You can add maximum {} Sub IDs.';


/**
 *  POSTBACK 
 */
export module postbackParameterTypeName {
    export const fixed: string  = "FIXED";
    export const conversionData: string  = "CONVERSION_DATA";
    export const utm: string = "SUB_ID_UTM";
    export const target: string = "SUB_ID_TARGET";
    export const opt: string = "SUB_ID_OPT";
    export const custom: string = "SUB_ID_CUSTOME";
}

export const enum postbackParameterTypeValue {
    fixed = 1,
    subIdData = 2,
    conversionData = 3
};

export const postbackParameterTypes: Item[] = [
    new Item(postbackParameterTypeName.fixed, postbackParameterTypeValue.fixed),
    new Item(postbackParameterTypeName.conversionData, postbackParameterTypeValue.conversionData),
    new Item(postbackParameterTypeName.utm, postbackParameterTypeValue.subIdData),
    new Item(postbackParameterTypeName.target, postbackParameterTypeValue.subIdData),
    new Item(postbackParameterTypeName.opt, postbackParameterTypeValue.subIdData),
    new Item(postbackParameterTypeName.custom, postbackParameterTypeValue.subIdData)
];

/**
 *  BANK ACCOUNT 
 */
export const bankAccountTypes: ItemGroup[] = [
    new ItemGroup("CURRENT", 1),
    new ItemGroup("SAVINGS", 2)
];
export const domesticsBankCode: ItemGroup[] = [
    new ItemGroup("None", 0),
    new ItemGroup("ABA", 1),
    new ItemGroup("BLZ", 2),
    new ItemGroup("BSB", 3),
    new ItemGroup("IFSC", 4),
    new ItemGroup("Sort Code", 5),
];
/**
 * PUBLISHER ACCOUNT TYPE
 */
export enum accountTypes {
    INDIVIDUAL,
    LOCAL_COMPANY,
    OVERSEAS_COMPANY,
    OVERSEAS_COMPANY_COD,
    COMPANY_VAT,
    OVERSEAS_INDIVIDUAL,
    INFLUENCER
}

export const accountTypeNames = {
    individual: 'INDIVIDUAL',
    localCompany: 'LOCAL_COMPANY',
    overseasCompany: 'OVERSEAS_COMPANY',
    overseasCompanyCod: 'OVERSEAS_COMPANY_COD',
    companyVat: 'COMPANY_VAT',
    overseasIndividual: 'OVERSEAS_INDIVIDUAL',
    influencer: 'INFLUENCER'
}

export module CertificateApprovalStatus {
    export const approved: string = 'APPROVED';
    export const checking: string = 'CHECKING';
    export const rejected: string = 'REJECTED';
};

export module CertificateApprovalStatusIconClass {
    export const approved: string ='btn-success ion-checkmark';
    export const checking: string = 'btn-primary ion-ios-clock';
    export const rejected: string = 'btn-danger ion-close';
};

export const genderTypes: ItemGroup[] = [
    new ItemGroup("UNKNOWN", 0),
    new ItemGroup("MALE", 1),
    new ItemGroup("FEMALE", 2)
];

export const traffics: ItemGroup[] = [
    new ItemGroup("EMPTY", 0),
    new ItemGroup("ORGANIC_SEARCH", 1),
    new ItemGroup("PAID_SEARCH", 2),
    new ItemGroup("OTHER_ORGANIC_TRAFFIC", 3),
    new ItemGroup("OTHER_PAID_TRAFFIC", 4),
    new ItemGroup("FACEBOOK_PAGE", 5),
    new ItemGroup("FACEBOOK_ADS", 6),
    new ItemGroup("YOUTUBE_CHANNEL", 7),
    new ItemGroup("TWITTER", 8),
    new ItemGroup("INSTAGRAM", 9),
    new ItemGroup("OTHER_SOCIAL_NETWORK", 10),
    new ItemGroup("EMAIL_MARKETING", 11),
    new ItemGroup("AFFILIATE_NETWORK", 12),
    new ItemGroup("OTHER_ADVERTISING_NETWORK", 13)
];
export const hasTrafficChildren: boolean = false;

export const leadGenerations: ItemGroup[] = [
    new ItemGroup("EMPTY", 0),
    new ItemGroup("PRODUCT_AND_SERVICE_REVIEW", 1),
    new ItemGroup("COUPON", 2),
    new ItemGroup("OTHER_DISCOUNT_INFORMATION", 3),
    new ItemGroup("CASHBACK", 4),
    new ItemGroup("REWARD_POINT", 5),
    new ItemGroup("PRICE_COMPARISON", 6),
    new ItemGroup("PROMOTION_BANNER", 7),
    new ItemGroup("AFFILIATE_NETWORK", 8),
    new ItemGroup("OTHER_ADVERTISING_NETWORK", 9)
];
export const hasLeadGenerationChildren: boolean = false;

export module onboardingStatus {
    export const joinUs: string = 'JOIN_US';
    export const exploreWithUs: string = 'EXPLORE_WITH_US';
    export const getAffiliateLink: string = 'GET_AFFILIATE_LINK';
    export const affiliateLinkRetrieved : string = 'AFFILIATE_LINK_RETRIEVED';
    export const taskCompleted: string = 'TASK_COMPLETED';
};

export const PROFILE_TAB_INDEX: number = 0;
export const CHANGE_PASSWORD_TAB_INDEX: number = 1;
export const BANK_ACCOUNT_TAB_INDEX: number = 2
export const PROPERTIES_TAB_INDEX: number = 3


export const customSubIdMessage: string = 'All Custom Sub IDs will be sent to you by postback automatically with the same name and value. There is no additional postback setting which is necessary for Custom Sub IDs.'
export const optionalSubIdMessage: string = 'Send postback again if conversion status or any other conversion data is updated.'

export const optionalSubIds = [
    new SubId( 'ClickRef', 'clickRef', 'clickRef' ),
    new SubId( 'Sub1', 'sub1', 'sub1' ),
    new SubId( 'Sub2', 'sub2', 'sub2' ),
    new SubId( 'Sub3', 'sub3', 'sub3' ),
    new SubId( 'Sub4', 'sub4', 'sub4' ),
    new SubId( 'Sub5', 'sub5', 'sub5' ),
];

export module cancelUpdatePopupConfig {
    export const title: string = 'Do you want to leave this page?';
    export const message: string = 'Data you have entered may not be saved';
    export const confirmButtonText: string = 'Leave';
    export const cancelButtonText: string = 'Cancel';
}
