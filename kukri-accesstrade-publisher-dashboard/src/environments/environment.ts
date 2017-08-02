export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = '';
    export const countryCode: string = '';
    export const currencyCode: string = '';
    export const minimumAmount: number = 0;
    export const googleAnalyticsTrackingId: string = '';
};
export module countrySpecificConfiguration{
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isNpwpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnable: boolean = false;
    export const isVATNumberEnable: boolean = false;
}
