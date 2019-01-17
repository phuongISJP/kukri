export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = '';
    export const countryCode: string = '';
    export const currencyCode: string = '';
    export const minimumAmount: number = 0;
    export const googleAnalyticsTrackingId: string = '';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isNpwpEnabled: boolean = false;
    export const isPkpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = false;
    export const supportTeamEmailAddress: string = '';
    export const timeZone: string = '';
    export const isCountrySelectionEnabled: boolean = false;
    export const findCountryCodeByLocale = () => countryCode;
}
