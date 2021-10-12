import { Item } from "../models/common/item.model";

export const influencerDashboardUrl = 'https://influencer.accesstrade.global/#/';
export const documentUrl: string = 'https://accesstrade.global/';
export const availableLanguages: Item<string>[] = [
    { name: "en", value: "English" },
    { name: "id", value: "Bahasa Indonesia" },
    { name: "ja", value: "日本語" },
    { name: "th", value: "ภาษาไทย" },
    { name: "vi", value: "Tiếng Việt" }
];

export const defaultLanguageByCountryCode: Item<string>[] = [
    { name: "vn", value: "vi" },
    { name: "th", value: "th" },
    { name: "id", value: "id" },
    { name: "sg", value: "en" },
    { name: "my", value: "en" }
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
    { name: "MY", value: "RM" },
    { name: "ID", value: "Rp" },
    { name: "SG", value: "$" },
    { name: "TH", value: "฿" },
    { name: "VN", value: "₫" }
];
export const aes256Key: string = 'JntxFMlKDfoyrlDZN0myMrfziKle7lWv';
export const aes256IV: string = 'RpyeNk0dcggJrA8f';

export const commaJoining: string = ',';

export const utmSource = 'utm_source';
export const utmMedium = 'utm_medium';
export const utmContent = 'utm_content';
export const utmCampaign = 'utm_campaign';
export const utmTerm = 'utm_term';