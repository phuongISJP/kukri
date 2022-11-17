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
    export const metaTagDescriptions = {
        ID : "ACCESSTRADE adalah platform afiliasi asal Jepang yang hadir di Indonesia. Saat ini ACCESSTRADE merupakan platform afiliasi terbaik dengan campaign terbanyak.",
        TH : "หารายได้ออนไลน์ไม่ต้องลงทุนด้วย Affiliate โดยนำสินค้าจากแบรนด์ชั้นนำทั่วไทยไปโปรโมท มือใหม่ก็ทำเงินได้ จ่ายจริง! จ่ายตรงเวลา!",
        EN : "No.1 Affiliate Marketing Platform in Japan and South East Asia"
    };
    export const superPointPageLink = "https://superpoint-staging.accesstrade.global/autologin.php?secret=";
    export const inpageLink = "https://inpage.es/autologin.php?secret=";
    export const influencerDashboardUrl = "https://localhost:5202";
    export const allowAccessInpageLinks = {
        'ID' : true,
        'MY' : true,
        'SG' : true,
        'TH' : false,
        'VN' : false
    }
    export const publisherDashboardUrl = {
        'ID': "http://localhost:4200/#/sign-in/super-sign-in?token=",
        'MY': "http://localhost:4200/#/sign-in/super-sign-in?token=",
        'SG': "http://localhost:4200/#/sign-in/super-sign-in?token=",
        'TH': "http://localhost:4200/#/sign-in/super-sign-in?token=",
        'VN': "http://localhost:4200/#/sign-in/super-sign-in?token="
    };
}
