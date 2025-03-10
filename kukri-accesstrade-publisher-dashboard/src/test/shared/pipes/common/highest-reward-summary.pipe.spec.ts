import { HighestRewardSummaries, rewardType } from 'src/app';
import {
    HighestRewardSummariesPipe
} from '../../../../app/shared/pipes/common/highest-reward-summary.pipe';

describe( 'HighestRewardSummariesPipe', () => {

    const underTest: HighestRewardSummariesPipe = new HighestRewardSummariesPipe();
    const merchantCurrencyCode: string = 'USD';
    const publisherCurrencyCode: string = 'IDR';

    it( 'Method transform SHOULD return zero WHEN given rewardSummaries is undefined', () => {
        // given 
        const highestRewardSummaries: HighestRewardSummaries[] = undefined;
        const expected = '';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameRewardAmount is true', () => {
        // given 
        const highestRewardSummaries = [new HighestRewardSummaries( rewardType.cpaSales, 10, null, true )];
        const expected = '10%';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameRewardAmount is false', () => {
        // given 
        const highestRewardSummaries = [new HighestRewardSummaries( rewardType.cpaSales, 10, null, false )];
        const expected = '~10%';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is not null', () => {
        // given 
        const highestRewardSummaries = [new HighestRewardSummaries( rewardType.cpc, 20, null, true )];
        const expected = '20 USD';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is not null', () => {
        // given 
        const highestRewardSummaries = [new HighestRewardSummaries( rewardType.cpaFixed, 19, 20, false )];
        const expected = '~20 IDR';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is null', () => {
        // given 
        const highestRewardSummaries = [new HighestRewardSummaries( rewardType.cpc, 10, null, true )];
        const expected = '10 USD';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is null', () => {
        // given 
        const highestRewardSummaries = [new HighestRewardSummaries( rewardType.cpaFixed, 10, null, false )];
        const expected = '~10 USD';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN two rewardType exist', () => {
        // given 
        const highestRewardSummaries = [new HighestRewardSummaries( rewardType.cpaFixed, 10, null, false ), new HighestRewardSummaries( rewardType.cpaSales, 10, null, true )];
        const expected = '~10 USD & 10%';

        // when
        const actual = underTest.transform( highestRewardSummaries, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });
});
