import { inject, TestBed } from '@angular/core/testing';
import { ProductService, ApiService, LocalStorageService, localStorageName } from '../../../../app';
import { Observable, of } from "rxjs";

class MockApiService {
    getData( path: string ): Observable<any> {
        return of( path );
    }
}

class MockLocalStorageService {
    getNumberItem(): string { return null; };
    setItem(): void {}
};
describe( 'ProductService Test', () => {
    let underTest: ProductService;
    const mockApiService: MockApiService = new MockApiService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [ProductService,
                { provide: ApiService, useValue: mockApiService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }]
        });
    });

    beforeEach( inject( [ProductService], ( productService: ProductService ) => {
        underTest = productService;
    }) );

    it( 'Method findProductDetails SHOULD call correct API path WHEN called', () => {
        // given
        const expected = '/v1/publishers/me/sites/1600/products/detail/product001';

        // when
        const actual = underTest.findProductDetails('1600', 'product001');

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method findProductSummaries SHOULD call correct API path WHEN called', () => {
        // given
        const expected = '/v1/publishers/me/sites/16/products?pageSize=0&startIndex=0&keyword=iphone12&sortBy=PRICE&sortType=ASC&brand=NaiinBooks&campaignCategoryType=ECOMMERCE';

        // when
        const actual = underTest.findProductSummaries( '16', 0, 0, 'iphone12', null , null, null, 'PRICE', 'ASC', 'NaiinBooks','ECOMMERCE');

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method countProductCreative SHOULD call correct API path WHEN called', () => {
        // given
        const expected = '/v1/publishers/me/sites/16/products/count?includeProductFlag=true&includeCreativeFlag=true&keyword=iphone12&brand=lazada&categories=ecommerce&campaignCategoryType=1&minPrice=10&maxPrice=1000';

        // when
        const actual = underTest.countProductCreative(true, true, '16', 'iphone12', 'lazada', 'ecommerce', '1', 10, 1000 );

        // then
        actual.subscribe( value => {
            expect( value.toString() ).toBe( expected );
        });
    });

    it( 'Method getMaxPrice SHOULD call correct API path WHEN local storage has max value', () => {
        // given
        const maxPrice = 123;
        let next = () => 123;
        spyOn( mockLocalStorageService, 'getNumberItem' ).and.returnValue( maxPrice );
        spyOn( mockApiService, 'getData' ).and.stub();

        // when
        underTest.getMaxPrice( next );

        // then
        expect( mockApiService.getData ).not.toHaveBeenCalled();
    });

    it( 'Method getMaxPrice SHOULD call correct API path WHEN local storage has not max value', () => {
        // given
        let next = () => 123;
        spyOn( mockLocalStorageService, 'getNumberItem' ).withArgs( localStorageName.maxPrice ).and.returnValue( null );
        spyOn( mockApiService, 'getData' ).and.returnValue( of( 123 ) );
        spyOn( mockLocalStorageService, 'setItem' ).and.stub();
        
        // when
        underTest.getMaxPrice( next );
        
        // then
        expect( mockLocalStorageService.setItem ).toHaveBeenCalledWith( localStorageName.maxPrice, '123');
    });
});
