import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { env } from '../../../../environments/environment';
import { apiParamSeparator, apiRequestHeader, localStorageName } from '../../constants';
import { ApiService } from '../common/api.service';
import { ProductDetails } from '../../models';

@Injectable()
export class ProductService {

    constructor( private apiService: ApiService ) { }

    findProductDetails( siteId: string, productId: string ): Observable<ProductDetails> {
        return this.apiService.getData(`/v1/publishers/me/sites/${siteId}/products/detail/${productId}`);
    }

    findProductSummaries( siteId: string, pageSize: number, startIndex: number, keyword: string, categories: string, minPrice: number, maxPrice: number ): Observable<any> {
        const parameters: string[] = [
                `pageSize=${pageSize}`,
                `startIndex=${startIndex}`,
                `keyword=${keyword}`];
        if ( categories ) {
            parameters.push( `categories=${categories}` );
        }
        if ( minPrice ) {
            parameters.push( `minPrice=${minPrice}` );
        }
        if ( maxPrice ) {
            parameters.push( `maxPrice=${maxPrice}` );
        }
        return this.apiService.getData(`/v1/publishers/me/sites/${siteId}/products?${parameters.join( apiParamSeparator )}` );
    }
}
