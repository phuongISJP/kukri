import { Reward, rewardType } from 'src/app';
import {
    CategoryRewardsPipe
} from '../../../../app';

describe( 'CategoryRewardsPipe Test', () => {

    const underTest: CategoryRewardsPipe = new CategoryRewardsPipe();
    const merchantCurrencyCode = 'USD';
    const publisherCurrencyCode = 'IDR';
    const customerTypeLabel = 'type';
    const maxRewardLabel: string = 'Max reward';

    it( 'Method transform SHOULD return zero WHEN given Rewards is undefined', () => {
        // given
        const rewards: Reward[] = undefined;
        const expected = '';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and rewardByPublisherCurrency is null', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpaSales, 'name', 11, null,
            '2024-03-06 00:00:00', '2024-03-15 23:59:59', false, null, 11, 'customerTypeName' )];
        const expected = '<li>name (11%)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and rewardByPublisherCurrency is not null', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpaFixed, 'name', 22, '',
            '2024-03-06 00:00:00', '2024-03-15 23:59:59', null, null, 222 )];
        const expected = '<li>name (222 IDR)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and rewardByPublisherCurrency is null', () => {
        // given
        const rewards = [new Reward( 'id', rewardType.cpaFixed, 'name', 33,
            customerTypeLabel, '2024-03-06 00:00:00', '2024-03-15 23:59:59', false
        )];
        const expected = '<li>name (33 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel );

        // then
        expect( actual ).toEqual( expected );
    } );
} );
