import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { availableCurrencies } from "../../../shared/constants/common";
import { Item } from "../../../shared/models/common/item.model";

/**
 * price for country.
 */
@Pipe( { name: 'price' })
@Injectable()
export class PricePipe implements PipeTransform {

    transform( amount: number, countryCode: string, customerType: string ): string {
        if ( !amount ) {
            return '0';
        }
        let currency = availableCurrencies.find( item => item.name === countryCode ).value;
        let formatedAmountForCountry = '';
        if ( ( countryCode == 'TH' && this.isDoubleAmount( amount ) )
            || countryCode == 'MY'
            || countryCode == 'SG' ) {
            formatedAmountForCountry = amount.toFixed( 2 );
        } else {
            formatedAmountForCountry = amount + '';
        }
        return ( customerType ? 'Customer Type: ' + customerType + ' - ' : '' )
                + currency + ''
                + ( formatedAmountForCountry.replace( /\B(?=(\d{3})+(?!\d))/g, ( countryCode == 'ID' || countryCode == 'VN' ) ? '.' : ',' ) );
    }
    
    isDoubleAmount( amount: number ) {
        return Math.round( amount ) != amount;
    }
}