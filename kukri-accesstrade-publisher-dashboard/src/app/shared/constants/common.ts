import { TRANSLATIONS_FORMAT } from '@angular/core';

export const i18nOptionsBase: Object[] = [{ provide: TRANSLATIONS_FORMAT, useValue: 'xlf' }];
export const termsOfServiceUrl: string = 'https://s3-ap-southeast-1.amazonaws.com/termsOfService.accesstrade/';
export const datePipeMonthFormat: string = 'MMM y';
export const availableLanguages = {"en":"English", "ja":"日本語", "vn":"Tiếng Việt", "th":"ภาษาไทย", "id":"Bahasa"};

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
};