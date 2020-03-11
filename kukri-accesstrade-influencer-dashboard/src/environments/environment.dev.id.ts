import { availableLanguages, countryCodes } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = 'http://localhost:8338';
    export const countryCode: string = 'ID';
    export const availableLanguagesByCountry = {
        ID: availableLanguages,
        SG: availableLanguages,
        MY: availableLanguages.filter( language => language.name != 'id' )
    };
    export const apiUrls = {
            MY : 'http://localhost:8338',
    };
}
