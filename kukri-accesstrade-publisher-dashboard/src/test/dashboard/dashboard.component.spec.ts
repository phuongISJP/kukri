import { inject, TestBed } from "@angular/core/testing";
import { Http } from "@angular/http";
import { Router } from "@angular/router";
import {
    ApiService,
    AuthService,
    ErrorLogService,
    FileService,
    JwtService,
    LocalStorageService,
    MomentService,
    SiteService,
    StringService
} from "../../app/shared/services";
import { DashboardComponent } from "../../app/dashboard/dashboard.component";
import { Site } from "../../app/shared/models/account-settings/site.model";
import { Observable } from "rxjs/Observable";

class MockAuthService {
}

class MockSiteService {

    listSites() {
    }

    getCurrentSiteId() {
    }

    setCurrentSiteId() {
    }
}

class MockErrorLogService {
    checkingAndCommitLogStorageByInterval() {
    }
}


describe( 'Test DashboardComponent: ', () => {
    let underTest: DashboardComponent;
    let mockAuthService: MockAuthService = new MockAuthService();
    let mockSiteService: MockSiteService = new MockSiteService();
    let mockErrorLogService: MockErrorLogService = new MockErrorLogService();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: AuthService, useValue: mockAuthService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: ErrorLogService, useValue: mockErrorLogService },
            ]
        } );
    } );

    beforeEach( inject( [AuthService, SiteService, ErrorLogService],
        ( authService: AuthService, siteService: SiteService, errorLogService: ErrorLogService ) => {
            underTest = new DashboardComponent( siteService, authService, errorLogService );
        } ) );

    it( 'Method ngOnInit SHOULD call correct methods and not call listSites WHEN getCurrentSiteId is not empty', () => {
        // given
        spyOn( mockErrorLogService, 'checkAndCommitLogStorageByInterval' ).and.stub();
        spyOn( underTest, 'initiateCustomNavigationExpansion' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( 123 );
        spyOn( underTest, 'setCurrentSite' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockErrorLogService.checkingAndCommitLogStorageByInterval ).toHaveBeenCalled();
        expect( underTest.initiateCustomNavigationExpansion ).toHaveBeenCalled();
        expect( underTest.setCurrentSite ).not.toHaveBeenCalled();
        expect( underTest.hasApprovedSite ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method ngOnInit SHOULD call correct methods WHEN getCurrentSiteId is empty', () => {
        // given
        spyOn( mockErrorLogService, 'checkAndCommitLogStorageByInterval' ).and.stub();
        spyOn( underTest, 'initiateCustomNavigationExpansion' ).and.stub();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( '' );
        spyOn( underTest, 'setCurrentSite' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockErrorLogService.checkingAndCommitLogStorageByInterval ).toHaveBeenCalled();
        expect( underTest.initiateCustomNavigationExpansion ).toHaveBeenCalled();
        expect( underTest.setCurrentSite ).toHaveBeenCalled();
    } );

    it( 'Method setCurrentSite SHOULD call setCurrentSiteId and set correct other variables WHEN get listSites successfully and listSites is not empty', () => {
        // given
        let site1: Site = new Site();
        site1.id = 1;
        site1.name = 'REVIEWING';
        let site2: Site = new Site();
        site2.id = 2;
        site2.name = 'site 2';
        site2.status = 'APPROVED';
        let site3: Site = new Site();
        site3.id = 3;
        site3.name = 'site 3';
        site3.status = 'APPROVED';

        const listSites: Site[] = [site1, site2, site3];
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( listSites ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledTimes( 1 );
        expect( mockSiteService.setCurrentSiteId ).toHaveBeenCalledWith( 2 );
        expect( underTest.hasApprovedSite ).toBeTruthy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method setCurrentSite SHOULD not call setCurrentSiteId and set correct other variables WHEN get listSites successfully and listSites is empty', () => {
        // given
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.of( [] ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
        expect( underTest.hasApprovedSite ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method setCurrentSite SHOULD not call setCurrentSiteId and set correct other variables WHEN get listSites failed', () => {
        // given
        spyOn( mockSiteService, 'listSites' ).and.returnValue( Observable.throw( new Error ) );
        spyOn( mockSiteService, 'setCurrentSiteId' ).and.stub();

        // when
        underTest.setCurrentSite();

        // then
        expect( mockSiteService.setCurrentSiteId ).not.toHaveBeenCalled();
        expect( underTest.hasApprovedSite ).toBeFalsy();
        expect( underTest.isLoading ).toBeFalsy();
    } );
} );
