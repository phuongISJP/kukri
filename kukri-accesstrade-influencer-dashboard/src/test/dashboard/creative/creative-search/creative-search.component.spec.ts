import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CreativeSearchComponent } from 'src/app/dashboard/creative/creative-search/creative-search.component';

class MockRouter {
    navigate(): void { }
    navigateByUrl(): Promise<boolean> { return Promise.resolve(true); }
    readonly url: string = '/dashboard/others';
};

describe( 'CreativeSearchComponent', () => {
    let underTest: CreativeSearchComponent;
    let mockRouter = new MockRouter();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
            ]
        });
    });

    beforeEach( inject( [Router],
        ( router: Router ) => {
            underTest = new CreativeSearchComponent( router );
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
        spyOn( mockRouter, 'navigateByUrl' ).and.stub();

        // when
        underTest.selectMainCategoryType('E-Commerce');

        // then
        expect( mockRouter.navigateByUrl ).toHaveBeenCalledWith('/dashboard/e-commerce');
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
