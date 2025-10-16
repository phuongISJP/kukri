import {availableLanguages} from "../app/shared/constants/common";

export namespace env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha-staging.accesstrade.vn';
    export const mockApiUrl: string = 'https://mock.apidog.com/m1/1087940-1080403-default';
    export const countryCode: string = 'VN';
    export const googleAnalyticsTrackingId: string = 'UA-98899313-3';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = false;
    export const isCountrySelectionEnabled: boolean = false;
    export const isShowAcademyMenu: boolean = false;
    export const findCountryCodeByLocale = () => countryCode;
    export const availableLanguagesByCountry = { VN: availableLanguages };
    export const siteKey: string = '6Ldjbc0UAAAAAKvcMNjXZjLSE1hdWfl4Q_fXokhK';
    export const isToolsMenuEnabled: boolean = false;
    export const isProductionGlobalDashboard: boolean = false;
    export const superPointPageLink = "https://superpoint-staging.accesstrade.global/autologin.php?secret=";
    export const googleTagManagerId = 'VN-STAGING-GTM-DUMMY';
    export const googleChartApiKey = 'AIzaSyDldwCvMFNo2S0zbMyZSGxaiQDCL14ZUYI';
    export const localMetaTagDescription = "";
    export const globalMetaTagDescription = "";
    export const influencerDashboardUrl = "https://influencer-staging.accesstrade.global";
    export const shopBonusPageLink = "https://shop-bonus.accesstrade.global/autologin.php?secret="
    export const tiktokShopBonusPageLink = '';
    export const isShopBonusEnabled: any = {
        vn: false
    };
    export const isTikTokShopEnabled: any = {
        vn: false
    };
}
