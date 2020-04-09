import { availableLanguages, countryCodes } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = false;
    export const availableLanguagesByCountry = {
        VN: availableLanguages,
        TH: availableLanguages,
        ID: availableLanguages,
        SG: availableLanguages,
        MY: availableLanguages.filter( language => language.name != 'id' )
    };
    export const apiUrls = {
            ID : 'http://localhost:8338',
            MY : 'http://localhost:8338',
            SG : 'http://localhost:8338',
            TH : 'http://localhost:8338',
            VN : 'http://localhost:8338'
    };
    export const loginFacebookAppId: string = '218026405960490';
}
