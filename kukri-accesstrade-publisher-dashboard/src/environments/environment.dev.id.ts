export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = 'http://localhost:8338';
    export const countryCode: string = 'ID';
    export const currencyCode: string = 'IDR';
    export const minimumAmount: number = 200000;
    export const googleAnalyticsTrackingId: string = 'UA-103851839-1';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isNpwpEnabled: boolean = true;
    export const isPkpEnabled: boolean = true;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = false;
    export const supportTeamEmailAddress: string = 'info@accesstrade.co.id';
    export const timeZone: string = 'Asia/Jakarta';
    export const isCountrySelectionEnabled: boolean = true;
    export const findCountryCodeByLocale = () => {
        const locale = navigator.language.toLowerCase();
        return locale === 'id' ? 'ID' : locale.startsWith('en') ? 'SG' : 'MY';
    };
}
