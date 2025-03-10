import { TRANSLATIONS_FORMAT } from '@angular/core';
import { env } from '../../../environments/environment';
import { statusNames } from "./influencer-integration-setting";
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

export const spaceKeyCode: number = 32;
export const pasteKeyCode: number = 86;

export module statusBooleanValues {
    export const enable : string = 'true';
    export const disable : string = 'false';
}

export const statesBoolean = [
    { "name" : statusNames.enable, "value" : statusBooleanValues.enable },
    { "name" : statusNames.disable, "value" : statusBooleanValues.disable }
];

export const urlRegex = '^(https?://)[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]';
export const urlPattern: RegExp = new RegExp( urlRegex );

export module showingItemsText {
    export const fromItem: string = 'fromItem';
    export const toItem: string = 'toItem';
    export const totalItems: string = 'totalItems';
    export const showingItems: string = 'showingItems';
}

export module status {
    export const activate : string = 'ACTIVATED';
    export const deactivate : string = 'DEACTIVATED';
}

export const NONE_VALUE = '-';
export const summaryReportDecimalFormat = '1.0-2';
