import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { Location } from '@angular/common';
import { ProductSearchComponent } from '../../../app';
import { Observable, of } from 'rxjs';

export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(): void { }
};

class MockActivatedRoute {
    queryParams: Observable<Params> = null;
};

describe( 'ProductSearchComponent', () => {
    let underTest: ProductSearchComponent;
    const mockLocation: MockLocation = new MockLocation();
    let mockRouter: MockRouter = new MockRouter();
    let mockActivatedRoute: MockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        mockActivatedRoute = {
            'queryParams': Observable.from( [{ 'query': 'nike' }] )
        };
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        });
    });

    beforeEach( inject( [Location, Router, ActivatedRoute],
        ( location: Location, router: Router, route: ActivatedRoute ) => {
            underTest = new ProductSearchComponent( location, router, route );
        }) );

    it( 'Method back SHOULD move to home page WHEN called', () => {
        // when
        underTest.back();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [''], Object( { replaceUrl: true }) );
    });

    it( 'Method onSubmit SHOULD navigate to search result page WHEN validation is successful', () => {
        // given
        underTest.query = 'searchkey';
        spyOn( underTest, 'validateQuery' ).and.returnValue( true );

        // when
        underTest.onSubmit();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( ['/dashboard/product-result'], Object( { queryParams: Object( { query: 'searchkey' }) }) );
    });

    it( 'Method onSubmit SHOULD do nothing WHEN validation is failed', () => {
        // given
        underTest.query = '';
        spyOn( underTest, 'validateQuery' ).and.returnValue( false );

        // when
        underTest.onSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    });

    it( 'Method validateQuery SHOULD return true WHEN input query is not empty', () => {
        // given
        underTest.query = 'searchkey';

        // when
        const actual = underTest.validateQuery();

        // then
        expect( actual ).toEqual( true );
    });

    it( 'Method validateQuery SHOULD return false WHEN input query is null', () => {
        // given
        underTest.query = null;

        // when
        const actual = underTest.validateQuery();

        // then
        expect( actual ).toEqual( false );
    });

    it( 'Method validateQuery SHOULD return true WHEN input query contains space only', () => {
        //given
        underTest.query = '   ';

        // when
        const actual = underTest.validateQuery();

        // then
        expect( actual ).toEqual( false );
    });

});
