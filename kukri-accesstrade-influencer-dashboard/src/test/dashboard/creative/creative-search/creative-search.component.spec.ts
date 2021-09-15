import { Location } from '@angular/common';
import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Params, Router, ActivatedRoute } from '@angular/router';
import { Observable, of } from 'rxjs';
import { CreativeSearchComponent } from 'src/app/dashboard/creative/creative-search/creative-search.component';

class MockRouter {
    navigate(): void { }
    navigateByUrl(): Promise<boolean> { return Promise.resolve(true); }
    url: string = '/dashboard/others';
};

class MockLocation {
};

class MockActivatedRoute {
    params: Observable<any> = of({}); 
    queryParams: Observable<any> = of({}); 
};

describe( 'CreativeSearchComponent', () => {
    let underTest: CreativeSearchComponent;
    let mockRouter = new MockRouter();
    let mockLocation = new MockLocation();
    let mockActivatedRoute = new MockActivatedRoute();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: Location, useValue: mockLocation},
                { provide: ActivatedRoute, useValue: mockActivatedRoute }
            ]
        });
    });

    beforeEach( inject( [Router, Location, ActivatedRoute],
        ( router: Router, location: Location, activatedRoute: ActivatedRoute ) => {
            underTest = new CreativeSearchComponent( router, location, activatedRoute );
        }) );

    it( 'Method initCategoryTypes SHOULD init correct data WHEN called', () => {
        // given
        spyOn( mockActivatedRoute, 'queryParams' ).and.returnValue( of());
        
        // when
        underTest.initCategoryTypes();

        // then
        expect( underTest.campaignCategoryTypes ).toEqual( ['E-Commerce', 'Financial', 'Others'] );
        expect( underTest.selectedCampaignCategoryType ).toEqual( 'Others' );
        expect( underTest.selectedCampaignCategoryTypeIndex ).toEqual( 'OTHERS' );
    });

    it( 'Method selectMainCategoryType SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.selectMainCategoryType('E-Commerce');

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith(['dashboard', 'e-commerce'], {replaceUrl: true});
    });

    it( 'Method redirectSearch SHOULD navigate correct url WHEN called', () => {
        // given
        spyOn( mockRouter, 'navigate' ).and.stub();

        // when
        underTest.redirectSearch('nike');

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
    });

    it( 'Method back SHOULD navigate correct url WHEN url includes keyword', () => {
        // given
        spyOn( mockRouter, 'navigateByUrl' ).and.stub();
        spyOn( underTest, 'getCurrentRouterUrl' ).and.returnValue("/dashboard/financial?keyword");
        underTest.categoryByPath = "financial";
        // when
        underTest.back();

        // then
        expect( mockRouter.navigateByUrl ).toHaveBeenCalledWith('/dashboard/financial')
    });

    it( 'Method back SHOULD navigate correct url WHEN url not includes keyword', () => {
        // given
        spyOn( mockRouter, 'navigateByUrl' ).and.stub();
        spyOn( underTest, 'getCurrentRouterUrl' ).and.returnValue("/dashboard/financial");

        // when
        underTest.back();

        // then
        expect( mockRouter.navigateByUrl ).toHaveBeenCalledWith('/dashboard');
    });

    it( 'Method getCurrentRouterUrl SHOULD return correct url WHEN called', () => {
        // when
        const actualUrl = underTest.getCurrentRouterUrl();

        // then
        expect( '/dashboard/others' ).toEqual(actualUrl);
    });
});
