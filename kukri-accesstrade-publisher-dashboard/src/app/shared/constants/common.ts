import { Item } from "../models/common/item.model";

export const termsOfServiceUrl: string = 'http://accesstrade.global/tos/';
export const datePipeMonthFormat: string = 'MMM y';
export const availableLanguages: Item[] = [
    { name: "en", value: "English" },
    { name: "id", value: "Bahasa Indonesia" },
    { name: "ja", value: "日本語" },
    { name: "th", value: "ภาษาไทย" },
    { name: "vi", value: "Tiếng Việt" }
];

export const defaultLanguageByCountryCode: Item[] = [
    { name: "vn", value: "vi" },
    { name: "th", value: "th" },
    { name: "id", value: "id" },
    { name: "sg", value: "en" },
    { name: "my", value: "en" }
];
export const languageCodeSeparator: string = '-';
export const agencyIdParam: string = 'agency_id';
export const utmSource = 'utm_source';

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
};
export const SCHEME_HTTP = 'http://';
export const SCHEME_HTTPS = 'https://';
export const resendActivationPage = '#/account-activation/resend-activation-link';
export const supportPage = '#/dashboard/support';
export const isTutorialActivated = "isTutorialActivated";
export const tutorialStepName = "tutorialStep";
export const currentOnboardingStatus = 'currentOnboardingStatus';
export const reCaptchaScriptId = 'reCaptchaScriptTag';
export const aes256SuperSignInKey: string = 'JntxFMlKDfoyrlDZN0myMrfziKle7lWv';
export const aes256SuperSignInIV: string = 'RpyeNk0dcggJrA8f';