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
export const languageCodeSeparator: string = '-';
export const agencyIdParam: string = 'agency_id';

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
};
export const SCHEME_HTTP = 'http://';
export const SCHEME_HTTPS = 'https://';

export const REGEXP_URL = /https?:\/\/((www)\.){0,1}[a-zA-Z0-9\-\.]{3,}\.[a-zA-Z]{2,}:{0,1}[0-9]*(\/){0,1}([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/;
