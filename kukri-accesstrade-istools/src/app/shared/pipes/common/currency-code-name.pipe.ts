import { Pipe, PipeTransform, Injectable } from '@angular/core';

/**
 * Show currency code and name by given currency object.
 */
@Pipe({ name: 'currencyCodeName' })
@Injectable()
export class CurrencyCodeNamePipe implements PipeTransform {

    transform(currency: {code: string, name: string}): string {
        if (!currency.code || !currency.name) {
            return '-';
        }
        return currency.code + ' - ' + currency.name;
    }
}
