import { TestBed, inject } from '@angular/core/testing';
import {
    CampaignSearchBaseComponent,
    CampaignService,
    SiteService,
    CampaignTabService,
    CountryService,
    LocalStorageService
} from '../../../../../app';
import { Observable } from 'rxjs/Observable';

class MockLocalStorageService {
}

class MockCampaignTabService { 
    selectCampaign(): void { };
};

class MockCountryService {
    getCurrency(): Observable<String> { return null };
};

describe( 'CampaignSearchBaseComponent Test', () => {
    let underTest: CampaignSearchBaseComponent;
    const mockCampaignTabService = new MockCampaignTabService();
    const mockCountryService = new MockCountryService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: CountryService, useValue: mockCountryService },
                { provide: LocalStorageService, useValue: mockLocalStorageService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignTabService, CountryService],
        ( campaignTabService: CampaignTabService,
            countryService: CountryService,
            localStorageService: LocalStorageService) => {
            underTest = new CampaignSearchBaseComponent( campaignTabService, countryService , localStorageService);
        } ) );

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

    it( 'Method showCampaign SHOULD call campaignTabService`s selectCampaign WHEN called', () => {
        //given
        const id = 1;
        const name = "test name";
        const tab = "tab";
        const isAffiliated = false;
        spyOn( mockCampaignTabService, 'selectCampaign' ).and.stub();

        // when
        underTest.showCampaign( id, name, tab, isAffiliated );

        // then
        expect( mockCampaignTabService.selectCampaign ).toHaveBeenCalledWith( id, name, tab, isAffiliated );
    } );
} );