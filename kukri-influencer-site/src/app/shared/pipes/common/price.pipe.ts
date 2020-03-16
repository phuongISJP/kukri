import { Pipe, PipeTransform, Injectable } from "@angular/core";
import { currencyCodeByCountryCode } from "../../../shared/constants/common";
import { Item } from "../../../shared/models/common/item.model";

/**
 * Pipe for product price by countries.
 */
@Pipe( { name: 'price' })
@Injectable()
export class PricePipe implements PipeTransform {

    transform( amount: number, countryCode: string ): string {
        const currency = currencyCodeByCountryCode.find( item => item.name === countryCode.toLowerCase() ).value;
        return currency + amount.toString();
    }
}