import { Item } from "../models/common/item.model";

declare let document: any;
let domain = document.location.hostname;
export const influencerDashboardUrl = `https://${domain}/#/`;

export const termOfUseDomain: string = 'https://accesstrade.global/';
export const availableLanguages: Item<string>[] = [
    new Item("en", "English"),
    new Item("id", "Bahasa Indonesia"),
    new Item("ja", "日本語"),
    new Item("th", "ภาษาไทย"),
    new Item("vi", "Tiếng Việt")
];

export const defaultLanguageByCountryCode: Item<string>[] = [
    new Item("vn", "vi"),
    new Item("th", "th"),
    new Item("id", "id"),
    new Item("sg", "en"),
    new Item("my", "en")
];
export const languageCodeSeparator: string = '-';

export module countryCodes {
    export const indonesia: string = "ID";
    export const singapore: string = "SG";
    export const malaysia: string = "MY";
    export const thailand: string = "TH";
    export const vietnam: string = "VN";
};
export const SCHEME_HTTP = 'http://';
export const SCHEME_HTTPS = 'https://';
export const availableCurrencies: Item<string>[] = [
    new Item("MY", "RM"),
    new Item("ID", "Rp"),
    new Item("SG", "$"),
    new Item("TH", "฿"),
    new Item("VN", "₫")
];
export const publisherDashboardForgetPasswordPage = '/#/sign-in/forgot-password';
export const aes256Key: string = 'JntxFMlKDfoyrlDZN0myMrfziKle7lWv';
export const aes256IV: string = 'RpyeNk0dcggJrA8f';

export const commaJoining: string = ',';

export const utmSource = 'utm_source';
export const utmMedium = 'utm_medium';
export const utmContent = 'utm_content';
export const utmCampaign = 'utm_campaign';
export const utmTerm = 'utm_term';

export const chatWidgetScriptId = 'chatWidgetScriptTag';
export const validParternUrl : string = '[(http(s)?)://(www\\.)?a-zA-Z0-9@:%._+~#=]{2,256}\\.[a-z]{2,6}\\b([-a-zA-Z0-9@:%_\\+.~#?&//=]*)';