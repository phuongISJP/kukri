import { TRANSLATIONS_FORMAT} from '@angular/core';

export const i18nOptionsBase: Object[] = [{ provide: TRANSLATIONS_FORMAT, useValue: 'xlf' }];
export const termsOfServiceUrl: string = 'https://s3-ap-southeast-1.amazonaws.com/termsOfService.accesstrade/';

export module apiRequestHeader {
    export const contentType: string = 'application/json';
};
