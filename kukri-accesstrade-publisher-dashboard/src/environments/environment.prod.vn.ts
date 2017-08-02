export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha.accesstrade.vn';
    export const countryCode: string = 'VN';
    export const currencyCode: string = 'VND';
    export const minimumAmount: number = 200000;
    export const googleAnalyticsTrackingId: string = 'UA-99603987-3';
};
export module countrySpecificConfiguration{
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isNpwpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnable: boolean = false;
    export const isVATNumberEnable: boolean = false;
}