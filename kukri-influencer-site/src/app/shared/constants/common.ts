import { Item } from "../models/common/item.model";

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

export const domainExtensionByCountryCode: Item<string>[] = [
    { name: "vn", value: ".vn" },
    { name: "th", value: ".in.th" },
    { name: "id", value: ".global" },
    { name: "sg", value: ".global" },
    { name: "my", value: ".global" }
];

export const currencyCodeByCountryCode: Item<string>[] = [
    { name: "my", value: "RM" },
    { name: "id", value: "Rp" },
    { name: "sg", value: "$" },
    { name: "th", value: "฿" },
    { name: "vn", value: "₫" }
];

export const languageCodeSeparator: string = '-';

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
};

export const SCHEME_HTTP = 'http://';
export const SCHEME_HTTPS = 'https://';
