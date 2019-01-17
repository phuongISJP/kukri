export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = 'http://localhost:8338';
    export const countryCode: string = 'TH';
    export const currencyCode: string = 'THB';
    export const minimumAmount: number = 500;
    export const googleAnalyticsTrackingId: string = 'UA-103851839-2';
    export const isBankPassbookEnabled: boolean = true;
    export const isIdCardEnabled: boolean = true;
    export const isNpwpEnabled: boolean = false;
    export const isPkpEnabled: boolean = false;
    export const isCommercialRegistrationNumberEnabled: boolean = true;
    export const isVATNumberEnabled: boolean = true;
    export const isChatEnabled: boolean = false;
    export const supportTeamEmailAddress: string = 'support@accesstrade.co.th';
    export const timeZone: string = 'Asia/Bangkok';
    export const isCountrySelectionEnabled: boolean = false;
    export const findCountryCodeByLocale = () => countryCode;
}
