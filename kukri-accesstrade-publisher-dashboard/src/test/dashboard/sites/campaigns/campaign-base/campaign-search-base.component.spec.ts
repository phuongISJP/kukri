import { inject, TestBed } from '@angular/core/testing';
import {
    CampaignSearchBaseComponent,
    CampaignTabService,
    LocalStorageService,
    PublisherAccountService, SelectedCampaign
} from '../../../../../app';
import { Observable } from 'rxjs/Observable';

class MockLocalStorageService {
}

class MockCampaignTabService {
    selectCampaign(): void {
    }
}

class MockPublisherAccountService {
    getCurrency(): Observable<string> {
        return null;
    }
}

describe( 'CampaignSearchBaseComponent Test', () => {
    let underTest: CampaignSearchBaseComponent;
    const mockCampaignTabService = new MockCampaignTabService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                }
            ]
        } );
    } );

    beforeEach( inject( [CampaignTabService, LocalStorageService, PublisherAccountService],
        ( campaignTabService: CampaignTabService,
          localStorageService: LocalStorageService,
          publisherAccountService: PublisherAccountService ) => {
            underTest = new CampaignSearchBaseComponent( campaignTabService, localStorageService, publisherAccountService );
        } ) );

    it( 'Method setCurrency SHOULD set correct CurrencyCode WHEN API call is successful', () => {
        // given
        const expectedCurrencyCode = 'THB';
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( Observable.of( expectedCurrencyCode ) );

        // when
        underTest.setCurrency();

        // then
        expect( mockPublisherAccountService.getCurrency ).toHaveBeenCalled();
        expect( underTest.currencyCode ).toBe( expectedCurrencyCode );
    } );

    it( 'Method showCampaign SHOULD call campaignTabService`s selectCampaign WHEN called', () => {
        // given
        const id = 1;
        const name = 'test name';
        const tab = 'tab';
        const isAffiliated = false;
        const selectedCampaign = new SelectedCampaign( id, name, tab, isAffiliated, false );
        spyOn( mockCampaignTabService, 'selectCampaign' ).and.stub();

        // when
        underTest.showCampaign( id, name, tab, isAffiliated, false );

        // then
        expect( mockCampaignTabService.selectCampaign ).toHaveBeenCalledWith( selectedCampaign );
    } );
} );
