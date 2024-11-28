import { Reward, rewardType } from 'src/app';
import { RewardsPipe } from '../../../../app';

describe( 'RewardsPipe', () => {

    const underTest: RewardsPipe = new RewardsPipe();
    const merchantCurrencyCode: string = 'USD';
    const publisherCurrencyCode: string = 'IDR';
    const customerTypeLabel: string = 'type';
    const maxRewardLabel: string = 'Max reward';

    it( 'Method transform SHOULD return zero WHEN given Rewards is undefined', () => {
        // given 
        const rewards: Reward[] = undefined;
        const expected = '';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameRewardAmount is true', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 10, 0, null, rewardType.cpaSales, null, null,  true )];
        const expected = '<li>name : 10%</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameRewardAmount is false', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 10, 110, null, rewardType.cpaSales, null, null, false )];
        const expected = '<li>name : ~10% (Max reward: 110 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel , maxRewardLabel);

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 10, 20, 20, rewardType.cpc, 'customerType', 'customerTypeName', true )];
        const expected = '<li>type: customerTypeName - name (20 IDR)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 10, 20,20, rewardType.cpaFixed, 'customerType', 'customerTypeName', false )];
        const expected = '<li>type: customerTypeName - name (~20 IDR)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 10, 10,null, rewardType.cpc, 'customerType', 'customerTypeName', true )];
        const expected = '<li>type: customerTypeName - name (10 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 10, 10,null, rewardType.cpaFixed, 'customerType', 'customerTypeName', false )];
        const expected = '<li>type: customerTypeName - name (~10 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );
} );
