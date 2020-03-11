import { availableLanguages } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha-staging.accesstrade.in.th';
    export const countryCode: string = 'TH';
    export const availableLanguagesByCountry = { TH: availableLanguages };
    export const apiUrls = {
            MY : 'https://gurkha-staging.accesstrade.co.id',
    };
}
