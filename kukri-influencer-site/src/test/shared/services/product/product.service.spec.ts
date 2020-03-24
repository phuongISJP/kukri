import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { ProductService, ApiService } from '../../../../app/shared/services';
import { Product } from '../../../../app/shared/models';

export class MockApiService {
    getData( path: string, countryCode: string ): Observable<any> {
        return null;
    }
}

describe( 'ProductService Test', () => {
    let underTest: ProductService;
    let mockApiService: ApiService;

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ProductService,
                { provide: ApiService, useValue: new MockApiService() } ]
        });
    });

    beforeEach( inject( [ProductService, ApiService], (
        productService: ProductService,
        apiService: ApiService,
    ) => {
        underTest = productService;
        mockApiService = apiService;
    }) );

    it( 'Method getProduct SHOULD return correct data WHEN no error occurs', () => {
        // given
        const subdomain: string = 'subdomain';
        const productId: string = 'productId';
        const countryCode: string = 'countryCode';
        const product: Product = new Product();
        const response: Observable<Product> = of( new Product() );
        spyOn( mockApiService, 'getData' ).and.returnValue( response );

        // when
        const actual = underTest.getProduct( subdomain, productId, countryCode );

        // then
        actual.subscribe( value => {
            expect( value ).toEqual( product );
            expect( mockApiService.getData ).toHaveBeenCalledWith('/products?subdomain=subdomain&productId=productId', countryCode);
        });
    });
});