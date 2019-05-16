import { availableLanguages } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha-staging.accesstrade.co.id';
    export const countryCode: string = 'ID';
    export const googleAnalyticsTrackingId: string = 'UA-98899313-1';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = true;
    export const isCountrySelectionEnabled: boolean = true;
    export const findCountryCodeByLocale = () => {
        const locale = navigator.language.toLowerCase();
        return locale === 'id' ? 'ID' : locale.startsWith( 'en' ) ? 'SG' : 'MY';
    };
    export const availableLanguagesByCountry = [
        { countryCode: "ID", availableLanguages: availableLanguages },
        { countryCode: "SG", availableLanguages: availableLanguages },
        {
            countryCode: "MY", availableLanguages: [
            { "name": "en", "value": "English" },
            { "name": "ja", "value": "日本語" },
            { "name": "th", "value": "ภาษาไทย" },
            { "name": "vn", "value": "Tiếng Việt" }
        ]
        },
    ];
}
