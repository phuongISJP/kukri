import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { env } from '../../../../environments/environment';
import { apiRequestHeader, localStorageName } from '../../constants';
import { ApiService } from '../common/api.service';
import { ProductDetail } from '../../models/product-detail.model';

@Injectable()
export class ProductService {

    constructor( private http: HttpClient, private apiService: ApiService ) { }

    findProductDetail( productId: number ): Observable<ProductDetail> {
        return this.apiService.getData(`/v1/publishers/product/detail?productId=${productId}`);
    }
    private extractBody( response: HttpResponse<any> ) {
        return response.body;
    }
    private handleError( response: HttpResponse<any> | any ) {
        return throwError( null );
    }
}
