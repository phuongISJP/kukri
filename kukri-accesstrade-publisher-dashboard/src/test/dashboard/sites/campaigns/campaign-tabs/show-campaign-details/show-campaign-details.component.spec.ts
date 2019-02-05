import { TestBed, inject } from '@angular/core/testing';
import {
    ShowCampaignDetailsComponent,
    CampaignService,
    SiteService,
    CountryService,
    Campaign
} from '../../../../../../app';
import { Observable } from 'rxjs/Observable';
import { Response, ResponseOptions } from "@angular/http";

class MockCampaignService {
    getCampaignDetails(): Observable<Campaign> { return null };
};

class MockSiteService {
    getCurrentSiteId(): number { return null };
};

class MockCountryService {
    getCurrency(): Observable<String> { return null };
};

describe( 'ShowCampaignDetailsComponent Test', () => {
    let underTest: ShowCampaignDetailsComponent;
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCountryService = new MockCountryService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, SiteService, CountryService],
        ( campaignService: CampaignService,
            siteService: SiteService,
            countryService: CountryService ) => {
            underTest = new ShowCampaignDetailsComponent( campaignService, siteService, countryService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct campaign details WHEN API call is successful', () => {
        //given
        const expectedSiteID = 12;
        const campaignID = 15;
        const campaignName = "Test campaign";
        const expectedCampaign = new Campaign( campaignID, campaignName );
        underTest.campaignId = campaignID;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.of( expectedCampaign ) );
        spyOn( underTest, 'removeCategoryRewardWithoutName' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( expectedSiteID, campaignID );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.campaign ).not.toBeNull();
        expect( underTest.campaign ).toBe( expectedCampaign );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.removeCategoryRewardWithoutName ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Error', () => {
        //given
        const expectedSiteID = 13;
        const campaignID = 16;
        underTest.campaignId = campaignID;
        const error = new Error();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'removeCategoryRewardWithoutName' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( expectedSiteID, campaignID );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.removeCategoryRewardWithoutName ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 404', () => {
        //given
        const expectedSiteID = 14;
        const campaignID = 17;
        underTest.campaignId = campaignID;
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 404;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'removeCategoryRewardWithoutName' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( expectedSiteID, campaignID );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.removeCategoryRewardWithoutName ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occurred and error instance is Response and error status is 500', () => {
        //given
        const expectedSiteID = 15;
        const campaignID = 18;
        underTest.campaignId = campaignID;
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 500;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'removeCategoryRewardWithoutName' ).and.stub();
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.getCampaignDetails ).toHaveBeenCalledWith( expectedSiteID, campaignID );
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.removeCategoryRewardWithoutName ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method setCurrency SHOULD set correct CurrencyCode WHEN API call is successful', () => {
        //given
        const expectedCurrencyCode = "THB";
        spyOn( mockCountryService, 'getCurrency' ).and.returnValue( Observable.of( expectedCurrencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( mockCountryService.getCurrency ).toHaveBeenCalled();
        expect( underTest.currencyCode ).toBe( expectedCurrencyCode );
    } );
} );