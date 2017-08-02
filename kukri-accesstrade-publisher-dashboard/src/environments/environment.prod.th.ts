export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha.accesstrade.in.th';
    export const countryCode: string = 'TH';
    export const currencyCode: string = 'THB';
    export const minimumAmount: number = 500;
    export const googleAnalyticsTrackingId: string = 'UA-99603987-2';
};
export module countrySpecificConfiguration{
    export const isBankPassbookEnabled: boolean = true;
    export const isIdCardEnabled: boolean = true;
    export const isNpwpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnable: boolean = false;
    export const isVATNumberEnable: boolean = false;
}
