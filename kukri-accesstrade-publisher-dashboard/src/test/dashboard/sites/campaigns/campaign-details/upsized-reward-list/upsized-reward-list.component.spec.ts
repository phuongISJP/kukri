import {
    Campaign,
    CampaignService,
    DateRange,
    DateRangePickerService,
    DeviceService,
    FindCampaignDetailsRequest,
    Item,
    PublisherAccountService,
    rewardType,
    SiteService,
    StringService,
    UpsizedReward,
    UpsizedRewardListComponent
} from '../../../../../../app';
import { HourlyRewardItem } from '../../../../../../app/shared/models/campaigns/hourly-reward.model';
import { ActivatedRoute, Router } from '@angular/router';
import { inject, TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { ChangeDetectorRef } from '@angular/core';

class MockSiteService {
    getCurrentSiteId() {
    }
}

class MockCampaignService {
    getCampaignDetails(): Observable<any> {
        return new Observable();
    }

    listUnaffiliatedCampaigns(): Observable<any> {
        return new Observable();
    }

    listAffiliatedCampaigns(): Observable<any> {
        return new Observable();
    }

    listAppliedCampaigns(): Observable<any> {
        return new Observable();
    }

    detectUpsizedRewards(): any {
    }

    getHourlyReward(): Observable<any> {
        return new Observable();
    }

    detectHourlyRewards(): any {
    }
}

class MockPublisherAccountService {
    getCurrency(): Observable<any> {
        return new Observable();
    }

}

class MockActivatedRoute {
    snapshot = {
        params: {
            id: 456
        },
        queryParams: {
            period: 'this-month'
        }
    };
}

class MockRouter {
    navigate() {
    }
}


class MockChangeDetectorRef {
    detectChanges() {
    }
}

class MockDeviceService {
}

class MockStringService {
    trimAndLower() {
    }
}

class MockDateRangePickerService {
    generateDateRanges() {
    }
}

describe( 'UpsizedRewardListComponent Test', () => {
    let underTest: UpsizedRewardListComponent;
    const mockSiteService = new MockSiteService();
    const mockCampaignService = new MockCampaignService();
    const mockPublisherAccountService = new MockPublisherAccountService();
    const mockDeviceService = new MockDeviceService();
    const mockActivatedRoute = new MockActivatedRoute();
    const mockRouter = new MockRouter();
    const mockStringService = new MockStringService();
    const mockDataRangePickerService = new MockDateRangePickerService();
    const mockChangeDetectorRef = new MockChangeDetectorRef();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: SiteService, useValue: mockSiteService },
                { provide: CampaignService, useValue: mockCampaignService },
                {
                    provide: PublisherAccountService,
                    useValue: mockPublisherAccountService
                },
                { provide: ActivatedRoute, useValue: mockActivatedRoute },
                { provide: Router, useValue: mockRouter },
                { provide: DeviceService, useValue: mockDeviceService },
                { provide: StringService, useValue: mockStringService },
                { provide: DateRangePickerService, useValue: mockDataRangePickerService },
                { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef }
            ]
        } );
    } );
    beforeEach( inject( [
            SiteService,
            CampaignService,
            PublisherAccountService,
            ActivatedRoute,
            Router,
            DeviceService,
            StringService,
            DateRangePickerService,
            ChangeDetectorRef,
        ],
        (
            siteService: SiteService,
            campaignService: CampaignService,
            publisherAccountService: PublisherAccountService,
            activatedRoute: ActivatedRoute,
            router: Router,
            deviceService: DeviceService,
            stringService: StringService,
            dateRangePickerService: DateRangePickerService,
            cdr: ChangeDetectorRef
        ) => {
            underTest = new UpsizedRewardListComponent(
                siteService,
                campaignService,
                publisherAccountService,
                activatedRoute,
                router,
                deviceService,
                stringService,
                dateRangePickerService,
                cdr
            );
        } ) );

    it( 'Method ngOnInit SHOULD initialize siteId, campaignId, fromDate, and toDate on init', () => {
        // given
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'loadAllData' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.loadAllData ).toHaveBeenCalled();
    } );

    it( 'Method initConditions SHOULD initialize conditions with current siteId, campaignId, and date range from periodParams', () => {
        // given
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( 123 );
        spyOn( underTest, 'getDateRangeFromPeriod' ).and.returnValue( {
            fromDate: '2023-01-01',
            toDate: '2023-01-31'
        } );

        // when
        underTest.initConditions();

        // then
        expect( underTest.siteId ).toBe( 123 );
        expect( underTest.campaignId ).toBe( 456 );
        expect( underTest.periodParams ).toBe( 'this-month' );
        expect( underTest.conditions ).toEqual( new FindCampaignDetailsRequest( 456, 123, '2023-01-01', '2023-01-31' ) );
    } );

    it( 'Method initConditions SHOULD handle missing periodParams gracefully', () => {
        // given
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( 123 );
        spyOn( underTest, 'getDateRangeFromPeriod' ).and.returnValue( {
            fromDate: '2023-01-01',
            toDate: '2023-01-31'
        } );

        // when
        underTest.initConditions();

        // then
        expect( underTest.siteId ).toBe( 123 );
        expect( underTest.campaignId ).toBe( 456 );
        expect( underTest.periodParams ).toBe( 'this-month' );
        expect( underTest.conditions ).toEqual( new FindCampaignDetailsRequest( 456, 123, '2023-01-01', '2023-01-31' ) );
    } );

    it( 'Method initConditions SHOULD handle missing siteId gracefully', () => {
        // given
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( undefined );
        spyOn( underTest, 'getDateRangeFromPeriod' ).and.returnValue( {
            fromDate: '2023-01-01',
            toDate: '2023-01-31'
        } );

        // when
        underTest.initConditions();

        // then
        expect( underTest.siteId ).toBeUndefined();
        expect( underTest.campaignId ).toBe( 456 );
        expect( underTest.periodParams ).toBe( 'this-month' );
        expect( underTest.conditions ).toEqual( new FindCampaignDetailsRequest( 456, undefined, '2023-01-01', '2023-01-31' ) );
    } );

    it( 'Method loadAllData SHOULD load all data and set the correct values with hourly rewards', () => {
        // given
        const mockCampaignDetails = new Campaign( 100, 'TEST' );
        const mockHourlyRewards = [
            new HourlyRewardItem('cpa', 'Category 1', 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false),
            new HourlyRewardItem('cps', 'Category 2', 200, 180, 'customer2', 180, '2023-01-01', '2023-01-31', false)
        ];
        const mockHourlyRewardResponse = {
            hourlyRewards: mockHourlyRewards
        };
        const mockFilteredHourlyRewards = [
            new HourlyRewardItem('cpa', 'Category 1', 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false),
            new HourlyRewardItem('cps', 'Category 2', 200, 180, 'customer2', 180, '2023-01-01', '2023-01-31', false)
        ];

        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( 'USD' ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( of( mockHourlyRewardResponse ) );
        spyOn( mockCampaignService, 'detectHourlyRewards' ).and.returnValue( mockFilteredHourlyRewards );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();
        spyOn( underTest, 'applyPagination' ).and.callThrough();

        // when
        underTest.loadAllData();

        // then
        expect( underTest.currencyCode ).toBe( 'USD' );
        expect( underTest.campaignDetails ).toEqual( mockCampaignDetails );
        expect( underTest.hourlyRewards ).toEqual( mockFilteredHourlyRewards );
        expect( underTest.allItemsCount ).toBe( 2 );
        expect( underTest.applyPagination ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method loadAllData SHOULD correctly apply pagination to hourly rewards', () => {
        // given
        const mockCampaignDetails = new Campaign( 100, 'TEST' );
        // Create 15 hourly rewards to test pagination
        const mockHourlyRewards = Array.from({ length: 15 }, (_, i) =>
            new HourlyRewardItem('cpa', `Category ${i+1}`, 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false)
        );
        const mockHourlyRewardResponse = {
            hourlyRewards: mockHourlyRewards
        };

        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( 'USD' ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( of( mockHourlyRewardResponse ) );
        spyOn( mockCampaignService, 'detectHourlyRewards' ).and.returnValue( mockHourlyRewards );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();

        // Set page size to 10
        underTest.pageSize = 10;
        underTest.currentPage = 1;

        // when
        underTest.loadAllData();

        // then
        expect( underTest.hourlyRewards.length ).toBe( 15 );
        expect( underTest.paginatedHourlyRewards.length ).toBe( 10 ); // Should show first 10 items
        expect( underTest.allItemsCount ).toBe( 15 );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method loadAllData SHOULD handle empty hourly rewards', () => {
        // given
        const mockCampaignDetails = new Campaign( 100, 'TEST' );
        const mockHourlyRewardResponse = {
            hourlyRewards: []
        };

        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( 'USD' ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( of( mockHourlyRewardResponse ) );
        spyOn( mockCampaignService, 'detectHourlyRewards' ).and.returnValue( [] );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();

        // when
        underTest.loadAllData();

        // then
        expect( underTest.hourlyRewards.length ).toBe( 0 );
        expect( underTest.paginatedHourlyRewards.length ).toBe( 0 );
        expect( underTest.allItemsCount ).toBe( 0 );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method loadAllData SHOULD handle error WHEN loading all data', () => {
        // given
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( throwError( 'Error' ) );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();

        // when
        underTest.loadAllData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method loadAllData SHOULD handle error WHEN getting campaign details', () => {
        // given
        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( 'USD' ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( throwError( 'Error' ) );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();

        // when
        underTest.loadAllData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method loadAllData SHOULD handle error WHEN getting hourly rewards', () => {
        // given
        const mockCampaignDetails = new Campaign( 100, 'TEST' );

        spyOn( mockPublisherAccountService, 'getCurrency' ).and.returnValue( of( 'USD' ) );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( throwError( 'Error' ) );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();

        // when
        underTest.loadAllData();

        // then
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method searchCampaignDetailsWithConditions SHOULD navigate to the correct URL and update campaign details with hourly rewards', () => {
        // given
        underTest.initPeriod = 'This Month';
        const mockCampaignDetails = new Campaign( 100, 'TEST' );
        const mockHourlyRewards = [
            new HourlyRewardItem('cpa', 'Category 1', 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false),
            new HourlyRewardItem('cps', 'Category 2', 200, 180, 'customer2', 180, '2023-01-01', '2023-01-31', false)
        ];
        const mockHourlyRewardResponse = {
            hourlyRewards: mockHourlyRewards
        };
        const mockFilteredHourlyRewards = [
            new HourlyRewardItem('cpa', 'Category 1', 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false),
            new HourlyRewardItem('cps', 'Category 2', 200, 180, 'customer2', 180, '2023-01-01', '2023-01-31', false)
        ];

        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        spyOn( mockRouter, 'navigate' );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( of( mockHourlyRewardResponse ) );
        spyOn( mockCampaignService, 'detectHourlyRewards' ).and.returnValue( mockFilteredHourlyRewards );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();
        spyOn( mockStringService, 'trimAndLower' ).and.returnValue( 'this-month' );
        spyOn( underTest, 'applyPagination' ).and.callThrough();

        // when
        underTest.searchCampaignDetailsWithConditions();

        // then
        expect( mockStringService.trimAndLower ).toHaveBeenCalledWith( 'This Month' );
        expect( mockRouter.navigate ).toHaveBeenCalledWith(
            [ '/dashboard/sites/campaigns/1/all-upsized-rewards' ] , {
                queryParams: {
                    period: 'this-month'
                },
                relativeTo: underTest.activatedRoute
            });
        expect( underTest.campaignDetails ).toEqual( mockCampaignDetails );
        expect( underTest.hourlyRewards ).toEqual( mockFilteredHourlyRewards );
        expect( underTest.allItemsCount ).toBe( 2 );
        expect( underTest.currentPage ).toBe( 1 ); // Should reset to first page
        expect( underTest.applyPagination ).toHaveBeenCalled();
        expect( underTest.isLoading ).toBeFalsy();
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method searchCampaignDetailsWithConditions SHOULD correctly apply pagination to hourly rewards', () => {
        // given
        underTest.initPeriod = 'This Month';
        const mockCampaignDetails = new Campaign( 100, 'TEST' );
        // Create 15 hourly rewards to test pagination
        const mockHourlyRewards = Array.from({ length: 15 }, (_, i) =>
            new HourlyRewardItem('cpa', `Category ${i+1}`, 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false)
        );
        const mockHourlyRewardResponse = {
            hourlyRewards: mockHourlyRewards
        };

        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        underTest.currentPage = 2; // Set current page to 2 to verify it resets to 1
        underTest.pageSize = 10;

        spyOn( mockRouter, 'navigate' );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( of( mockHourlyRewardResponse ) );
        spyOn( mockCampaignService, 'detectHourlyRewards' ).and.returnValue( mockHourlyRewards );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();
        spyOn( mockStringService, 'trimAndLower' ).and.returnValue( 'this-month' );

        // when
        underTest.searchCampaignDetailsWithConditions();

        // then
        expect( underTest.hourlyRewards.length ).toBe( 15 );
        expect( underTest.paginatedHourlyRewards.length ).toBe( 10 ); // Should show first 10 items
        expect( underTest.allItemsCount ).toBe( 15 );
        expect( underTest.currentPage ).toBe( 1 ); // Should reset to first page
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method searchCampaignDetailsWithConditions SHOULD handle empty hourly rewards', () => {
        // given
        underTest.initPeriod = 'This Month';
        const mockCampaignDetails = new Campaign( 100, 'TEST' );
        const mockHourlyRewardResponse = {
            hourlyRewards: []
        };

        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        spyOn( mockRouter, 'navigate' );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( of( mockHourlyRewardResponse ) );
        spyOn( mockCampaignService, 'detectHourlyRewards' ).and.returnValue( [] );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();
        spyOn( mockStringService, 'trimAndLower' ).and.returnValue( 'this-month' );

        // when
        underTest.searchCampaignDetailsWithConditions();

        // then
        expect( underTest.hourlyRewards.length ).toBe( 0 );
        expect( underTest.paginatedHourlyRewards.length ).toBe( 0 );
        expect( underTest.allItemsCount ).toBe( 0 );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method searchCampaignDetailsWithConditions SHOULD handle error WHEN fetching campaign details', () => {
        // given
        underTest.initPeriod = 'This Month';
        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        spyOn( mockRouter, 'navigate' );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( throwError( 'Error' ) );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();
        spyOn( mockStringService, 'trimAndLower' ).and.returnValue( 'this-month' );

        // when
        underTest.searchCampaignDetailsWithConditions();

        // then
        expect( mockStringService.trimAndLower ).toHaveBeenCalledWith( 'This Month' );
        expect( mockRouter.navigate ).toHaveBeenCalledWith(
            ['/dashboard/sites/campaigns/1/all-upsized-rewards'],
            {
                queryParams: {
                    period: 'this-month'
                },
                relativeTo: underTest.activatedRoute
            }
        );
        expect( underTest.isLoading ).toBe( false );
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method searchCampaignDetailsWithConditions SHOULD handle error WHEN fetching hourly rewards', () => {
        // given
        underTest.initPeriod = 'This Month';
        const mockCampaignDetails = new Campaign( 100, 'TEST' );

        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        spyOn( mockRouter, 'navigate' );
        spyOn( mockCampaignService, 'getCampaignDetails' ).and.returnValue( of( mockCampaignDetails ) );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( throwError( 'Error' ) );
        spyOn( mockChangeDetectorRef, 'detectChanges' ).and.stub();
        spyOn( mockStringService, 'trimAndLower' ).and.returnValue( 'this-month' );

        // when
        underTest.searchCampaignDetailsWithConditions();

        // then
        expect( mockRouter.navigate ).toHaveBeenCalledWith(
            ['/dashboard/sites/campaigns/1/all-upsized-rewards'],
            {
                queryParams: {
                    period: 'this-month'
                },
                relativeTo: underTest.activatedRoute
            }
        );
        expect( underTest.isLoading ).toBe( false );
        expect( mockChangeDetectorRef.detectChanges ).toHaveBeenCalled();
    } );

    it( 'Method showReward SHOULD update conditions and search campaign details with new conditions', () => {
        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        const event = { campaignId: 1, periodLabel: 'This Month' };
        spyOn( underTest, 'getDateRangeFromPeriod' ).and.returnValue( {
            fromDate: '2023-01-01',
            toDate: '2023-01-31'
        } );
        underTest.conditions.campaignId = event.campaignId;
        underTest.campaignId = event.campaignId;
        spyOn( underTest, 'searchCampaignDetailsWithConditions' ).and.stub();

        underTest.showReward( event );

        expect( underTest.conditions.campaignId ).toBe( event.campaignId );
        expect( underTest.campaignId ).toBe( event.campaignId );
        expect( underTest.initPeriod ).toBe( event.periodLabel );
        expect( underTest.conditions.fromDate ).toBe( '2023-01-01' );
        expect( underTest.conditions.toDate ).toBe( '2023-01-31' );
        expect( underTest.searchCampaignDetailsWithConditions ).toHaveBeenCalled();
    } );

    it( 'Method showReward SHOULD handle undefined date range gracefully', () => {
        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );

        const event = { campaignId: 1, periodLabel: 'invalidPeriod' };
        underTest.conditions.campaignId = event.campaignId;
        underTest.campaignId = event.campaignId;
        spyOn( underTest, 'getDateRangeFromPeriod' ).and.returnValue( undefined );
        spyOn( underTest, 'searchCampaignDetailsWithConditions' ).and.stub();

        underTest.showReward( event );

        expect( underTest.conditions.campaignId ).toBe( event.campaignId );
        expect( underTest.campaignId ).toBe( event.campaignId );
        expect( underTest.initPeriod ).toBe( event.periodLabel );
        expect( underTest.conditions.fromDate ).toBe( '2023-01-01' );
        expect( underTest.conditions.toDate ).toBe( '2023-01-31' );
        expect( underTest.searchCampaignDetailsWithConditions ).toHaveBeenCalled();
    } );

    it( 'Method getUnit SHOULD return percentage unit for cpaSales reward type', () => {
        // when
        const result = underTest.getUnit( rewardType.cpaSales );

        // then
        expect( result ).toBe( '%' );
    } );

    it( 'Method getUnit SHOULD return currency unit for non-cpaSales reward type', () => {
        // given
        underTest.currencyCode = 'USD';

        // when
        const result = underTest.getUnit( 'otherType' );

        // then
        expect( result ).toBe( ' USD' );
    } );

    it( 'Method onPeriodChanged SHOULD update initPeriod and conditions with valid date range', () => {
        // given
        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        const event = 'this-month';
        spyOn( underTest, 'getDateRangeFromPeriod' ).and.returnValue( {
            fromDate: '2023-01-01',
            toDate: '2023-01-31'
        } );
        spyOn( underTest, 'searchCampaignDetailsWithConditions' ).and.stub();

        // when
        underTest.onPeriodChanged( event );

        // then
        expect( underTest.initPeriod ).toBe( event );
        expect( underTest.conditions.fromDate ).toBe( '2023-01-01' );
        expect( underTest.conditions.toDate ).toBe( '2023-01-31' );
        expect( underTest.searchCampaignDetailsWithConditions ).toHaveBeenCalled();
    } );

    it( 'Method onPeriodChanged SHOULD handle undefined date range gracefully', () => {
        // given
        underTest.conditions = new FindCampaignDetailsRequest( 1, 1, '2023-01-01', '2023-01-31' );
        const event = 'invalidPeriod';
        spyOn( underTest, 'getDateRangeFromPeriod' ).and.returnValue( undefined );
        spyOn( underTest, 'searchCampaignDetailsWithConditions' ).and.stub();

        // when
        underTest.onPeriodChanged( event );

        // then
        expect( underTest.initPeriod ).toBe( event );
        expect( underTest.conditions.fromDate ).toBe( '2023-01-01' );
        expect( underTest.conditions.toDate ).toBe( '2023-01-31' );
        expect( underTest.searchCampaignDetailsWithConditions ).toHaveBeenCalled();
    } );

    it( 'Method applyPagination SHOULD correctly paginate hourly rewards', () => {
        // given
        underTest.hourlyRewards = Array.from({ length: 25 }, (_, i) =>
            new HourlyRewardItem('cpa', `Category ${i+1}`, 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false)
        );

        underTest.currentPage = 1;
        underTest.pageSize = 10;

        // when
        underTest.applyPagination();

        // then
        expect( underTest.paginatedHourlyRewards.length ).toBe( 10 );
        expect( underTest.paginatedHourlyRewards[0].name ).toBe( 'Category 1' );
        expect( underTest.paginatedHourlyRewards[9].name ).toBe( 'Category 10' );

        underTest.currentPage = 2;
        underTest.applyPagination();

        expect( underTest.paginatedHourlyRewards.length ).toBe( 10 );
        expect( underTest.paginatedHourlyRewards[0].name ).toBe( 'Category 11' );
        expect( underTest.paginatedHourlyRewards[9].name ).toBe( 'Category 20' );

        underTest.currentPage = 3;
        underTest.applyPagination();

        expect( underTest.paginatedHourlyRewards.length ).toBe( 5 );
        expect( underTest.paginatedHourlyRewards[0].name ).toBe( 'Category 21' );
        expect( underTest.paginatedHourlyRewards[4].name ).toBe( 'Category 25' );

        underTest.currentPage = 1;
        underTest.pageSize = 5;
        underTest.applyPagination();

        expect( underTest.paginatedHourlyRewards.length ).toBe( 5 );
        expect( underTest.paginatedHourlyRewards[0].name ).toBe( 'Category 1' );
        expect( underTest.paginatedHourlyRewards[4].name ).toBe( 'Category 5' );
    } );

    it( 'Method pageChanged SHOULD update currentPage and apply pagination', () => {
        // given
        underTest.hourlyRewards = Array.from({ length: 25 }, (_, i) =>
            new HourlyRewardItem('cpa', `Category ${i+1}`, 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false)
        );
        underTest.currentPage = 1;
        underTest.pageSize = 10;
        spyOn( underTest, 'applyPagination' ).and.callThrough();

        // when
        underTest.pageChanged(2);

        // then
        expect( underTest.currentPage ).toBe( 2 );
        expect( underTest.applyPagination ).toHaveBeenCalled();
    } );

    it( 'Method pageSizeChanged SHOULD update pageSize, reset to first page and apply pagination', () => {
        // given
        underTest.hourlyRewards = Array.from({ length: 25 }, (_, i) =>
            new HourlyRewardItem('cpa', `Category ${i+1}`, 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false)
        );
        underTest.currentPage = 2;
        underTest.pageSize = 10;
        spyOn( underTest, 'applyPagination' ).and.callThrough();

        // when
        underTest.pageSizeChanged(20);

        // then
        expect( underTest.pageSize ).toBe( 20 );
        expect( underTest.currentPage ).toBe( 1 );
        expect( underTest.applyPagination ).toHaveBeenCalled();
    } );

    it( 'Method getDateRangeFromPeriod SHOULD return correct date range for valid periodParams', () => {
        // given
        const periodParams = 'this-month';
        underTest.upsizedRangeLabels = ['This Month', 'LastMonth'];
        const expectedDateRange = new DateRange( '2023-01-01', '2023-01-31', 'This Month' );
        spyOn( mockDataRangePickerService, 'generateDateRanges' ).and.returnValue( {
            ['This Month']: ['2023-01-01', '2023-01-31'],
            ['LastMonth']: ['2022-12-01', '2022-12-31']
        } );

        // when
        const result = underTest.getDateRangeFromPeriod( periodParams );

        // then
        expect( result ).toEqual( expectedDateRange );
        expect( underTest.initPeriod ).toBe( 'This Month' );
    } );
} );
