import {Item, ItemGroup} from "../models";

export const termsOfServicePath: string = '/assets/tos/';
export const facebookUrl: string = 'https://facebook.com/';
export const indonesiaRegistrationUrl: string = 'https://accesstrade.co.id/publisher/register';
export const datePipeMonthFormat: string = 'MMM y';
export const datePipeDateFormat: string = 'MMM dd, y';
export const yearMonthPipeFormat: string = 'MMM YYYY';
export const availableLanguages: Item[] = [
    new Item("en", "English - EN"),
    new Item("id", "Bahasa Indonesia - ID"),
    new Item("ja", "日本語 - JA"),
    new Item("th", "ภาษาไทย - TH"),
    new Item("vi", "Tiếng Việt - VI"),
    new Item("zh_TW", "繁體中文 - ZH")
];

export const defaultLanguageByCountryCode: Item[] = [
    new Item("vn", "vi"),
    new Item("th", "th"),
    new Item("id", "id"),
    new Item("sg", "en"),
    new Item("my", "en"),
    new Item("tw", "zh_TW")
];
export const languageCodeSeparator: string = '-';
export const agencyIdParam: string = 'agency_id';
export const utmSource = 'utm_source';
export const utmMedium = 'utm_medium';
export const utmContent = 'utm_content';
export const utmCampaign = 'utm_campaign';
export const utmTerm = 'utm_term';

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
    export const singapore: string = "SG";
    export const malaysia: string = "MY";
};

export const countries = {
    'TH' : 'Thailand',
    'ID' : 'Indonesia',
    'VN' : 'Vietnam',
    'SG' : 'Singapore',
    'MY' : 'Malaysia'
};

export module countryNames {
    export const thailand: string = "Thailand";
    export const indonesia: string = "Indonesia";
    export const vietnam: string = "Vietnam";
    export const singapore: string = "Singapore";
    export const malaysia: string = "Malaysia";
    export const global: string = "Global";
}
export const globalDashboardCountries: ItemGroup[] = [
    new ItemGroup(countryNames.indonesia, countryCodes.indonesia),
    new ItemGroup(countryNames.malaysia, countryCodes.malaysia),
    new ItemGroup(countryNames.singapore, countryCodes.singapore)
];

export const globalSignInCountries: ItemGroup[] = [
    new ItemGroup(countryNames.indonesia, countryCodes.indonesia, null, false),
    new ItemGroup(countryNames.malaysia, countryCodes.malaysia, null, false),
    new ItemGroup(countryNames.singapore, countryCodes.singapore, null, false),
    new ItemGroup(countryNames.global, countryCodes.singapore, null, true)
];

export const SCHEME_HTTP = 'http://';
export const SCHEME_HTTPS = 'https://';
export const supportPage = '#/dashboard/support';
export const isTutorialActivated = "isTutorialActivated";
export const tutorialStepName = "tutorialStep";
export const currentOnboardingStatus = 'currentOnboardingStatus';
export const reCaptchaScriptId = 'reCaptchaScriptTag';
export const aes256Key: string = 'JntxFMlKDfoyrlDZN0myMrfziKle7lWv';
export const aes256IV: string = 'RpyeNk0dcggJrA8f';
export const referralInvitationURLByCountryCode: Item[] = [
    new Item("id", "https://publisher.accesstrade.co.id"),
    new Item("sg", "https://pub.accesstrade.global"),
    new Item("my", "https://pub.accesstrade.global")
];
export const EMPTY: string = '';
export const NONE_VALUE: string = '-';
export const otherBank: Item = new Item("Others", -1);
export const hasCampaignChildren: boolean = false;
export const facebookDomains: string[] = [
    'http://facebook.com/',
    'https://facebook.com/',
    'facebook.com/',
    'https://www.facebook.com/',
    'http://www.facebook.com/',
    'www.facebook.com/'
];
export const MAX_URL_LENGTH_ERROR_MESSAGE = 'Maximum 100 URLs';
export const INPUT_MAX_URL = 100;

export const commaSeparator = ',';
export const DEFAULT_IMAGE: string = '../../assets/images/default-img.svg';

export enum StepStatus {
    COMPLETED = 1,
    TODO = 2,
    NOT_STARTED = 3,
}

export const deviceBreakPoints = {
    mobile: 768,
    largePC: 1920
};

export const longDateFormat = 'MMM dd, yyyy';
export const regexUrl =  /^(http|https):\/\/[^\s\/$.?#].\S*$/;

export const CUSTOM_SORTING_ASC = 'custom-sorting-asending';
export const CUSTOM_SORTING_DESC = 'custom-sorting-desending';
