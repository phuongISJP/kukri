import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { Reward } from '../../models'
import { env } from '../../../../environments/environment';

/**
 * Append currency code according to env.
 */
@Pipe({ name: 'currency' })
@Injectable()
export class CurrencyPipe implements PipeTransform {

    transform(amountOfMoney: number): string {
        return amountOfMoney.toString() + env.currencyCode; 
    }
}