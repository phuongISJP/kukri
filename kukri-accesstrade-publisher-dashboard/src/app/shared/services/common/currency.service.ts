import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
 
import { ApiService } from '../common';
import { Currency } from '../../models';
 
@Injectable()
export class CurrencyService {
    constructor( private apiService: ApiService) { }

    getAvailableCurrencies(): Observable<Currency[]> {
        return this.apiService.getData( '/v1/currencies/available' );
    }
}