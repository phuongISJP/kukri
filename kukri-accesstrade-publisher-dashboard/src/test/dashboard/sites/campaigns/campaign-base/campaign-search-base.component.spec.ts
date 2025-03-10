import { inject, TestBed } from '@angular/core/testing';
import {
    CampaignSearchBaseComponent,
    CampaignTabService,
    LocalStorageService,
    SelectedCampaign
} from '../../../../../app';

class MockLocalStorageService {
}

class MockCampaignTabService {
    selectCampaign(): void {
    }
}

describe( 'CampaignSearchBaseComponent Test', () => {
    let underTest: CampaignSearchBaseComponent;
    const mockCampaignTabService = new MockCampaignTabService();
    const mockLocalStorageService: MockLocalStorageService = new MockLocalStorageService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignTabService, useValue: mockCampaignTabService },
                { provide: LocalStorageService, useValue: mockLocalStorageService },

            ]
        } );
    } );

    beforeEach( inject( [CampaignTabService, LocalStorageService ],
        ( campaignTabService: CampaignTabService,
          localStorageService: LocalStorageService ) => {
            underTest = new CampaignSearchBaseComponent( campaignTabService, localStorageService );
        } ) );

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
