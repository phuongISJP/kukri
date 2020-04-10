import { availableLanguages } from "../app/shared/constants/common";

export module env {
    export const isProduction: boolean = true;
    export const availableLanguagesByCountry = {
        VN: availableLanguages,
        TH: availableLanguages,
        ID: availableLanguages,
        SG: availableLanguages,
        MY: availableLanguages.filter( language => language.name != 'id' )
    };
    export const apiUrls = {
            ID : 'https://gurkha-staging.accesstrade.global',
            MY : 'https://gurkha-staging.accesstrade.global',
            SG : 'https://gurkha-staging.accesstrade.global',
            TH : 'https://gurkha-staging.accesstrade.in.th',
            VN : 'https://gurkha-staging.accesstrade.vn'
    };
    export const loginFacebookAppId: string = '808297326327609';
}
