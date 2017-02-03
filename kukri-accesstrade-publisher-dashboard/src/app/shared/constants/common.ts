import { TRANSLATIONS_FORMAT} from '@angular/core';

export const i18nOptionsBase: Object[] = [{ provide: TRANSLATIONS_FORMAT, useValue: 'xlf' }];
    
export module apiRequestHeader {
    export const contentType: string = 'application/json';
};
