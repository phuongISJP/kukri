export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = 'https://st-gurkha-vn.asean-accesstrade.net';
    export const countryCode: string = 'VN';
    export const currencyCode: string = 'VND';
    export const minimumAmount: number = 200000;
    export const googleAnalyticsTrackingId: string = 'UA-98899313-3';
};
export module countrySpecificConfiguration{
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isNpwpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnable: boolean = false;
    export const isVATNumberEnable: boolean = false;
}