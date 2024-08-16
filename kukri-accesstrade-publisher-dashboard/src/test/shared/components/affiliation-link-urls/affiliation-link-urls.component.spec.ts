import {
    AffiliationLinkUrlsComponent, AlertsService, LocalizationService,
    QuickLink,
    SiteService,
    SubId,
    SubIdGroup, TextLink,
} from '../../../../app';
import { NgNavigatorShareService } from 'ng-navigator-share';
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of } from "rxjs";
import { Router } from "@angular/router";

class MockNgNavigatorShareService {
    canShare(): boolean { return false };
    share(): Promise<any> {
        return new Promise(() => { } );
    }
};

class MockSiteService {
    listSubIds(siteId: number): Observable<SubIdGroup> {
        return null;
    }
    getCurrentSiteId(): any {
        return null;
    }
}

class MockRouter {
    createUrlTree(): any {
        return null;
    }
}

describe( 'AffiliationLinkUrlsComponent Test', () => {

    let underTest: AffiliationLinkUrlsComponent;
    const mockNgNavigatorShareService: MockNgNavigatorShareService = new MockNgNavigatorShareService();
    const mockSiteService: MockSiteService = new MockSiteService();
    const siteId = 100;
    const mockRouter = new MockRouter();
    const mockAlertsService = jasmine.createSpyObj( 'AlertsService', [ 'showSuccess', 'showError' ] );
    const mockLocalizationService = jasmine.createSpyObj( 'LocalizationService', [ 'localize' ] );

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: NgNavigatorShareService, useValue: mockNgNavigatorShareService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: Router, useValue: mockRouter},
                { provide: AlertsService, useValue: mockAlertsService },
                { provide: LocalizationService, useValue: mockLocalizationService },
            ]
        } );
    } );

    beforeEach( inject( [NgNavigatorShareService, SiteService, Router, AlertsService, LocalizationService],
        ( ngNavigatorShareService: NgNavigatorShareService,
          siteService: SiteService, router: Router, alertsService: AlertsService, localizationService: LocalizationService ) => {
            underTest = new AffiliationLinkUrlsComponent(
                ngNavigatorShareService, siteService, router, alertsService, localizationService );
        }) );

    it( 'Method ngOnInit SHOULD call correct method WHEN called', () => {
        // given
        const subIdGroup = {
            subIds: [
                new SubId( 'subId1', 'subId1' ),
                new SubId( 'subId2', 'subId2' ),
            ]
        };
        spyOn(mockSiteService, 'getCurrentSiteId').and.returnValue(siteId);
        spyOn(mockSiteService, 'listSubIds').and.returnValue(of(subIdGroup));

        // when
        underTest.ngOnInit();

        // then
        expect(mockSiteService.getCurrentSiteId).toHaveBeenCalled();
        expect(mockSiteService.listSubIds).toHaveBeenCalledWith(siteId);
        expect(underTest.subIds).toEqual(subIdGroup.subIds);
    } );

    it( 'Method onCopy SHOULD call correct method WHEN copied successfully', () => {
        // given
        const mockEvent = { isCopied: true, affiliateLink: 'copiedLink' };
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.callThrough();

        // when
        underTest.onCopy( mockEvent );

        // then
        expect( underTest.copiedLink ).toEqual( mockEvent.affiliateLink );
        expect( underTest.showCopiedFailedAlert ).not.toHaveBeenCalled();
        expect( underTest.showCopiedSuccessAlert ).toHaveBeenCalled();
    });

    it( 'Method onCopy SHOULD call correct method WHEN not copied successfully', () => {
        // given
        const mockEvent = { isCopied : false, affiliateLink: 'copiedLink'};
        spyOn( underTest, 'showCopiedFailedAlert' ).and.stub();
        spyOn( underTest, 'showCopiedSuccessAlert' ).and.stub();

        // when
        underTest.onCopy( mockEvent );

        // then
        expect( underTest.copiedLink ).toBeUndefined();
        expect( underTest.showCopiedFailedAlert ).toHaveBeenCalled();
        expect( underTest.showCopiedSuccessAlert ).not.toHaveBeenCalled();
    });

    it( 'Method share SHOULD call service correctly WHEN called', () => {
        // given
        spyOn( mockNgNavigatorShareService, 'canShare' ).and.returnValue( true );
        spyOn( mockNgNavigatorShareService, 'share' ).and.returnValue( Promise.resolve( "UNKNOWN" ) );

        // when
        underTest.share( 'shorterUrl' );

        // then
        expect( mockNgNavigatorShareService.share ).toHaveBeenCalledWith( {
            title: '',
            url: 'shorterUrl',
            files: []
        } );
    } );

    it( 'Method handleNavigation SHOULD redirect to correct tab WHEN called', () => {
        // given
        underTest.quickLink = new QuickLink();
        const textLinks: TextLink[] = [];
        underTest.textLinks = textLinks;
        underTest.campaignId = 100;
        const expectedUrl = '/#/dashboard/sites/campaigns/details/' + underTest.campaignId + '/affiliated';
        spyOn( mockRouter, 'createUrlTree' ).and.returnValue(  expectedUrl );
        spyOn( window, 'open' ).and.callThrough();

        // when
        underTest.handleNavigate();

        // then
        expect( mockRouter.createUrlTree ).toHaveBeenCalledWith( [ expectedUrl], { queryParams: { tabIndex: 1 } }  );
        expect( window.open ).toHaveBeenCalledWith(  expectedUrl, '_blank' );
    } );
});
