import { TRANSLATIONS_FORMAT } from '@angular/core';

export const i18nOptionsBase: Object[] = [{ provide: TRANSLATIONS_FORMAT, useValue: 'xlf' }];
export const termsOfServiceUrl: string = 'https://s3-ap-southeast-1.amazonaws.com/termsOfService.accesstrade/';

export module apiRequestHeader {
    export const contentType: string = 'application/json';
};

export module statusIconClass {
    export const approved: string = "ion-checkmark btn-success";
    export const reviewing: string = "ion-ios-clock btn-primary";
    export const rejected: string = "ion-close btn-danger";
};

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
}