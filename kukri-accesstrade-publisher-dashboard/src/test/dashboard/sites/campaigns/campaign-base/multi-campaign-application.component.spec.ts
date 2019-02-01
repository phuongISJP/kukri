import { TestBed, inject } from '@angular/core/testing';
import {
    MultiCampaignApplicationComponent,
    CampaignService,
    SiteService,
    CampaignTabService,
    CountryService
} from '../../../../../app';
import { Observable } from 'rxjs/Observable';

class MockCampaignService { };

class MockSiteService { };

class MockCampaignTabService { };

class MockCountryService {
    getCurrency(): Observable<String> { return null };
};

describe( 'MultiCampaignApplicationComponent Test', () => {
    let underTest: MultiCampaignApplicationComponent;
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockCampaignTabService = new MockCampaignTabService();
    const mockCountryService = new MockCountryService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: CountryService, useValue: mockCountryService }
            ]
        } );
    } );

    beforeEach( inject( [SiteService, CampaignService, CampaignTabService, CountryService],
        ( siteService: SiteService,
            campaignService: CampaignService,
            campaignTabService: CampaignTabService,
            countryService: CountryService ) => {
            underTest = new MultiCampaignApplicationComponent( siteService, campaignService, campaignTabService, countryService );
        } ) );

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