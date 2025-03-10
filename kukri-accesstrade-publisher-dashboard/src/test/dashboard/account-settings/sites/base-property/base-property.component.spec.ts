import {
    BasePropertyComponent
} from '../../../../../app/dashboard/account-settings/sites/base-property/base-property.component';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { inject, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import {
    ItemTab,
    PagesService,
    PropertyTabIndexes,
    PropertyTabNames,
    PropertyTabPaths,
    PropertyTabs,
    Site,
    SiteService
} from '../../../../../app';

class MockRouter {
    url: string;
    navigate(): void {
    }
}

class MockSiteService {
    siteDetails: BehaviorSubject<Site> = new BehaviorSubject<Site>( null );
    siteDetails$ = this.siteDetails.asObservable();

    getSite(): Observable<any> {
        return of( null );
    }

}

class MockActivatedRoute {
    params: Observable<any> = null;
    url: Observable<any> = null;
}

class MockPagesService {
    pageTitle = new BehaviorSubject<string>( 'Account Settings' );
}

describe( 'BasePropertyComponent Test', () => {
    let underTest: BasePropertyComponent;
    const mockRouter = new MockRouter();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockSiteService = new MockSiteService();
    const mockPagesService = new MockPagesService();
    const siteDetails: Site = {
        name: 'TEST',
        url: 'https://test.com/',
        type: 'CASHBACK',
        status: 'APPROVED',
        description: ' ',
        traffic: 'OTHER_ORGANIC_TRAFFIC',
        leadGeneration: 'OTHER_DISCOUNT_INFORMATION',
    };
    beforeEach( () => {
        mockRouter.url = '/dashboard/account-settings/property/details/123';
        mockRouter.navigate = jasmine.createSpy( 'navigate' );
        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: SiteService, useValue: mockSiteService },
                { provide: PagesService, useValue: mockPagesService },
            ]
        } );
    } );

    beforeEach( inject( [Router, ActivatedRoute, SiteService, PagesService],
        ( router: Router, route: ActivatedRoute, siteService: SiteService, pagesService: PagesService ) => {
            underTest = new BasePropertyComponent( router, route, siteService, pagesService );
            mockPagesService.pageTitle.next( 'Account Settings' );
        } ) );

    it( 'Method ngOnInit SHOULD set correct values WHEN called', () => {
        // given
        underTest.siteId = 123;
        spyOn( underTest, 'getSiteDetails' ).and.stub();
        spyOn( underTest, 'transformUrlToSiteId' ).and.returnValue( underTest.siteId );
        spyOn( underTest, 'setCurrentTab' ).and.stub();
        mockActivatedRoute.url = of( mockRouter.url );
        spyOn( mockSiteService.siteDetails$, 'subscribe' ).and.callThrough();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.getSiteDetails ).toHaveBeenCalled();
        expect( underTest.transformUrlToSiteId ).toHaveBeenCalledWith(mockRouter.url);
        expect( mockSiteService.siteDetails$.subscribe ).toHaveBeenCalled();
        expect( underTest.setCurrentTab ).toHaveBeenCalledWith( mockRouter.url);
    } );

    it( 'Method getSiteDetails SHOULD set correct values WHEN called', () => {
        // given
        underTest.siteDetails = siteDetails;
        underTest.siteId = 123;
        spyOn( mockSiteService, 'getSite' ).and.returnValue( of( siteDetails ) );
        spyOn( mockSiteService.siteDetails, 'next' ).and.callThrough();

        // when
        underTest.getSiteDetails();

        // then
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.siteDetails ).toEqual( siteDetails );
        expect( mockSiteService.siteDetails.next ).toHaveBeenCalledWith( siteDetails );
    } );

    it( 'Method getSiteDetails SHOULD set isFailed to true WHEN error occurs', () => {
        // given
        spyOn( mockSiteService, 'getSite' ).and.returnValue( throwError( () =>  'error' ) );

        // when
        underTest.getSiteDetails();

        // then
        expect( underTest.isFailed ).toBe( true );
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method setCurrentTab SHOULD set correct values WHEN called', () => {
        // given
        underTest.propertyTabs = PropertyTabs;
        const currentUrl = '/dashboard/account-settings/property/details/123';

        // when
        underTest.setCurrentTab( currentUrl );

        // then
        expect( underTest.propertyTabs[PropertyTabIndexes.details].isCurrentTab ).toBeTruthy();
        expect( underTest.propertyTabs[PropertyTabIndexes.subId].isCurrentTab ).toBeFalsy();
        expect( underTest.propertyTabs[PropertyTabIndexes.postback].isCurrentTab ).toBeFalsy();
    } );

    it( 'Method navigateTo SHOULD navigate to correct tab WHEN called', () => {
        // given
        underTest.siteId = 123;
        const tab = new ItemTab( PropertyTabNames.details, 'details' );

        // when
        underTest.navigateTo( tab );

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith(
            [PropertyTabPaths.details, underTest.siteId], { relativeTo: mockActivatedRoute } );
    } );

    it( 'Method goBack SHOULD navigate to correct tab WHEN called', () => {
        // given
        spyOn( underTest, 'getSites' ).and.stub();

        // when
        underTest.goBack();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [PropertyTabPaths.list], { relativeTo: mockActivatedRoute } );
        expect( underTest.getSites ).toHaveBeenCalled();
    } );

    it( 'Method transformUrlToSiteId SHOULD return correct siteId WHEN called', () => {
        // given
        const url = '/dashboard/account-settings/property/details/123';

        // when
        const result = underTest.transformUrlToSiteId(url);

        // then
        expect(result).toBe(123);
    } );
} );
