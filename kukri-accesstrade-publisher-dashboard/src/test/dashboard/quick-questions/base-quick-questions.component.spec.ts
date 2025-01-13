import { inject, TestBed } from '@angular/core/testing';
import { BaseQuickQuestionsComponent, CorporateAccount, IndividualAccount, Site, SiteService } from '../../../app';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { AppState } from '../../../app/store/app.state';
import { Store } from '@ngrx/store';

class MockRouter {
    navigate(): void {
    }
}

class MockSiteService {
    listSites(): Observable<Site[]> {
        return Observable.of( null );
    }

    getSite( siteId: number ): Observable<Site> {
        return Observable.of( null );
    }

    createSite( site: Site ): Observable<Site> {
        return Observable.of( null );
    }
}

class MockStore {
    select() {
        return of( null );
    }
}

describe( 'BaseQuickQuestionsComponent Test', () => {
    let underTest: BaseQuickQuestionsComponent;
    let mockRouter = new MockRouter();
    const mockStore = new MockStore();
    const mockSiteService = new MockSiteService();

    beforeEach( () => {
        mockRouter = {
            navigate: jasmine.createSpy( 'navigate' ),
        };

        TestBed.configureTestingModule( {
            providers: [
                { provide: Router, useValue: mockRouter },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Store, useValue: mockStore },
            ]
        } );
    } );

    beforeEach( inject( [Router, SiteService, Store],
        ( router: Router, siteService: SiteService, store: Store<AppState> ) => {
            underTest = new BaseQuickQuestionsComponent( router, siteService, store );
        } ) );

    it( 'Method getPublisherDetails SHOULD set correct account WHEN account type is individual', () => {
        const individual: IndividualAccount = new IndividualAccount();
        individual.accountType = 'INDIVIDUAL';
        const response = { accountDetails: individual, isIndividualAccount: true };
        underTest.individual = individual;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( response ) );

        underTest.getPublisherDetails();

        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.individual ).toEqual( individual );
    } );

    it( 'Method getPublisherDetails SHOULD set correct account WHEN account type is overseas individual', () => {
        const individual: IndividualAccount = new IndividualAccount();
        individual.accountType = 'OVERSEAS_INDIVIDUAL';
        const response = { accountDetails: individual, isIndividualAccount: true };
        underTest.individual = individual;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( response ) );

        underTest.getPublisherDetails();

        expect( mockStore.select ).toHaveBeenCalled();
        expect( underTest.individual ).toEqual( individual );
    } );

    it( 'Method getPublisherDetails SHOULD set correct account WHEN account type is not individual and not overseas individual', () => {
        const corporate: CorporateAccount = new CorporateAccount();
        corporate.accountType = 'LOCAL_COMPANY';
        const response = { accountDetails: corporate, isIndividualAccount: false };
        underTest.corporate = corporate;
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( response ) );

        underTest.getPublisherDetails();

        expect( underTest.corporate ).toEqual( corporate );
    } );

    it( 'Method getPublisherDetails SHOULD set isFailed to true WHEN selectAccountError returns true', () => {
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( true ) );

        underTest.getPublisherDetails();

        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method getPublisherDetails SHOULD set isFailed to false WHEN selectAccountError returns false', () => {
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( false ) );

        underTest.getPublisherDetails();

        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method getPublisherDetails SHOULD set isLoading to true WHEN selectGetAccountLoading returns true', () => {
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( true ) );

        underTest.getPublisherDetails();

        expect( underTest.isLoading ).toBeTruthy();
    } );

    it( 'Method getPublisherDetails SHOULD set isLoading to false WHEN selectGetAccountLoading returns false', () => {
        mockStore.select = jasmine.createSpy( 'select' ).and.returnValue( of( false ) );

        underTest.getPublisherDetails();

        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method getSiteDetails SHOULD set correct site details and default select values WHEN listSites and getSite are success', () => {
        // given
        const siteId = 1;
        let site: Site = new Site();
        site.type = 'BLOG';
        site.traffic = 'ORGANIC_SEARCH';
        site.leadGeneration = 'PRODUCT_AND_SERVICE_REVIEW';
        const sites: Site[] = [{ id: siteId }];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( sites ) );
        spyOn( mockSiteService, 'getSite' ).and.returnValue( Observable.of( site ) );

        // when
        underTest.getSiteDetails();

        // then
        expect( mockSiteService.listSites ).toHaveBeenCalled();
        expect( mockSiteService.getSite ).toHaveBeenCalledWith( siteId );
        expect( underTest.site.id ).toBe( siteId );
        expect( underTest.site.type ).toBe( 'BLOG' );
        expect( underTest.site.traffic ).toBe( 'ORGANIC_SEARCH' );
        expect( underTest.site.leadGeneration ).toBe( 'PRODUCT_AND_SERVICE_REVIEW' );
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method getSiteDetails SHOULD set isFailed to true WHEN listSites failed', () => {
        // given
        const sites: Site[] = [];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );
        spyOn( mockSiteService, 'getSite' ).and.stub();

        // when
        underTest.getSiteDetails();

        // then
        expect( mockSiteService.listSites ).toHaveBeenCalled();
        expect( mockSiteService.getSite ).not.toHaveBeenCalled();
        expect( underTest.site ).toBeUndefined();
        expect( underTest.isLoading ).toBeFalsy();
        expect( underTest.isFailed ).toBeTruthy();
    } );

    it( 'Method updateSite SHOULD navigate to next page WHEN createSite is success', () => {
        // given
        const nextPage = 'nextPage';
        let updateSite: Site = new Site();
        updateSite.id = 1;
        spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.of( updateSite ) );

        // when
        underTest.updateSite( nextPage );

        // then
        expect( mockSiteService.createSite ).toHaveBeenCalledWith( underTest.site );
        expect( mockRouter.navigate ).toHaveBeenCalledWith( [nextPage] );
        expect( underTest.isFailed ).toBeFalsy();
    } );

    it( 'Method updateSite SHOULD set isFailed to true WHEN createSite failed', () => {
        // given
        const nextPage = 'nextPage';
        const updateSite: Site = new Site();
        spyOn( mockSiteService, 'createSite' ).and.returnValue( Observable.throw( new Error( 'error' ) ) );

        // when
        underTest.updateSite( nextPage );

        // then
        expect( mockSiteService.createSite ).toHaveBeenCalledWith( underTest.site );
        expect( mockRouter.navigate ).not.toHaveBeenCalled();
        expect( underTest.isFailed ).toBeTruthy();
    } );
} );
