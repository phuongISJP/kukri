export module env {
    export const isProduction: boolean = true;
    export const apiUrl: string = 'https://gurkha-staging.accesstrade.co.id';
    export const countryCode: string = 'ID';
    export const currencyCode: string = 'IDR';
    export const minimumAmount: number = 200000;
    export const googleAnalyticsTrackingId: string = 'UA-98899313-1';
    export const isBankPassbookEnabled: boolean = false;
    export const isIdCardEnabled: boolean = false;
    export const isNpwpEnabled: boolean = true;
    export const isPkpEnabled: boolean = true;
    export const isCommercialRegistrationNumberEnabled: boolean = false;
    export const isVATNumberEnabled: boolean = false;
    export const isChatEnabled: boolean = false;
    export const supportTeamEmailAddress: string = 'info@accesstrade.co.id';
    export const companyName: string = 'PT. Interspace Indonesia';
    export const companyContactEmail: string = 'info@accesstrade.co.id';
    export const companyPhone: string = '+62 21-5785-3978';
    export const companyWebsite: string = 'http://interspace.co.id/';
    export const companyFacebook: string = 'https://www.facebook.com/accesstradeID/';
    export const companyTwitterHandle: string = '@accesstradeID';
    export const companyTwitterLink: string = 'https://twitter.com/accesstradeID';
    export const companyFirstAddress: string = 'Menara Anugrah 20th Floor - Jl. Dr. Ide Anak Agung Gde Agung Lot 8.6-8.7. Kawasan Mega Kuningan Jakarta Selatan 12950. Indonesia';
    export const companyFirstMapSource: string = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1983.1284331753172!2d106.82676225812281!3d-6.229828182501622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e540a5c90d%3A0x7986533f828ca101!2sPT.+Interspace+Indonesia!5e0!3m2!1sja!2sjp!4v1515564969369';
    export const companySecondAddress: string = '';
    export const companySecondMapSource: string = '';
    export const timeZone: string = 'Asia/Jakarta';
    export const isCountrySelectionDisplayed: boolean = true;
    export const findCountryCodeByLocale = () => {
        const locale = navigator.language.toLowerCase();
        return locale === 'id' ? 'ID' : locale.startsWith('en') ? 'SG' : 'MY';
    };
}
