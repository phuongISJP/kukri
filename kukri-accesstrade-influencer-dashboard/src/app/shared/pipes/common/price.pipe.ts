import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { availableCurrencies } from "../../../shared/constants/common";
import { Item } from "../../../shared/models/common/item.model";

/**
 * price for country.
 */
@Pipe( { name: 'price' })
@Injectable()
export class PricePipe implements PipeTransform {

    transform( amount: number, countryCode: string ): string {
        if ( !amount ) {
            return '0';
        }
        let currency = availableCurrencies.find( item => item.name === countryCode ).value;
        return currency + ' '
                + amount.toString().replace( /\B(?=(\d{3})+(?!\d))/g, ( countryCode == 'ID' || countryCode == 'VN' ) ? '.' : ',' )
                + (( countryCode == 'MY' || countryCode == 'SG' ) ? '.00' : '');
    }

    isDoubleAmount( amount: number ) {
        return Math.round( amount ) != amount;
    }
}


