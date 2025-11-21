import {availableLanguages} from "../app/shared/constants/common";

export namespace env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://dev-gurkha-id.asean-accesstrade.net';
    export const mockApiUrl: string = 'https://mock.apidog.com/m1/1087940-1077304-default';
    export const countryCode: string = 'ID';
    export const googleAnalyticsTrackingId: string = 'UA-98899313-1';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = false;
    export const isCountrySelectionEnabled: boolean = true;
    export const isShowAcademyMenu : boolean = true;
    export const findCountryCodeByLocale = () => {
        const locale = navigator.language.toLowerCase();
        return locale === 'id' ? 'ID' : locale.startsWith( 'en' ) ? 'SG' : 'MY';
    };
    export const availableLanguagesByCountry = {
        ID: availableLanguages,
        SG: availableLanguages,
        MY: availableLanguages.filter( language => language.name != 'id' )
    };
    export const siteKey: string = '6Lf3aM0UAAAAAH6ttRVu0tFpWXrxazQQPMi9s8ZM';
    export const isToolsMenuEnabled: boolean = true;
    export const isProductionGlobalDashboard: boolean = false;
    export const superPointPageLink = "https://superpoint-staging.accesstrade.global/autologin.php?secret=";
    export const googleTagManagerId = 'ID-STAGING-GTM-DUMMY';
    export const googleChartApiKey = 'AIzaSyDldwCvMFNo2S0zbMyZSGxaiQDCL14ZUYI';
    export const localMetaTagDescription = "ACCESSTRADE adalah platform afiliasi asal Jepang yang hadir di Indonesia. Saat ini ACCESSTRADE merupakan platform afiliasi terbaik dengan campaign terbanyak.";
    export const globalMetaTagDescription = "No.1 Affiliate Marketing Platform in Japan and South East Asia";
    export const influencerDashboardUrl = "https://influencer-staging.accesstrade.global";
    export const shopBonusPageLink = "https://shop-bonus.accesstrade.global/autologin.php?secret="
    export const tiktokShopBonusPageLink = "https://tiktokshop.accesstrade.global/autologin.php?secret="
    export const isShopBonusEnabled: any = {
        id: true,
        my: true,
        sg: true
    };
    export const isTikTokShopEnabled: any = {
        id: false,
        my: true,
        sg: false
    };
}
