import { Location } from '@angular/common';
import { TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { Params, Router, ActivatedRoute } from '@angular/router';
import { Observable, of } from 'rxjs';
import { PublisherAccountService } from 'src/app';
import { CreativeSearchComponent } from 'src/app/dashboard/creative/creative-search/creative-search.component';

class MockRouter {
    navigate(): void { }
    navigateByUrl(): Promise<boolean> { return Promise.resolve(true); }
    readonly url: string = '/dashboard/others';
};

class MockLocation {
};

class MockActivatedRoute {
    params: Observable<any> = of({}); 
    queryParams: Observable<any> = of({}); 
};
class MockPublisherAccountService {
    generateSingleSignOnKey(): Observable<string> { return null };
};

describe( 'CreativeSearchComponent', () => {
    let underTest: CreativeSearchComponent;
    let mockRouter = new MockRouter();
    let mockLocation = new MockLocation();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: Location, useValue: mockLocation},
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        });
    });

    beforeEach( inject( [Router, Location, ActivatedRoute, PublisherAccountService],
        ( router: Router, location: Location, activatedRoute: ActivatedRoute, publisherAccountService: PublisherAccountService ) => {
            underTest = new CreativeSearchComponent( router, location, activatedRoute, publisherAccountService );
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

    it( 'Method ngOnInit should set correct data WHEN API call is successful', () => {
        // given
        spyOn(underTest, 'getInPageLink').and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect(underTest.getInPageLink).toHaveBeenCalled();
    });

    it( 'Method getInPageLink should set inPage link WHEN called', () => {
        // given
        const expectedAes256Secret = 'elaPvlF8F5UGvsg+xeJXX3WTrOmJ+IZYwwg0rg8fePN8KgkyBSUnG90/dRHat7IckJnD1Uk+uYppgIW/3ZmrTflUT/+W3OpkiMJ5EorK418=';
        spyOn(mockPublisherAccountService, 'generateSingleSignOnKey').and.returnValue(Observable.of(expectedAes256Secret));
        const expectedInPageLink = initInPageLink(expectedAes256Secret);
        // when
        underTest.getInPageLink();

        // then
        expect(mockPublisherAccountService.generateSingleSignOnKey).toHaveBeenCalled();
        expect(underTest.inpageLink).toEqual(expectedInPageLink);
    });

    function initInPageLink(aes256Secret: string) {
        return `https://inpage.es/autologin.php?secret=${aes256Secret}`;
    }
});
