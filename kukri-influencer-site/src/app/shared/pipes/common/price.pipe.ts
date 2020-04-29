import { Pipe, PipeTransform, Injectable } from "@angular/core";
import { currencyCodeByCountryCode } from "../../../shared/constants/common";

/**
 * Pipe for product price by countries.
 */
@Pipe( { name: 'price' })
@Injectable()
export class PricePipe implements PipeTransform {

    readonly numberSeparators = {
        id: '.',
        my: ',',
        sg: ',',
        th: ',',
        vn: '.',
    }

    transform( amount: number, countryCode: string ): string {
        const lowerCaseCountryCode = countryCode.toLowerCase();
        const currency = currencyCodeByCountryCode.find( item => item.name === lowerCaseCountryCode ).value;
        return `${currency}${this.formatAmount( amount, lowerCaseCountryCode )}`;
    }

    formatAmount( amount: number, countryCode: string ): string {
        const roundedAmount: string = this.roundAmount( amount, countryCode );
        return roundedAmount.replace( /\B(?=(\d{3})+(?!\d))/g, this.numberSeparators[countryCode] );
    }

    roundAmount( amount: number, countryCode: string ): string {
        if ( countryCode == 'my' || countryCode == 'sg' || ( countryCode == 'th' && this.isDouble( amount ) ) ) {
            return amount.toFixed( 2 );
        } else {
            return Math.ceil( amount ) + '';
        }
    }

    isDouble( amount: number ) {
        return Math.round( amount ) != amount;
    }
}