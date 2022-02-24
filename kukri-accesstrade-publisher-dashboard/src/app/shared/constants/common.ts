import { Item } from "../models/common/item.model";

export const termsOfServiceUrl: string = 'http://accesstrade.global/tos/';
export const facebookUrl: string = 'https://facebook.com/';
export const datePipeMonthFormat: string = 'MMM y';
export const datePipeDateFormat: string = 'MMM dd, y';
export const yearMonthPipeFormat: string = 'MMM YYYY';
export const availableLanguages: Item[] = [
    { name: "en", value: "English" },
    { name: "id", value: "Bahasa Indonesia" },
    { name: "ja", value: "日本語" },
    { name: "th", value: "ภาษาไทย" },
    { name: "vi", value: "Tiếng Việt" },
    { name: "zh_TW", value: "繁體中文" }
];

export const defaultLanguageByCountryCode: Item[] = [
    { name: "vn", value: "vi" },
    { name: "th", value: "th" },
    { name: "id", value: "id" },
    { name: "sg", value: "en" },
    { name: "my", value: "en" },
    { name: "tw", value: "zh_TW" }
];
export const languageCodeSeparator: string = '-';
export const agencyIdParam: string = 'agency_id';
export const utmSource = 'utm_source';
export const utmMedium = 'utm_medium';
export const utmContent = 'utm_content';
export const utmCampaign = 'utm_campaign';
export const utmTerm = 'utm_term';

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
    export const singapore: string = "SG";
    export const malaysia: string = "MY";
};
export const SCHEME_HTTP = 'http://';
export const SCHEME_HTTPS = 'https://';
export const resendActivationPage = '#/account-activation/resend-activation-link';
export const supportPage = '#/dashboard/support';
export const isTutorialActivated = "isTutorialActivated";
export const tutorialStepName = "tutorialStep";
export const currentOnboardingStatus = 'currentOnboardingStatus';
export const reCaptchaScriptId = 'reCaptchaScriptTag';
export const aes256Key: string = 'JntxFMlKDfoyrlDZN0myMrfziKle7lWv';
export const aes256IV: string = 'RpyeNk0dcggJrA8f';
export const referralInvitationURLByCountryCode: Item[] = [
    { name: "id", value: "https://publisher.accesstrade.co.id" },
    { name: "sg", value: "https://pub.accesstrade.global" },
    { name: "my", value: "https://pub.accesstrade.global" }
];
export const EMPTY: string = '';
export const otherBank: Item = new Item("Others", -1);
export const hasCampaignChildren: boolean = false;
export const facebookDomains: string[] = [
    'http://facebook.com/',
    'https://facebook.com/',
    'facebook.com/',
    'https://www.facebook.com/',
    'http://www.facebook.com/',
    'www.facebook.com/'
];