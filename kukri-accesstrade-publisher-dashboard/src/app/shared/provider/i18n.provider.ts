import { TRANSLATIONS } from '@angular/core';
import { i18nOptionsBase } from '../constants';
import { ja } from '../../../i18n/messages.ja';
import { id } from '../../../i18n/messages.id';
import { th } from '../../../i18n/messages.th';
import { vn } from '../../../i18n/messages.vn';

export function getI18nProvider(): Object {
    if ( !localStorage['locale'] ) {
        localStorage['locale'] = navigator.language;
    }

    let i18nOptions: Object[] = i18nOptionsBase;
    i18nOptions.push(
        {
            provide: TRANSLATIONS,
            useValue: getTranslation( localStorage['locale'] )
        }
    );

    return {
        providers: i18nOptions
    };
}

function getTranslation( locale: string ): string {
    let translation: string;

    if ( locale.startsWith( 'ja' ) ) {
        translation = ja;
    } else if ( locale.startsWith( 'id' ) ) {
        translation = id;
    } else if ( locale.startsWith( 'th' ) ) {
        translation = th;
    } else if ( locale.startsWith( 'vn' ) ) {
        translation = vn;
    }

    return translation;
}