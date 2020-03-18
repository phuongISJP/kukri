import { Pipe, PipeTransform, Injectable } from '@angular/core';
import { availableCurrencies } from "../../../shared/constants/common";
import { Item } from "../../../shared/models/common/item.model";

/**
 * price for country.
 */
@Pipe( { name: 'price' })
@Injectable()
export class PricePipe implements PipeTransform {

    readonly numberSeparators = {
        ID: '.',
        MY: ',',
        SG: ',',
        TH: ',',
        VN: '.',
    }

    transform( amount: number, countryCode: string, customerType: string ): string {
        if ( !amount ) {
            return '0';
        }
        const currency = availableCurrencies.find( item => item.name === countryCode ).value;
        return `${this.formatCustomerType( customerType )}${currency}${this.formatAmount( amount, countryCode )}`;
    }

    formatAmount( amount: number, countryCode: string ): string {
        const roundedAmount: string = this.roundAmount( amount, countryCode );
        return roundedAmount.replace( /\B(?=(\d{3})+(?!\d))/g, this.numberSeparators[countryCode] );
    }

    roundAmount( amount: number, countryCode: string ): string {
        if ( countryCode == 'MY' || countryCode == 'SG' || ( countryCode == 'TH' && this.isDouble( amount ) ) ) {
            return amount.toFixed( 2 );
        } else {
            return amount + '';
        }
    }

    formatCustomerType( customerType: string ): string {
        return customerType ? 'Customer Type: ' + customerType + ' - ' : ''
    }

    isDouble( amount: number ) {
        return Math.round( amount ) != amount;
    }
}