import { inject, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material';
import {
    CampaignService,
    DeviceService,
    Item,
    LocalStorageService,
    PublisherAccountService,
    SiteService,
    UpsizedRewardSearchComponent,
    UpsizedRewardSearchMobileDialogComponent
} from '../../../../../../../app';
import { of } from 'rxjs';

class MockMatDialog {
    open() {
    }
}

class MockLocalizationService {
    localize() {
    }
}

class MockLocalStorageService {
}

class MockPublisherAccountService {
}

class MockCampaignService {
}

class MockSiteService {
}

class MockDeviceService {
}

describe( 'UpsizedRewardSearchComponent Test', () => {
    let underTest: UpsizedRewardSearchComponent;
    const mockLocalStorageService = new MockLocalStorageService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockCampaignService = new MockCampaignService();
    const mockSiteService = new MockSiteService();
    const mockDeviceService = new MockDeviceService();
    const mockLocalizationService = new MockLocalizationService();
    const mockDialog = new MockMatDialog();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalStorageService, useValue: mockLocalStorageService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: SiteService, useValue: mockSiteService },
                { provide: DeviceService, useValue: mockDeviceService },
                { provide: MatDialog, useValue: mockDialog },
            ]
        } );
    } );
    beforeEach( inject( [
            LocalStorageService,
            PublisherAccountService,
            CampaignService,
            SiteService,
            DeviceService,
            MatDialog],
        (
            localStorageService: LocalStorageService,
            publisherAccountService: PublisherAccountService,
            campaignService: CampaignService,
            siteService: SiteService,
            deviceService: DeviceService,
            dialog: MatDialog,
        ) => {
            underTest = new UpsizedRewardSearchComponent(
                localStorageService,
                publisherAccountService,
                campaignService,
                siteService,
                deviceService,
                dialog,
            );
        } ) );
    it( 'Method ngOnInit SHOULD initialize searchedCampaigns with campaignsForSelector', () => {
        // given
        underTest.campaignsForSelector = [new Item( 'Campaign 1', 1 ), new Item( 'Campaign 2', 2 )];

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.searchedCampaigns ).toEqual( underTest.campaignsForSelector );
    } );

    it( 'Method ngOnInit SHOULD set initPeriod to the first range label', () => {
        // given
        underTest.rangeLabels = ['This Month', 'Last Month'];

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initPeriod ).toBe( 'This Month' );
    } );

    it( 'Method ngOnInit SHOULD set selectedCampaign based on campaignId', () => {
        // given
        underTest.campaignId = 1;
        underTest.campaignsForSelector = [new Item( 'Campaign 1', 1 ), new Item( 'Campaign 2', 2 )];

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.selectedCampaign ).toEqual( new Item( 'Campaign 1', 1 ) );
    } );

    it( 'Method ngOnInit SHOULD set selectedCampaign to undefined if campaignId does not match any campaign', () => {
        // given
        underTest.campaignId = 3;
        underTest.campaignsForSelector = [new Item( 'Campaign 1', 1 ), new Item( 'Campaign 2', 2 )];

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.selectedCampaign ).toBeUndefined();
    } );

    it( 'Method openUpsizedRewardSearchMobileDialog SHOULD open dialog with correct config', () => {
        // given
        underTest.campaignsForSelector = [new Item( 'Campaign 1', 1 ), new Item( 'Campaign 2', 2 )];
        underTest.selectedCampaign = new Item( 'Campaign 1', 1 );
        underTest.initPeriod = 'This Month';
        const dialogConfig = {
            data: {
                campaigns: underTest.campaignsForSelector,
                selectedCampaign: underTest.selectedCampaign,
                initPeriod: underTest.initPeriod,
            },
            width: '100%',
            height: '100%',
            maxWidth: '100%',
            maxHeight: '100%',
        };
        spyOn( mockDialog, 'open' ).and.returnValue( { afterClosed: () => of( null ) } );

        // when
        underTest.openUpsizedRewardSearchMobileDialog();

        // then
        expect( mockDialog.open ).toHaveBeenCalledWith( UpsizedRewardSearchMobileDialogComponent, dialogConfig );
    } );

    it( 'Method openUpsizedRewardSearchMobileDialog SHOULD update selectedCampaign and initPeriod WHEN data returned from dialog', () => {
        // given
        const dialogData = {
            selectedCampaign: new Item( 'Campaign 100', 100 ),
            initPeriod: 'This Month'
        };
        underTest.selectedCampaign = new Item( 'Campaign 1', 1 );
        spyOn( mockDialog, 'open' ).and.returnValue( { afterClosed: () => of( dialogData ) } );
        spyOn( underTest, 'search' ).and.stub();

        // when
        underTest.openUpsizedRewardSearchMobileDialog();

        // then
        expect( underTest.selectedCampaign ).toEqual( dialogData.selectedCampaign );
        expect( underTest.initPeriod ).toBe( dialogData.initPeriod );
        expect( underTest.search ).toHaveBeenCalled();
    } );

    it( 'Method openUpsizedRewardSearchMobileDialog SHOULD not update selectedCampaign and initPeriod WHEN no data returned from dialog', () => {
        // given
        underTest.selectedCampaign = new Item( 'Campaign 1', 1 );
        const dialogData = null;
        spyOn( mockDialog, 'open' ).and.returnValue( { afterClosed: () => of( dialogData ) } );
        spyOn( underTest, 'search' ).and.stub();

        // when
        underTest.openUpsizedRewardSearchMobileDialog();

        // then
        expect( underTest.selectedCampaign ).toEqual( new Item( 'Campaign 1', 1 ) );
        expect( underTest.initPeriod ).toBeUndefined();
        expect( underTest.search ).not.toHaveBeenCalled();
    } );

    it( 'Method searchCampaign SHOULD set searchedCampaigns to all campaigns WHEN keyword is empty', () => {
        // given
        underTest.keyword = '';
        underTest.campaignsForSelector = [new Item( 'Campaign 1', 1 ), new Item( 'Campaign 2', 2 )];

        // when
        underTest.searchCampaign();

        // then
        expect( underTest.searchedCampaigns ).toEqual( underTest.campaignsForSelector );
    } );

    it( 'Method searchCampaign SHOULD filter searchedCampaigns based on keyword', () => {
        // given
        underTest.keyword = 'Campaign 1';
        underTest.campaignsForSelector = [new Item( 'Campaign 1', 1 ), new Item( 'Campaign 2', 2 )];

        // when
        underTest.searchCampaign();

        // then
        expect( underTest.searchedCampaigns ).toEqual( [new Item( 'Campaign 1', 1 )] );
    } );

    it( 'Method searchCampaign SHOULD handle case insensitive keyword search', () => {
        // given
        underTest.keyword = 'campaign 1';
        underTest.campaignsForSelector = [new Item( 'Campaign 1', 1 ), new Item( 'Campaign 2', 2 )];

        // when
        underTest.searchCampaign();

        // then
        expect( underTest.searchedCampaigns ).toEqual( [new Item( 'Campaign 1', 1 )] );
    } );

    it( 'Method searchCampaign SHOULD return empty array if no campaigns match the keyword', () => {
        // given
        underTest.keyword = 'Nonexistent Campaign';
        underTest.campaignsForSelector = [new Item( '1', 'Campaign 1' ), new Item( '2', 'Campaign 2' )];

        // when
        underTest.searchCampaign();

        // then
        expect( underTest.searchedCampaigns ).toEqual( [] );
    } );

    it('Method searchCampaign SHOULD set dropdownPosition to bottom WHEN searchedCampaigns length is less than 4', () => {
        // given
        underTest.keyword = 'Campaign 1';
        underTest.campaignsForSelector = [new Item('Campaign 1', 1)];

        // when
        underTest.searchCampaign();

        // then
        expect(underTest.dropdownPosition).toBe('bottom');
    });

    it('Method searchCampaign SHOULD set dropdownPosition to top WHEN searchedCampaigns length is 4 or more', () => {
        // given
        underTest.keyword = 'Campaign';
        underTest.campaignsForSelector = [
            new Item('Campaign 1', 1),
            new Item('Campaign 2', 2),
            new Item('Campaign 3', 3),
            new Item('Campaign 4', 4)
        ];

        // when
        underTest.searchCampaign();

        // then
        expect(underTest.dropdownPosition).toBe('top');
    });

    it( 'Method onClearKeyword SHOULD clear keyword and selected campaign, and update placeholder', () => {
        // given
        spyOn( mockLocalizationService, 'localize' ).and.returnValue( 'Campaign Name' );
        spyOn( underTest, 'searchCampaign' ).and.stub();

        // when
        underTest.onClearKeyword();

        // then
        expect( underTest.keyword ).toBe( '' );
        expect( underTest.selectedCampaign ).toBeNull();
        expect( underTest.searchCampaign ).toHaveBeenCalled();
    } );

    it( 'Method search SHOULD emit correct payload WHEN called', () => {
        // given
        underTest.selectedCampaign = new Item( 'Campaign 1', 1 );
        underTest.initPeriod = 'This Month';
        spyOn( underTest, 'onClearKeyword' ).and.stub();
        spyOn( underTest.showRewards, 'emit' ).and.stub();

        // when
        underTest.search();

        // then
        expect( underTest.onClearKeyword ).toHaveBeenCalled();
        expect( underTest.showRewards.emit ).toHaveBeenCalledWith( {
            campaignId: 1,
            periodLabel: 'This Month'
        } );
    } );

    it( 'Method campaignChange SHOULD update selectedCampaign WHEN called with valid event', () => {
        // given
        const event = new Item( 'Campaign 1', 1 );

        // when
        underTest.campaignChange( event );

        // then
        expect( underTest.selectedCampaign ).toEqual( event );
    } );

    it( 'Method campaignChange SHOULD set selectedCampaign to null WHEN called with null event', () => {
        // when
        underTest.campaignChange( null );

        // then
        expect( underTest.selectedCampaign ).toBeNull();
    } );

    it( 'Method onPeriodChanged SHOULD update initPeriod WHEN called with valid event', () => {
        // given
        const event = 'This Month';

        // when
        underTest.onPeriodChanged( event );

        // then
        expect( underTest.initPeriod ).toBe( event );
    } );
} );
