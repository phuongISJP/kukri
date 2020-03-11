import { availableLanguages } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha.accesstrade.vn';
    export const countryCode: string = 'VN';
    export const availableLanguagesByCountry = { VN: availableLanguages };
    export const apiUrls = {
            MY : 'https://gurkha.accesstrade.co.id',
    };
}
