
import { RewardSummary, rewardType } from 'src/app';
import { RewardSummaryPipe } from '../../../../app/shared/pipes/common/reward-summary.pipe';

describe( 'RewardSummaryPipe', () => {

    const underTest: RewardSummaryPipe = new RewardSummaryPipe();
    const merchantCurrencyCode: string = 'USD';
    const publisherCurrencyCode: string = 'IDR';

    it( 'Method transform SHOULD return zero WHEN given rewardSummary is undefined', () => {
        // given 
        const rewardSummary: RewardSummary = undefined;
        const expected = '';

        // when
        const actual = underTest.transform( rewardSummary, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameReward is true', () => {
        // given 
        const rewardSummary: RewardSummary = new RewardSummary( 10, null, rewardType.cpaSales, true );
        const expected = '(10%)';

        // when
        const actual = underTest.transform( rewardSummary, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameReward is false', () => {
        // given 
        const rewardSummary: RewardSummary = new RewardSummary( 10, null, rewardType.cpaSales, false );
        const expected = '(~10%)';

        // when
        const actual = underTest.transform( rewardSummary, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameReward is true and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewardSummary: RewardSummary = new RewardSummary( 10, 20, rewardType.cpc, true );
        const expected = '(20 IDR)';

        // when
        const actual = underTest.transform( rewardSummary, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameReward is false and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewardSummary: RewardSummary = new RewardSummary( 10, 20, rewardType.cpaFixed, false );
        const expected = '(~20 IDR)';

        // when
        const actual = underTest.transform( rewardSummary, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameReward is true and rewardByPublisherCurrency is null', () => {
        // given 
        const rewardSummary: RewardSummary = new RewardSummary( 10, null, rewardType.cpc, true );
        const expected = '(10 USD)';

        // when
        const actual = underTest.transform( rewardSummary, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameReward is false and rewardByPublisherCurrency is null', () => {
        // given 
        const rewardSummary: RewardSummary = new RewardSummary( 10, null, rewardType.cpaFixed, false );
        const expected = '(~10 USD)';

        // when
        const actual = underTest.transform( rewardSummary, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    } );
} );