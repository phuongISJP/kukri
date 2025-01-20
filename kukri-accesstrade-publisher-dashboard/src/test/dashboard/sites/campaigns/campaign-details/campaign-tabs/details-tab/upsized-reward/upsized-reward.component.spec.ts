import {
    UpsizedRewardComponent
} from '../../../../../../../../app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/details-tab';
import { inject, TestBed } from '@angular/core/testing';
import {
    CampaignService,
    dateRangeLabels,
    rewardType,
    StringService,
    UpsizedReward
} from '../../../../../../../../app';

class MockCampaignService {
    detectUpsizedRewards() {
    }

    buildCampaignUpsizedRewardsPath() {
    }
}

class MockStringService {
    trimAndLower() {
    }
}

describe( 'UpsizedRewardComponent Test', () => {
    let underTest: UpsizedRewardComponent;
    const mockCampaignService = new MockCampaignService();
    const mockStringService = new MockStringService();
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: CampaignService, useValue: mockCampaignService },
                { provide: StringService, useValue: mockStringService }
            ]
        } );
    } );
    beforeEach( inject( [CampaignService, StringService],
            (
                campaignService: CampaignService,
                stringService: StringService
            ) => {
                underTest = new UpsizedRewardComponent( campaignService, stringService );
            }
        )
    );

    it( 'Method ngOnInit SHOULD call correct methods WHEN initials', () => {
        // given
        spyOn( mockCampaignService, 'detectUpsizedRewards' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( mockCampaignService.detectUpsizedRewards ).toHaveBeenCalled();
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
