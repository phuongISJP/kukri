import { TRANSLATIONS_FORMAT } from '@angular/core';

export const i18nOptionsBase: Object[] = [{ provide: TRANSLATIONS_FORMAT, useValue: 'xlf' }];
export const termsOfServiceUrl: string = 'https://s3-ap-southeast-1.amazonaws.com/termsOfService.accesstrade/';

export module countryCodes {
    export const thailand: string = "TH";
    export const indonesia: string = "ID";
    export const vietnam: string = "VN";
};

export const dateFormatDisplay: string = 'MMM DD, YYYY';
export const dateFormatApi: string = 'YYYY-MM-DD';
export const dateRangeSeparator: string = ' ~ ';
export const dateRangeWeek: any = 'week';
export const dateRangeMonth: any = 'month';
export const dateRangeDays: any = 'days';
export const dateRangeMin: any = '01/01/2013';
