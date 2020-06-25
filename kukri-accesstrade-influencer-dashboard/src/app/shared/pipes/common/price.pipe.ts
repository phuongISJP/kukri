import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { availableCurrencies } from "../../../shared/constants/common";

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

    transform( amount: number, countryCode: string, customerType: string, excludeZeroAmount: boolean = false ): string {
        const currency = availableCurrencies.find( item => item.name === countryCode ).value;
        return `${this.formatCustomerType( customerType )}${this.formatAmount( amount, countryCode, currency, excludeZeroAmount )}`;
    }

    formatAmount( amount: number, countryCode: string, currency: string, excludeZeroAmount: boolean ): string {
        if ( !amount && excludeZeroAmount ) {
            return '';
        }
        const roundedAmount: string = this.roundAmount( amount, countryCode );
        return `${currency}${roundedAmount.replace( /\B(?=(\d{3})+(?!\d))/g, this.numberSeparators[countryCode] )}`;
    }

    roundAmount( amount: number, countryCode: string ): string {
        if ( countryCode == 'MY' || countryCode == 'SG' || ( countryCode == 'TH' && this.isDouble( amount ) ) ) {
            return amount.toFixed( 2 );
        } else {
            return Math.ceil( amount ) + '';
        }
    }

    formatCustomerType( customerType: string ): string {
        return customerType ? 'Customer Type: ' + customerType + ' - ' : '';
    }

    isDouble( amount: number ) {
        return Math.round( amount ) != amount;
    }
}