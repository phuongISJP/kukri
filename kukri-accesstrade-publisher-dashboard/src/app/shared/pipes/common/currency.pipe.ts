import { Pipe, PipeTransform, Injectable } from '@angular/core';

/**
 * Append currency code according to env.
 */
@Pipe( { name: 'currency' } )
@Injectable()
export class CurrencyPipe implements PipeTransform {

    transform( amountOfMoney: number, currency: string ): string {
        if ( !amountOfMoney ) {
            return "0 " + currency;
        }
        return amountOfMoney.toString() + ' ' + currency;
    }
}