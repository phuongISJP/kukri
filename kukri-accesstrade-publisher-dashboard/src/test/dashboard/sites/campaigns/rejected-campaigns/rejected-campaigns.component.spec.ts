import { TestBed, inject } from '@angular/core/testing';
import { ActivatedRoute, Params } from '@angular/router';
import {
    RejectedCampaignsComponent,
    CampaignService,
    SiteService,
    CampaignTabService,
    Campaign,
    LocalStorageService,
    PublisherAccountService
} from '../../../../../app';

import { Observable } from 'rxjs';
import { TranslateService } from '@ngx-translate/core';
import { Response, ResponseOptions } from "@angular/http";

class MockCampaignTabService { };

class MockLocalStorageService {
}

class MockActivatedRoute {
    params: Observable<Params> = null;
};

class MockCampaignService {
    listRejectedCampaigns(): Observable<Campaign[]> { return null };
};

class MockSiteService {
    getCurrentSiteId(): number { return null };
};

class MockTranslateService { };

class MockPublisherAccountService {
    getCurrency(): Observable<String> { return null };
};

describe( 'RejectedCampaignsComponent Test', () => {
    let underTest: RejectedCampaignsComponent;
    const mockCampaignTabService = new MockCampaignTabService();
    let mockActivatedRoute = new MockActivatedRoute();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignTabService, ActivatedRoute, CampaignService, SiteService, TranslateService, PublisherAccountService],
        ( campaignTabService: CampaignTabService,
            activatedRoute: ActivatedRoute,
            campaignService: CampaignService,
            siteService: SiteService,
            translateService: TranslateService,
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService) => {
            underTest = new RejectedCampaignsComponent( campaignTabService, activatedRoute, campaignService, siteService, translateService, localStorageService, publisherAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct rejected campaigns WHEN API call is successful', () => {
        //given
        const expectedSiteID = 12;
        const campaignID = 15;
        const campaignName = "Test campaign";
        const expectedCampaigns: Campaign[] = [new Campaign( campaignID, campaignName )];
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listRejectedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.listRejectedCampaigns ).toHaveBeenCalledWith( expectedSiteID, '', null, null, null );
        expect( underTest.campaigns ).not.toBeNull();
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.campaigns ).toBe( expectedCampaigns );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
        //given
        const expectedSiteID = 13;
        const error = new Error();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listRejectedCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.listRejectedCampaigns ).toHaveBeenCalledWith( expectedSiteID, '', null, null, null );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 404', () => {
        //given
        const expectedSiteID = 14;
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 404;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listRejectedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.listRejectedCampaigns ).toHaveBeenCalledWith( expectedSiteID, '', null, null, null );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 500', () => {
        //given
        const expectedSiteID = 15;
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 500;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listRejectedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.listRejectedCampaigns ).toHaveBeenCalledWith( expectedSiteID, '', null, null, null );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );
} );