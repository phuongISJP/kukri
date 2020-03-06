import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { env } from '../../../../environments/environment';
import { apiRequestHeader, localStorageName } from '../../constants';
import { ApiService } from '../common/api.service';
import { ProductDetails } from '../../models/product-details.model';

@Injectable()
export class ProductService {

    constructor( private apiService: ApiService ) { }

    findProductDetail( productId: number ): Observable<ProductDetails> {
        return this.apiService.getData(`/v1/publishers/product/detail?productId=${productId}`);
    }
}
