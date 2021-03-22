import { TestBed, inject } from '@angular/core/testing';
import {
    AffiliatedCampaignsComponent,
    CampaignService,
    SiteService,
    CampaignTabService,
    Campaign,
    LocalStorageService,
    PublisherAccountService
} from '../../../../../app';
import { Observable } from 'rxjs';
import { Response, ResponseOptions } from "@angular/http";

class MockCampaignService {
    listAffiliatedCampaigns(): Observable<Campaign[]> { return null };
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

describe( 'AffiliatedCampaignsComponent Test', () => {
    let underTest: AffiliatedCampaignsComponent;
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                { provide: PublisherAccountService, useValue: mockPublisherAccountService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, SiteService, CampaignTabService, PublisherAccountService],
        ( campaignService: CampaignService,
            siteService: SiteService,
            campaignTabService: CampaignTabService,
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService) => {
            underTest = new AffiliatedCampaignsComponent( campaignService, siteService, campaignTabService, localStorageService, publisherAccountService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct affiliated campaigns WHEN API call is successful', () => {
        //given
        const expectedSiteID = 12;
        const campaignID = 15;
        const campaignName = "Test campaign";
        const expectedCampaigns: Campaign[] = [new Campaign( campaignID, campaignName )];
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAffiliatedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.campaigns ).not.toBeNull();
        expect( underTest.campaigns ).toBe( expectedCampaigns );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
        //given
        const expectedSiteID = 13;
        const error = new Error();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAffiliatedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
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
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAffiliatedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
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
        spyOn( mockCampaignService, 'listAffiliatedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAffiliatedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );
} );