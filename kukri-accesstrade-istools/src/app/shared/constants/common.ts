import { TRANSLATIONS_FORMAT } from '@angular/core';
import { env } from '../../../environments/environment';
export const i18nOptionsBase: Object[] = [{ provide: TRANSLATIONS_FORMAT, useValue: 'xlf' }];
export const termsOfServiceUrl: string = 'https://s3-ap-southeast-1.amazonaws.com/termsOfService.accesstrade/';
export const datePipeMonthFormat: string = 'MMM y';
export const availableLanguages = [
{"name": "en", "value": "English"},
{"name": "id", "value": "Bahasa"},
{"name": "ja", "value": "日本語"},
{"name": "th", "value": "ภาษาไทย"},
{"name": "vn", "value": "Tiếng Việt"}
];
export const languageCodeSeparator: string = '-';

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
};

export const newLineSeparator: string = '\n';
export const newLineHtml: string = '<br>';

export const httpScheme: string = window.location.protocol == "https:" ? "https://" : "http://";

export const hostName: string = httpScheme + window.location.host;

export const staffAccountSettingPage = env.istoolsUrl+'/s/account-setting';

export const states = [
{"name": "Disable", "value": "0"},
{"name": "Enable", "value": "1"}
];