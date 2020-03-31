import { TestBed, inject } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import { ProductResultComponent } from '../../app/dashboard/product-result/product-result.component';
import { ProductService } from '../../app/shared/services/product/product.service';
import { LocalStorageService } from '../../app/shared/services/common';
import { ProductSummary } from '../../app/shared/models/product-result';
import { RewardDetails } from '../../app/shared/models/product/reward-details.model';

class MockActivatedRoute {
    queryParams: Observable<Params> = null;
};

class MockRouter {
    navigate(): void { }
};

class MockLocation {
    back(): void { }
};

class MockLocalStorageService {
    getStringItem(): string { return null };
}

class MockProductService {
    findProductSummaries( siteId: string, pageSize: number, startIndex: number, nameKeyword: string ): Observable<any> {
        return null 
    };
}

describe( 'ProductResultComponent', () => {
    let underTest: ProductResultComponent;
    let mockActivatedRoute = new MockActivatedRoute();
    let mockRouter = new MockRouter();
    const mockLocation = new MockLocation();
    const mockLocalStorageService = new MockLocalStorageService();
    const mockProductService = new MockProductService();
    const queryParam = 'nike';

    beforeEach(() => {
        mockActivatedRoute = {
            'queryParams': Observable.from( [{ 'query': queryParam }] )
        };
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };
    
        TestBed.configureTestingModule( {
            providers: [
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Location, useValue: mockLocation },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: ProductService, useValue: mockProductService },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [ActivatedRoute, Location, LocalStorageService, ProductService, Router],
        ( route: ActivatedRoute,
            location: Location,
            localStorageService: LocalStorageService,
            productService: ProductService,
            router: Router ) => {
            underTest = new ProductResultComponent( route, location, localStorageService, productService, router );
        }) );

    it( 'Method ngOnInit SHOULD set correct nameKeyword and call getProducts WHEN called', () => {
        // given
        spyOn( underTest, 'getProductSummaries' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.getProductSummaries ).toHaveBeenCalled();
        expect( underTest.keyword ).toEqual( queryParam );
    });

    it( 'Method back SHOULD go back to previous page WHEN called', () => {
        // given
        spyOn( mockLocation, 'back' ).and.stub();

        // when
        underTest.back();

        // then
        expect( mockLocation.back ).toHaveBeenCalled();
    });

    it( 'Method openSearch SHOULD go to search page WHEN called', () => {
        // when
        underTest.openSearch();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/product-search'] );
    });

    it( 'Method getProductSummaries SHOULD set correct product summary WHEN API call is successful', () => {
        // given
        let productSummary1: ProductSummary;
        let productSummary2: ProductSummary;
        let productSummary3: ProductSummary;
        const productSummary = [productSummary1, productSummary2, productSummary3];
        spyOn( mockProductService, 'findProductSummaries' ).and.returnValue( Observable.of( productSummary ) );

        const pair1 = [productSummary1, productSummary2];
        const pair2 = [productSummary3];
        const expected = [pair1, pair2];

        // when
        underTest.getProductSummaries();

        // then
        expect( underTest.products ).toEqual( expected );
        expect( underTest.isNoMoreResult ).toBeFalsy();
    });

    it( 'Method getProductSummaries SHOULD set isNoMoreResult to true WHEN no data found', () => {
        // given
        const productSummary = [];
        spyOn( mockProductService, 'findProductSummaries' ).and.returnValue( Observable.of( productSummary ) );
        const expected = [];

        // when
        underTest.getProductSummaries();

        // then
        expect( underTest.products ).toEqual( expected );
        expect( underTest.isNoMoreResult ).toBeTruthy();
    });

    it( 'Method onScrollDown SHOULD set isLimitReached to true WHEN max document count was reached', () => {
        // given
        underTest.startIndex = 500;

        // when
        underTest.onScrollDown();

        // then
        expect( underTest.isLimitReached ).toBeTruthy();
    });

    it( 'Method onScrollDown SHOULD call getProductSummaries and set correct startIndex WHEN startIndex is less than max document count', () => {
        // given
        underTest.startIndex = 20;
        spyOn( underTest, 'getProductSummaries' ).and.stub();
        const expectedStartIndex = 40;

        // when
        underTest.onScrollDown();

        // then
        expect( underTest.startIndex ).toEqual( expectedStartIndex );
        expect( underTest.getProductSummaries ).toHaveBeenCalled();
        expect( underTest.isLimitReached ).toBeFalsy();
    });
});