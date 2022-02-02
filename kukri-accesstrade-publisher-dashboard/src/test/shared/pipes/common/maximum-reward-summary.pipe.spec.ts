
import { RewardSummarries, rewardType } from 'src/app';
import { MaximumRewardsSummariesPipe } from '../../../../app/shared/pipes/common/maximum-reward-summary.pipe';

describe( 'MaximumRewardsSummariesPipe', () => {

    const underTest: MaximumRewardsSummariesPipe = new MaximumRewardsSummariesPipe();
    const merchantCurrencyCode: string = 'USD';
    const publisherCurrencyCode: string = 'IDR';

    it( 'Method transform SHOULD return zero WHEN given rewardSummarries is undefined', () => {
        // given 
        const rewards: RewardSummarries[] = undefined;
        const expected = '';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameRewardAmount is true', () => {
        // given 
        const rewards = [new RewardSummarries( rewardType.cpaSales, 10, null, true )];
        const expected = '10%';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is cpaSales and isAllSameRewardAmount is false', () => {
        // given 
        const rewards = [new RewardSummarries( rewardType.cpaSales, 10, null, false )];
        const expected = '~10%';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewards = [new RewardSummarries( rewardType.cpc, 20, null, true )];
        const expected = '20 USD';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is not null', () => {
        // given 
        const rewards = [new RewardSummarries( rewardType.cpaFixed, 19, 20, false )];
        const expected = '~20 IDR';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is true and rewardByPublisherCurrency is null', () => {
        // given 
        const rewards = [new RewardSummarries( rewardType.cpc, 10, null, true )];
        const expected = '10 USD';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN rewardType is not cpaSales and isAllSameRewardAmount is false and rewardByPublisherCurrency is null', () => {
        // given 
        const rewards = [new RewardSummarries( rewardType.cpaFixed, 10, null, false )];
        const expected = '~10 USD';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });

    it( 'Method transform SHOULD return correct reward format WHEN two rewardType exist', () => {
        // given 
        const rewards = [new RewardSummarries( rewardType.cpaFixed, 10, null, false ), new RewardSummarries( rewardType.cpaSales, 10, null, true )];
        const expected = '~10 USD & 10%';

        // when
        const actual = underTest.transform( rewards, merchantCurrencyCode, publisherCurrencyCode );

        // then
        expect( actual ).toEqual( expected );
    });
});