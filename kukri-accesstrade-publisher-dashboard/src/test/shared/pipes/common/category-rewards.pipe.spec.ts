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
        const rewards = [new Reward( 'id', 'name', 11, 111, null, rewardType.cpaSales, null, null, false, null, null, null )];
        const expected = '<li>name: 11% (type: 111 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 22, 222, 222, rewardType.cpaFixed, null, null, false, null, null, null )];
        const expected = '<li>name (222 IDR)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and rewardByPublisherCurrency is null', () => {
        // given 
        const rewards = [new Reward( 'id', 'name', 33, 333, null, rewardType.cpaFixed, null, null, false, null, null, null )];
        const expected = '<li>name (33 USD)</li>';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode, customerTypeLabel );

        // then
        expect( actual ).toEqual( expected );
    } );
} );
