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
    export const loginGoogleClientId: string = '1018948370083-t3tr9365mgvs1ac4vt5sgpnmhtg92ri9.apps.googleusercontent.com';
    export const googleTagManagerId = 'GTM-DUMMY';
    export const metaTagDescriptions = {
        ID : "ACCESSTRADE adalah platform afiliasi asal Jepang yang hadir di Indonesia. Saat ini ACCESSTRADE merupakan platform afiliasi terbaik dengan campaign terbanyak.",
        TH : "หารายได้ออนไลน์ไม่ต้องลงทุนด้วย Affiliate โดยนำสินค้าจากแบรนด์ชั้นนำทั่วไทยไปโปรโมท มือใหม่ก็ทำเงินได้ จ่ายจริง! จ่ายตรงเวลา!",
        EN : "No.1 Affiliate Marketing Platform in Japan and South East Asia"
    };
    export const superPointPageLink = "https://superpoint-staging.accesstrade.global/autologin.php?secret=";
    export const inpageLink = "https://inpage.es/autologin.php?secret=";
    export const influencerDashboardUrl = "https://influencer-staging.accesstrade.global";
    export const allowAccessInpageLinks = {
        'ID' : true,
        'MY' : true,
        'SG' : true,
        'TH' : false,
        'VN' : false
    };
    export const publisherDashboardUrl = {
            'ID': "https://publisher-staging.accesstrade.co.id/#/sign-in/super-sign-in?token=",
            'MY': "https://publisher-staging.accesstrade.co.id/#/sign-in/super-sign-in?token=",
            'SG': "https://publisher-staging.accesstrade.co.id/#/sign-in/super-sign-in?token=",
            'TH': "https://publisher-staging.accesstrade.in.th/#/sign-in/super-sign-in?token=",
            'VN': "https://publisher-staging.accesstrade.vn/#/sign-in/super-sign-in?token="
        };
}
