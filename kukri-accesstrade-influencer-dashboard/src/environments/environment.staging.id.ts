import { availableLanguages } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha-staging.accesstrade.co.id';
    export const countryCode: string = 'ID';
    export const availableLanguagesByCountry = {
        ID: availableLanguages,
        SG: availableLanguages,
        MY: availableLanguages.filter( language => language.name != 'id' )
    };
    export const apiUrls = {
            MY : 'https://gurkha-staging.accesstrade.co.id',
    };
}
