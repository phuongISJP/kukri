import { TestBed, inject } from '@angular/core/testing';
import {
    RecommendedCampaignsComponent,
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

class MockCampaignService {
    listRecommendedCampaigns(): Observable<any> { return null };
};

class MockLocalStorageService {
}

class MockSiteService {
    getCurrentSiteId(): number { return null };
};

class MockCampaignTabService { };

class MockPublisherAccountService {
    getCurrency(): Observable<String> { return null };
};

class MockTranslateService { };

class MockResponse {
    content: Campaign[];
    constructor( content: Campaign[] ) {
        this.content = content;
    }
};

describe( 'RecommendedCampaignsComponent Test', () => {
    let underTest: RecommendedCampaignsComponent;
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockTranslateService = new MockTranslateService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, SiteService, CampaignTabService, TranslateService, PublisherAccountService],
        ( campaignService: CampaignService,
            siteService: SiteService,
            campaignTabService: CampaignTabService,
            translateService: TranslateService,
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService) => {
            underTest = new RecommendedCampaignsComponent(campaignService, siteService, campaignTabService, translateService, localStorageService, publisherAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct recommended campaigns WHEN API call is successful', () => {
        //given
        const expectedSiteID = 12;
        const campaignID = 15;
        const campaignName = "Test campaign";
        const details: string = 'details';
        const campaigns: Campaign[] = [new Campaign( campaignID, campaignName )];
        const expectedResponse = new MockResponse( campaigns );
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listRecommendedCampaigns' ).and.returnValue( Observable.of( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listRecommendedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.campaigns ).not.toBeNull();
        expect( underTest.campaigns ).toBe( campaigns );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
        //given
        const expectedSiteID = 13;
        const error = new Error();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listRecommendedCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listRecommendedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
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
        spyOn( mockCampaignService, 'listRecommendedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listRecommendedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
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
        spyOn( mockCampaignService, 'listRecommendedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listRecommendedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );
} );