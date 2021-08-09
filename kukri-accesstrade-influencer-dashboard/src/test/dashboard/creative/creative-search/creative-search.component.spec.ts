import { Location } from '@angular/common';
import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CreativeSearchComponent } from 'src/app/dashboard/creative/creative-search/creative-search.component';

class MockRouter {
    navigate(): void { }
    navigateByUrl(): Promise<boolean> { return Promise.resolve(true); }
    readonly url: string = '/dashboard/others';
};

class MockLocation {
};

describe( 'CreativeSearchComponent', () => {
    let underTest: CreativeSearchComponent;
    let mockRouter = new MockRouter();
    let mockLocation = new MockLocation();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: Location, useValue: mockLocation}
            ]
        });
    });

    beforeEach( inject( [Router, Location],
        ( router: Router, location: Location ) => {
            underTest = new CreativeSearchComponent( router, location );
        }) );

    it( 'Method initCategoryTypes SHOULD init correct data WHEN called', () => {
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
        spyOn( mockRouter, 'navigateByUrl' ).and.stub();

        // when
        underTest.redirectSearch('nike');

        // then
        expect( mockRouter.navigateByUrl ).toHaveBeenCalledWith('/dashboard/search?keyword=nike&campaignCategoryType=OTHERS');
    });
});
