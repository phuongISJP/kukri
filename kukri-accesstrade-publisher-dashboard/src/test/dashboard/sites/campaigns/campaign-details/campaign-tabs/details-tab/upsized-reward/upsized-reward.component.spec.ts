import {
    UpsizedRewardComponent
} from '../../../../../../../../app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/details-tab';
import { inject, TestBed } from '@angular/core/testing';
import {
    Campaign,
    CampaignService,
    dateRangeLabels,
    FindCampaignDetailsRequest,
    MomentService,
    rewardType,
    SiteService,
    StringService,
    UpsizedReward
} from '../../../../../../../../app';
import { Observable, of, throwError } from 'rxjs';
import { HourlyRewardItem } from '../../../../../../../../app/shared/models/campaigns/hourly-reward.model';

class MockCampaignService {
    detectUpsizedRewards() {
    }

    buildCampaignUpsizedRewardsPath() {
    }

    getHourlyReward(): Observable<any> {
        return new Observable();
    }

    detectHourlyRewards(): any {
    }
}

class MockStringService {
    trimAndLower() {
    }
}

class MockMomentService {
    getMomentStartDateOfThisMonth() {
    }

    getMomentEndDateOfThisMonth() {
    }

    formatDate() {
    }

    defaultDateFormat = 'YYYY-MM-DD';
}

class MockSiteService {
    getCurrentSiteId(): number {
        return 0;
    }
}

describe( 'UpsizedRewardComponent Test', () => {
    let underTest: UpsizedRewardComponent;
    const mockCampaignService = new MockCampaignService();
    const mockStringService = new MockStringService();
    const mockMomentService = new MockMomentService();
    const mockSiteService = new MockSiteService();

    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: StringService, useValue: mockStringService },
                { provide: MomentService, useValue: mockMomentService },
                { provide: SiteService, useValue: mockSiteService }
            ]
        } );
    } );

    beforeEach( inject( [CampaignService, StringService, MomentService, SiteService],
            (
                campaignService: CampaignService,
                stringService: StringService,
                momentService: MomentService,
                siteService: SiteService
            ) => {
                underTest = new UpsizedRewardComponent(
                    campaignService,
                    stringService,
                    momentService,
                    siteService
                );
            }
        )
    );

    it( 'Method ngOnInit SHOULD call initConditions and loadHourlyRewards', () => {
        // given
        spyOn( underTest, 'initConditions' ).and.stub();
        spyOn( underTest, 'loadHourlyRewards' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.initConditions ).toHaveBeenCalled();
        expect( underTest.loadHourlyRewards ).toHaveBeenCalled();
    } );

    it( 'Method initConditions SHOULD initialize conditions with current siteId and campaignId', () => {
        // given
        const mockSiteId = 123;
        const mockCampaignId = 456;
        spyOn( mockSiteService, 'getCurrentSiteId' ).and.returnValue( mockSiteId );
        underTest.campaign = new Campaign( mockCampaignId, 'Test Campaign' );

        // when
        underTest.initConditions();

        // then
        expect( underTest.conditions ).toEqual( new FindCampaignDetailsRequest( mockCampaignId, mockSiteId ) );
    } );

    it( 'Method loadHourlyRewards SHOULD load hourly rewards and set hourlyRewards on success', () => {
        // given
        const mockHourlyRewards = [
            new HourlyRewardItem('cpa', 'Category 1', 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false),
            new HourlyRewardItem('cps', 'Category 2', 200, 180, 'customer2', 180, '2023-01-01', '2023-01-31', false)
        ];
        const mockHourlyRewardResponse = {
            hourlyRewards: mockHourlyRewards
        };
        const mockFilteredHourlyRewards = [
            new HourlyRewardItem('cpa', 'Category 1', 100, 150, 'customer1', 150, '2023-01-01', '2023-01-31', false)
        ];

        underTest.conditions = new FindCampaignDetailsRequest( 456, 123 );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( of( mockHourlyRewardResponse ) );
        spyOn( mockCampaignService, 'detectHourlyRewards' ).and.returnValue( mockFilteredHourlyRewards );

        // when
        underTest.loadHourlyRewards();

        // then
        expect( mockCampaignService.getHourlyReward ).toHaveBeenCalledWith( underTest.conditions );
        expect( mockCampaignService.detectHourlyRewards ).toHaveBeenCalledWith( mockHourlyRewards );
        expect( underTest.hourlyRewards ).toEqual( mockFilteredHourlyRewards );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method loadHourlyRewards SHOULD handle error and fallback to upsizedRewards', () => {
        // given
        const mockCampaign = new Campaign( 456, 'Test Campaign' );
        const mockUpsizedRewards = [
            new UpsizedReward( 'sales', 'Test', 1000, 99, 'type', '2024-10-01', '2024-10-31', false )
        ];

        underTest.campaign = mockCampaign;
        underTest.conditions = new FindCampaignDetailsRequest( 456, 123 );
        spyOn( mockCampaignService, 'getHourlyReward' ).and.returnValue( throwError( 'Error' ) );
        spyOn( mockCampaignService, 'detectUpsizedRewards' ).and.returnValue( mockUpsizedRewards );

        // when
        underTest.loadHourlyRewards();

        // then
        expect( mockCampaignService.getHourlyReward ).toHaveBeenCalledWith( underTest.conditions );
        expect( mockCampaignService.detectUpsizedRewards ).toHaveBeenCalledWith( mockCampaign );
        expect( underTest.upsizedRewards ).toEqual( mockUpsizedRewards );
        expect( underTest.isLoading ).toBeFalsy();
    } );

    it( 'Method getUnit SHOULD return correct value WHEN type is cpaSales', () => {
        // given
        const type = rewardType.cpaSales;

        // when
        const result = underTest.getUnit( type );

        // then
        expect( result ).toEqual( '%' );
    } );

    it( 'Method getUnit SHOULD return correct value WHEN type is not cpaSales', () => {
        // given
        const type = rewardType.cpaFixed;
        underTest.currencyCode = 'IDR';

        // when
        const result = underTest.getUnit( type );

        // then
        expect( result ).toEqual( ' IDR' );
    } );

    it( 'Method generateUpsizedRewardsPath SHOULD return path with lastSixMonthsParam WHEN upsizedRewards is empty', () => {
        // given
        const campaignId = 123;
        const lastSixMonthsParam = 'last_6_months';
        spyOn( mockStringService, 'trimAndLower' ).and.returnValues( 'this_month', lastSixMonthsParam );
        spyOn( mockCampaignService, 'buildCampaignUpsizedRewardsPath' ).and.returnValue( 'path' );
        underTest.upsizedRewards = [];

        // when
        const result = underTest.generateUpsizedRewardsPath( campaignId );

        // then
        expect( result ).toEqual( '/#path' );
        expect( mockStringService.trimAndLower ).toHaveBeenCalledWith( dateRangeLabels.LAST_6_MONTHS );
        expect( mockCampaignService.buildCampaignUpsizedRewardsPath ).toHaveBeenCalledWith( campaignId, lastSixMonthsParam );
    } );

    it( 'Method generateUpsizedRewardsPath SHOULD return path with thisMonthParam WHEN upsizedRewards is not empty', () => {
        // given
        const campaignId = 123;
        const thisMonthParam = 'this_month';
        spyOn( mockStringService, 'trimAndLower' ).and.returnValues( thisMonthParam, 'last_6_months' );
        spyOn( mockCampaignService, 'buildCampaignUpsizedRewardsPath' ).and.returnValue( 'path' );
        underTest.upsizedRewards = [new UpsizedReward(
            'sales',
            'testUpsized',
            10,
            9,
            'customerType',
            '2024-10-01 00:00:00',
            '2024-10-31 23:59:59',
            false )];

        // when
        const result = underTest.generateUpsizedRewardsPath( campaignId );

        // then
        expect( result ).toEqual( '/#path' );
        expect( mockStringService.trimAndLower ).toHaveBeenCalledWith( dateRangeLabels.THIS_MONTH );
        expect( mockCampaignService.buildCampaignUpsizedRewardsPath ).toHaveBeenCalledWith( campaignId, thisMonthParam );
    } );
} );
