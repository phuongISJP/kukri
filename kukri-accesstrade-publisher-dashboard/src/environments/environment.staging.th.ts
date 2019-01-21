export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha-staging.accesstrade.in.th';
    export const countryCode: string = 'TH';
    export const currencyCode: string = 'THB';
    export const minimumAmount: number = 500;
    export const googleAnalyticsTrackingId: string = 'UA-98899313-2';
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
