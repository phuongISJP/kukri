import {availableLanguages} from "../app/shared/constants/common";

export namespace env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha.accesstrade.co.id';
    export const mockApiUrl: string = '';
    export const countryCode: string = 'ID';
    export const googleAnalyticsTrackingId: string = 'UA-99603987-1';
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
    export const siteKey: string = '6Lfga80UAAAAAIZzEwQCD_hP_iMpSnquOtHyzlJA';
    export const isToolsMenuEnabled: boolean = true;
    export const isProductionGlobalDashboard: boolean = true;
    export const superPointPageLink = "https://superpoint.accesstrade.global/autologin.php?secret=";
    export const googleTagManagerId = 'GTM-PQ4VCTV';
    export const googleChartApiKey = 'AIzaSyDx05BfMNE80VBqrUMD8ykIS4cXZDhl8-w';
    export const localMetaTagDescription = "ACCESSTRADE adalah platform afiliasi asal Jepang yang hadir di Indonesia. Saat ini ACCESSTRADE merupakan platform afiliasi terbaik dengan campaign terbanyak.";
    export const globalMetaTagDescription = "No.1 Affiliate Marketing Platform in Japan and South East Asia";
    export const influencerDashboardUrl = "https://influencer.accesstrade.global";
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
