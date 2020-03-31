import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { env } from '../../../../environments/environment';
import { apiParamSeparator, apiRequestHeader, localStorageName } from '../../constants';
import { ApiService } from '../common/api.service';
import { ProductDetails } from '../../models/product-details.model';

@Injectable()
export class ProductService {

    constructor( private apiService: ApiService ) { }

    findProductDetails( siteId: string, productId: string ): Observable<ProductDetails> {
        return this.apiService.getData(`/v1/publishers/me/sites/${siteId}/products/${productId}`);
    }

    findProductSummaries( siteId: string, pageSize: number, startIndex: number, nameKeyword: string ): Observable<any> {
        const parameters: string[] = [
                `pageSize=${pageSize}`,
                `startIndex=${startIndex}`,
                `nameKeyword=${nameKeyword}`];
        return this.apiService.getData(`/v1/publishers/me/sites/${siteId}/products-summary?${parameters.join( apiParamSeparator )}` );
    }
}
