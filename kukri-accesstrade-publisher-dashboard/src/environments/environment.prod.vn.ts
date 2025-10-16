import {availableLanguages} from "../app/shared/constants/common";

export namespace env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha.accesstrade.vn';
    export const mockApiUrl: string = '';
    export const countryCode: string = 'VN';
    export const googleAnalyticsTrackingId: string = 'UA-99603987-3';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = false;
    export const isCountrySelectionEnabled: boolean = false;
    export const isShowAcademyMenu : boolean = false;
    export const findCountryCodeByLocale = () => countryCode;
    export const availableLanguagesByCountry = { VN: availableLanguages };
    export const siteKey: string = '6LdNbc0UAAAAABtiaz2wsouZ85HGWjYTswcbS-HX';
    export const isToolsMenuEnabled: boolean = false;
    export const isProductionGlobalDashboard: boolean = false;
    export const superPointPageLink = "https://superpoint.accesstrade.global/autologin.php?secret=";
    export const googleTagManagerId = 'VN-PRODUCTION-GTM-DUMMY';
    export const googleChartApiKey = 'AIzaSyDx05BfMNE80VBqrUMD8ykIS4cXZDhl8-w';
    export const localMetaTagDescription = "";
    export const globalMetaTagDescription = "";
    export const influencerDashboardUrl = "https://influencer.accesstrade.global";
    export const shopBonusPageLink = "https://shop-bonus.accesstrade.global/autologin.php?secret="
    export const tiktokShopBonusPageLink = '';
    export const isShopBonusEnabled: any = {
        vn: false
    };
    export const isTikTokShopEnabled: any = {
        vn: false
    };
}
