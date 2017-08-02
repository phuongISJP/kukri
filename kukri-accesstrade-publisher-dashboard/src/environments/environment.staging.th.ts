export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = 'https://st-gurkha-th.asean-accesstrade.net';
    export const countryCode: string = 'TH';
    export const currencyCode: string = 'THB';
    export const minimumAmount: number = 500;
    export const googleAnalyticsTrackingId: string = 'UA-98899313-2';
};
export module countrySpecificConfiguration{
    export const isBankPassbookEnabled: boolean = true;
    export const isIdCardEnabled: boolean = true;
    export const isNpwpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnable: boolean = false;
    export const isVATNumberEnable: boolean = false;
}