import { availableLanguages } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = 'http://localhost:8338';
    export const countryCode: string = 'VN';
    export const availableLanguagesByCountry = { VN: availableLanguages };
    export const apiUrls = {
            MY : 'http://localhost:8338',
    };
}
