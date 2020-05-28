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

    transform( amount: number, countryCode: string, customerType: string ): string {
        const currency = availableCurrencies.find( item => item.name === countryCode ).value;
        return `${this.formatCustomerType( customerType )}${this.formatRelatedString( amount, customerType )}${this.formatAmount( amount, countryCode, currency )}`;
    }

    formatAmount( amount: number, countryCode: string, currency: string): string {
        if (!amount) {
           return ''; 
        }
        const roundedAmount: string = this.roundAmount( amount, countryCode );
        return currency +  roundedAmount.replace( /\B(?=(\d{3})+(?!\d))/g, this.numberSeparators[countryCode] );
    }

    formatRelatedString( amount: number, customerType: string ): string {
        if (amount && customerType) {
           return ' - '; 
        }
        return '';
    }

    roundAmount( amount: number, countryCode: string ): string {
        if ( countryCode == 'MY' || countryCode == 'SG' || ( countryCode == 'TH' && this.isDouble( amount ) ) ) {
            return amount.toFixed( 2 );
        } else {
            return Math.ceil( amount ) + '';
        }
    }

    formatCustomerType( customerType: string ): string {
        return customerType ? 'Customer Type: ' + customerType : ''
    }

    isDouble( amount: number ) {
        return Math.round( amount ) != amount;
    }
}