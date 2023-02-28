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
    export const metaTagDescriptions = {
        ID : "ACCESSTRADE adalah platform afiliasi asal Jepang yang hadir di Indonesia. Saat ini ACCESSTRADE merupakan platform afiliasi terbaik dengan campaign terbanyak.",
        TH : "หารายได้ออนไลน์ไม่ต้องลงทุนด้วย Affiliate โดยนำสินค้าจากแบรนด์ชั้นนำทั่วไทยไปโปรโมท มือใหม่ก็ทำเงินได้ จ่ายจริง! จ่ายตรงเวลา!",
        EN : "No.1 Affiliate Marketing Platform in Japan and South East Asia"
    };
    export const superPointPageLink = "https://superpoint.accesstrade.global/autologin.php?secret=";
    export const inpageLink = "https://inpage.es/autologin.php?secret=";

    export const influencerDashboardUrl = "https://influencer.accesstrade.global";
    export const allowAccessInpageLinks = {
        'ID' : true,
        'MY' : true,
        'SG' : true,
        'TH' : false,
        'VN' : false
    };
    export const publisherDashboardUrls = {
        ID : 'https://publisher.accesstrade.co.id',
        MY : 'https://pub.accesstrade.global',
        SG : 'https://pub.accesstrade.global',
        TH : 'https://publisher.accesstrade.in.th',
        VN : 'https://publisher.accesstrade.vn' // can not use vn due to vn have their own dashboard
    };
}
