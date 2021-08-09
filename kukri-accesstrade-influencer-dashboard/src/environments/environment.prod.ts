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
            ID : 'https://gurkha.accesstrade.global',
            MY : 'https://gurkha.accesstrade.global',
            SG : 'https://gurkha.accesstrade.global',
            TH : 'https://gurkha.accesstrade.in.th',
            VN : 'https://gurkha.accesstrade.vn'
    };
    export const loginGoogleClientId: string = '766720148575-vhb83osd8piknkre6i65pvba1o6j48o2.apps.googleusercontent.com';
    export const googleTagManagerId = 'GTM-W6B3BGW';
}
