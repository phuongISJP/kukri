import { Reward, rewardType } from 'src/app';
import { CategoryRewardsPipe } from '../../../../app/shared/pipes/common/category-rewards.pipe';

describe( 'RewardsPipe', () => {

    const underTest: CategoryRewardsPipe = new CategoryRewardsPipe();
    const merchantCurrencyCode: string = 'USD';
    const publisherCurrencyCode: string = 'IDR';
    const customerTypeLabel: string = 'type';

    it( 'Method transform SHOULD return zero WHEN given Rewards is undefined', () => {
        // given 
        const rewards: Reward[] = undefined;
        const expected = '';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and rewardByPublisherCurrency is null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 11, null, rewardType.cpaSales, null, null, true )];
        const expected = '<li>name (11%)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 22, 222, rewardType.cpaFixed, null, null, false )];
        const expected = '<li>name (222 IDR)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and rewardByPublisherCurrency is null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 33, null, rewardType.cpaFixed, null, null, false )];
        const expected = '<li>name (33 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );
} );