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
    export const loginGoogleClientId: string = '848750104038-3h606pa9vgmn6k6l7e1fmc2qqv35a8pd.apps.googleusercontent.com';
    export const googleTagManagerId = 'GTM-DUMMY';
}
