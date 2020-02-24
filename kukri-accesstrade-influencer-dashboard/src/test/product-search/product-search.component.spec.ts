import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';

import { ProductSearchComponent } from '../../app/dashboard/product-search/product-search.component';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

export class MockLocation {
    back(): void { }
};

export class MockRouter {
    navigate(): void { }
};

describe('ProductSearchComponent', () => {
    let underTest: ProductSearchComponent;
    let mockLocation: MockLocation = new MockLocation();
    let mockRouter: MockRouter = new MockRouter();
    beforeEach(() => {

        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule({
            providers: [
                { provide: Location, useValue: mockLocation },
                { provide: Router, useValue: mockRouter }
            ]
        });
    });

    beforeEach( inject( [Location, Router],
            (location: Location, router: Router) => {
        underTest = new ProductSearchComponent(location, router, );
        localStorage.clear();
    } ) );

    it( 'Method back SHOULD move to the previous page WHEN called', () => {
        // given
        spyOn( mockLocation, 'back' ).and.stub();

        // when
        underTest.back();

        // then
        expect( mockLocation.back ).toHaveBeenCalledWith();
        } );

    it( 'Method onSubmit SHOULD navigate to search page WHEN input query is not empty', () => {
        // given
        underTest.query = 'searchkey';
        
        // when
        underTest.onSubmit();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith(  [ '/dashboard' ], Object({ queryParams: Object({ query: 'searchkey' }) }) );
    } );

    it( 'Method onSubmit SHOULD do nothing WHEN input query is empty', () => {
        // given
        underTest.query = '';
        
        // when
        underTest.onSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

    it( 'Method onSubmit SHOULD do nothing WHEN input query is null', () => {
        // given
        underTest.query = '';
        
        // when
        underTest.onSubmit();

        // then
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
    } );

});
