import { Pipe, PipeTransform, Injectable } from "@angular/core";
import { currencyCodeByCountryCode } from "../../../shared/constants/common";

/**
 * Pipe for product price by countries.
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

        transform( amount: number, countryCode: string): string {
            const currency = currencyCodeByCountryCode.find( item => item.name === countryCode.toLowerCase() ).value;
            return `${currency}${this.formatAmount( amount, countryCode )}`;
        }

        formatAmount( amount: number, countryCode: string ): string {
            const roundedAmount: string = this.roundAmount( amount, countryCode );
            return roundedAmount.replace( /\B(?=(\d{3})+(?!\d))/g, this.numberSeparators[countryCode] );
        }

        roundAmount( amount: number, countryCode: string ): string {
            if ( countryCode == 'MY' || countryCode == 'SG' || ( countryCode == 'TH' && this.isDouble( amount ) ) ) {
                return amount.toFixed( 2 );
            } else {
                return Math.ceil( amount ) + '';
            }
        }

        isDouble( amount: number ) {
            return Math.round( amount ) != amount;
        }
}