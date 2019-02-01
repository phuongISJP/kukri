import { TestBed, inject } from '@angular/core/testing';
import {
    AppliedCampaignsComponent,
    CampaignService,
    SiteService,
    CampaignTabService,
    CountryService,
    Campaign
} from '../../../../../app';
import { TranslateService } from 'ng2-translate';
import { Observable } from 'rxjs/Observable';
import { Response, ResponseOptions } from "@angular/http";

class MockCampaignTabService { };

class MockCampaignService {
    listAppliedCampaigns(): Observable<Campaign[]> { return null };
};

class MockSiteService {
    getCurrentSiteId(): number { return null };
};

class MockTranslateService { };

class MockCountryService {
    getCurrency(): Observable<String> { return null };
};

describe( 'AppliedCampaignsComponent Test', () => {
    let underTest: AppliedCampaignsComponent;
    const mockCampaignTabService = new MockCampaignTabService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockTranslateService = new MockTranslateService();
    const mockCountryService = new MockCountryService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: TranslateService, useValue: mockTranslateService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignTabService, CampaignService, SiteService, TranslateService, CountryService],
        ( campaignTabService: CampaignTabService,
            campaignService: CampaignService,
            siteService: SiteService,
            translateService: TranslateService,
            countryService: CountryService
        ) => {
            underTest = new AppliedCampaignsComponent( campaignTabService, campaignService, siteService, translateService, countryService );
        } ) );

    it( 'Method ngOnInit SHOULD set correct applied campaigns WHEN API call is successful', () => {
        //given
        const expectedSiteID = 12;
        const campaignID = 15;
        const campaignName = "Test campaign";
        const expectedCampaigns: Campaign[] = [new Campaign( campaignID, campaignName )];
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listAppliedCampaigns' ).and.returnValue( Observable.of( expectedCampaigns ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAppliedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.campaigns ).not.toBeNull();
        expect( underTest.campaigns ).toBe( expectedCampaigns );
        expect( underTest.setCurrency ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occured and error instance is Error', () => {
        //given
        const expectedSiteID = 13;
        const error = new Error();
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listAppliedCampaigns' ).and.returnValue( Observable.throw( error ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAppliedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occured and error instance is Response and error status is 404', () => {
        //given
        const expectedSiteID = 14;
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 404;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listAppliedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAppliedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method ngOnInit SHOULD set true on failed WHEN error occured and error instance is Response and error status is 500', () => {
        //given
        const expectedSiteID = 15;
        const expectedResponse = new Response( new ResponseOptions() );
        expectedResponse.status = 500;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( expectedSiteID );
        spyOn( mockCampaignService, 'listAppliedCampaigns' ).and.returnValue( Observable.throw( expectedResponse ) );
        spyOn( underTest, 'setCurrency' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockSiteService.getCurrentSiteId ).toHaveBeenCalled();
        expect( mockCampaignService.listAppliedCampaigns ).toHaveBeenCalledWith( expectedSiteID );
        expect( underTest.setCurrency ).not.toHaveBeenCalled();
        expect( underTest.isLoading ).toBe( false );
        expect( underTest.isFailed ).toBe( true );
    } );

    it( 'Method setCurrency SHOULD set correct CurrencyCode WHEN API call is successful', () => {
        //given
        const expectedCurrencyCode = "THB"
        spyOn( mockCountryService, 'getCurrency' ).and.returnValue( Observable.of( expectedCurrencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( mockCountryService.getCurrency ).toHaveBeenCalled();
        expect( underTest.currencyCode ).toBe( expectedCurrencyCode );
    } );
} );