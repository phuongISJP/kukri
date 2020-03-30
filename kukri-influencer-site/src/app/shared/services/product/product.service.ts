import { Injectable } from '@angular/core';
import { ApiService } from '../common';
import { Product } from '../../models';
import { apiParamSeparator } from '../../constants';
import { Observable } from 'rxjs';

@Injectable()
export class ProductService {

    constructor( private apiService: ApiService ) { }

    getProduct( subdomain: string, productId: string, countryCode: string ): Observable<Product> {
        let parameters: string[] = [ `subdomain=${subdomain}` ];
        return this.apiService.getData( `/products/${encodeURIComponent(productId)}?${parameters.join( apiParamSeparator )}`, countryCode );
    }
}