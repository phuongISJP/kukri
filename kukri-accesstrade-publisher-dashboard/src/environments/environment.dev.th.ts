import {availableLanguages} from "../app/shared/constants/common";

export namespace env {
    export const isProduction: boolean = false;
    export const apiUrl: string = 'http://localhost:8338';
    export const mockApiUrl: string = 'https://mock.apidog.com/m1/1087940-1080403-default';
    export const countryCode: string = 'TH';
    export const googleAnalyticsTrackingId: string = 'UA-103851839-2';
    export const isBankPassbookEnabled: boolean = true;
    export const isIdCardEnabled: boolean = true;
    export const isCommercialRegistrationNumberEnabled: boolean = true;
    export const isVATNumberEnabled: boolean = true;
    export const isChatEnabled: boolean = false;
    export const isCountrySelectionEnabled: boolean = false;
    export const isShowAcademyMenu : boolean = false;
    export const findCountryCodeByLocale = () => countryCode;
    export const availableLanguagesByCountry = { TH: availableLanguages };
    export const siteKey: string = '6LeOac0UAAAAANGBrJLSZ9VF4S9sLeE9iY7-Vp3r';
    export const isToolsMenuEnabled: boolean = true;
    export const isProductionGlobalDashboard: boolean = false;
    export const superPointPageLink = "https://superpoint-staging.accesstrade.global/autologin.php?secret=";
    export const googleTagManagerId = 'TH-DEV-GTM-DUMMY';
    export const googleChartApiKey = 'AIzaSyDldwCvMFNo2S0zbMyZSGxaiQDCL14ZUYI';
    export const localMetaTagDescription = "หารายได้ออนไลน์ไม่ต้องลงทุนด้วย Affiliate โดยนำสินค้าจากแบรนด์ชั้นนำทั่วไทยไปโปรโมท มือใหม่ก็ทำเงินได้ จ่ายจริง! จ่ายตรงเวลา!";
    export const globalMetaTagDescription = "No.1 Affiliate Marketing Platform in Japan and South East Asia";
    export const influencerDashboardUrl = "https://localhost:5202";
    export const shopBonusPageLink = "https://shop-bonus.accesstrade.in.th/autologin.php?secret="
    export const tiktokShopBonusPageLink = 'https://tiktokshop.accesstrade.global/autologin.php?secret=';
    export const isShopBonusEnabled: any = {
        th: true
    };
    export const isTikTokShopEnabled: any = {
        th: true
    };
}
