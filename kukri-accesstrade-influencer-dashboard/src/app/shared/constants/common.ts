import { Country, Item } from "../models/common";

export const documentUrl: string = 'https://accesstrade.global/';
export const availableLanguages: Item[] = [
    { name: "en", value: "English" },
    { name: "id", value: "Bahasa Indonesia" },
    { name: "ja", value: "日本語" },
    { name: "th", value: "ภาษาไทย" },
    { name: "vi", value: "Tiếng Việt" }
];

export const defaultLanguageByCountryCode: Item [] = [
    { name: "vn", value: "vi" },
    { name: "th", value: "th" },
    { name: "id", value: "id" },
    { name: "sg", value: "en" },
    { name: "my", value: "en" }
];
export const languageCodeSeparator: string = '-';

export module countryCodes {
    export const indonesia: string = "ID";
    export const malaysia: string = "MY";
    export const thailand: string = "TH";
    export const vietnam: string = "VN";
};
export const SCHEME_HTTP = 'http://';
export const SCHEME_HTTPS = 'https://';

export const availableCountries: Country [] = [
    { code: countryCodes.malaysia, name: 'Malaysia', zoneId:'' }
];
