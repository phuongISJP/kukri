import {
    UpsizedRewardComponent
} from '../../../../../../../../app/dashboard/sites/campaigns/campaigns-details/campaign-tabs/details-tab';
import { inject, TestBed } from '@angular/core/testing';
import { Campaign, Reward, rewardType } from '../../../../../../../../app';

describe( 'UpsizedRewardComponent Test', () => {
    let underTest: UpsizedRewardComponent;
    beforeEach( () => {
        TestBed.configureTestingModule( {
            providers: []
        } );
    } );
    beforeEach( inject( [],
            () => {
                underTest = new UpsizedRewardComponent();
            }
        )
    );

    it( 'Method ngOnInit SHOULD call correct methods WHEN initials', () => {
        // given
        spyOn( underTest, 'detectUpsizedRewards' ).and.stub();

        // when
        underTest.ngOnInit();

        // then
        expect( underTest.detectUpsizedRewards ).toHaveBeenCalled();
    } );

    it( 'Method detectUpsizedRewards SHOULD set upsizedRewards WHEN campaign has defaultRewards', () => {
        // given
        underTest.upsizedRewards = [];
        const campaign = new Campaign(
            1111,
            'campaign',
        );

        campaign.defaultRewards = [
            new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                true, null, null ),
            new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                false, true, null, null )
        ];
        campaign.categoryRewards = [];
        underTest.campaign = campaign;

        // when
        underTest.detectUpsizedRewards( campaign );

        // then
        expect( underTest.upsizedRewards ).toEqual( campaign.defaultRewards );
    } );

    it( 'Method detectUpsizedRewards SHOULD set upsizedRewards WHEN campaign has categoryRewards', () => {
        // given
        underTest.upsizedRewards = [];
        const campaign = new Campaign(
            1111,
            'campaign',
        );

        campaign.defaultRewards = [];
        campaign.categoryRewards = [
            {
                maxReward: new Reward(
                    'rw1', rewardType.cpaSales, 'type', 1, null,
                    '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                    true, null, null
                ),
                allCategoryRewards: [
                    new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                        true, null, null ),
                    new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                        false, true, null, null )
                ]
            }
        ];
        underTest.campaign = campaign;

        // when
        underTest.detectUpsizedRewards( campaign );

        // then
        expect( underTest.upsizedRewards ).toEqual( campaign.categoryRewards[0].allCategoryRewards );
    } );

    it( 'Method detectUpsizedRewards SHOULD set upsizedRewards WHEN campaign has defaultRewards and categoryRewards', () => {
        // given
        underTest.upsizedRewards = [];
        const campaign = new Campaign(
            1111,
            'campaign',
        );
        campaign.categoryRewards = [
            {
                maxReward: new Reward(
                    'rw1', rewardType.cpaSales, 'type', 1, null,
                    '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                    true, null, null
                ),
                allCategoryRewards: [
                    new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                        true, null, null ),
                    new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                        '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                        false, true, null, null )
                ]
            }
        ];
        campaign.defaultRewards = [
            new Reward( 'rw1', rewardType.cpaSales, 'type', 1, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59', false,
                true, null, null ),
            new Reward( 'rw2', rewardType.cpaSales, 'type', 2, null,
                '2024-05-01 00:00:00', '2024-05-31 23:59:59',
                false, true, null, null )
        ];
        underTest.campaign = campaign;

        // when
        underTest.detectUpsizedRewards( campaign );

        // then
        expect( underTest.upsizedRewards ).toEqual( campaign.defaultRewards.concat( campaign.categoryRewards[0].allCategoryRewards ) );
    } );

    it( 'Method detectUpsizedRewards SHOULD set upsizedRewards WHEN value has no defaultRewards and categoryRewards', () => {
        // given
        underTest.upsizedRewards = [];
        const campaign = new Campaign(
            1111,
            'campaign',
        );

        campaign.defaultRewards = [];
        campaign.categoryRewards = [];
        underTest.campaign = campaign;

        // when
        underTest.detectUpsizedRewards( campaign );

        // then
        expect( underTest.upsizedRewards ).toEqual( [] );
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
} );
