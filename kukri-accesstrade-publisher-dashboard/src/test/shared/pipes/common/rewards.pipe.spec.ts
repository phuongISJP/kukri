import { Reward, rewardType } from 'src/app';
import { RewardsPipe } from '../../../../app';

describe( 'RewardsPipe Test', () => {

    const underTest: RewardsPipe = new RewardsPipe();
    const merchantCurrencyCode = 'USD';
    const publisherCurrencyCode = 'IDR';
    const customerTypeLabel = 'type';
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
        const rewards = [new Reward( 'id', rewardType.cpaSales, 'name', 10,
            null, '2024-03-06 00:00:00', '2024-03-15 23:59:59', true, true )];
        const expected = '<li>name (10%)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameRewardAmount is false', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpaSales, 'name', 10, null,
            '2024-03-06 00:00:00', '2024-03-15 23:59:59', false, false )];
        const expected = '<li>name : ~10% (Max reward: 110 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel , maxRewardLabel);

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is not null', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpc, 'name', 10, 'customerType',
            '2024-03-06 00:00:00', '2024-03-15 23:59:59', false, true, 20, 'customerTypeName' )];
        const expected = '<li>type: customerTypeName - name (20 IDR)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is not null', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpaFixed, 'name', 10, 'customerType',
            '2024-03-06 00:00:00', '2024-03-15 23:59:59',
            false, false, 20, 'customerTypeName' )];
        const expected = '<li>type: customerTypeName - name (~20 IDR)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is null', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpc, 'name', 10, 10,null,
            '2024-03-06 00:00:00', '2024-03-15 23:59:59', false, true, null, 'customerTypeName' )];
        const expected = '<li>type: customerTypeName - name (10 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is null', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpaFixed, 'name', 10, 10,null,
            '2024-03-06 00:00:00', '2024-03-15 23:59:59', false, false, null, 'customerTypeName' )];
        const expected = '<li>type: customerTypeName - name (~10 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel, maxRewardLabel );

        // then
        expect( actual ).toEqual( expected );
    } );
} );
