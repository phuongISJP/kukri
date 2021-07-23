import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CreativeSearchComponent } from 'src/app/dashboard/creative/creative-search/creative-search.component';

class MockRouter {
    navigate(): void { }
    navigateByUrl(): Promise<boolean> { return Promise.resolve(true); }
    readonly url: string;
};

describe( 'CreativeSearchComponent', () => {
    let underTest: CreativeSearchComponent;
    let mockRouter = new MockRouter();

    beforeEach(() => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
            navigateByUrl: () => Promise.resolve(true),
            url: 'dashboard/others'
        };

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

    it( 'Method selectMainCategoryType SHOULD call correct navigate WHEN called', fakeAsync(() => {
        // when
        underTest.selectMainCategoryType('E-Commerce');
        tick();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalled();
    }));
});
