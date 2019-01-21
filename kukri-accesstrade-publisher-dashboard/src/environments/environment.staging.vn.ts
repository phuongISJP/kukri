export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha-staging.accesstrade.vn';
    export const countryCode: string = 'VN';
    export const currencyCode: string = 'VND';
    export const minimumAmount: number = 200000;
    export const googleAnalyticsTrackingId: string = 'UA-98899313-3';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isNpwpEnabled: boolean = false;
    export const isPkpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = false;
    export const supportTeamEmailAddress: string = 'support@accesstrade.vn';
    export const timeZone: string = 'Asia/Ho_Chi_Minh';
    export const isCountrySelectionEnabled: boolean = false;
    export const findCountryCodeByLocale = () => countryCode;
}
