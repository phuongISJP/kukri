import { RewardBoundaryPipe } from './../../../app/shared/pipes';
import { RewardDetails } from './../../../app/shared/models';
import { TestBed, inject } from '@angular/core/testing';
import { LocalizationService } from './../../../app/shared';

class MockLocalizationService {
    localize(): string {
        return "";
    }
}

describe( 'RewardBoundaryPipe', () => {
    let underTest: RewardBoundaryPipe;
    const mockLocalizationService = new MockLocalizationService();

    beforeEach(() => {
        TestBed.configureTestingModule( {
            providers: [
                { provide: LocalizationService, useValue: mockLocalizationService }
            ]
        });
    });

    beforeEach( inject( [LocalizationService],
        ( localizationService: LocalizationService) => {
            underTest = new RewardBoundaryPipe( localizationService);
        }) );

    it( 'Method transform SHOULD set return correct data WHEN rewards just have fix amount', () => {
        // given
        const reward1: RewardDetails = new RewardDetails();
        const reward2: RewardDetails = new RewardDetails();
        const rewards: RewardDetails[] = [reward1, reward2];
        const countryCode = 'ID';
        const rewardDisplayKey = ' Reward';
        const expectedRewardPrice = 'Rp600 ~ 720';
        const expectedRewardRate = '';
        const expected = 'Rp600 ~ 720 Reward';
        spyOn( underTest, 'formatRewardPrice' ).and.returnValue( expectedRewardPrice );
        spyOn( underTest, 'formatRewardRate' ).and.returnValue( expectedRewardRate );
        spyOn( underTest, 'formatRewardDisplayKey' ).and.returnValue( rewardDisplayKey );

        // when
        const actual = underTest.transform( rewards, countryCode, rewardDisplayKey );

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method transform SHOULD set return correct data WHEN rewards just have amount sold', () => {
        // given
        let reward1: RewardDetails = new RewardDetails();
        reward1.rate = 0.5;
        let reward2: RewardDetails = new RewardDetails();
        reward2.rate = 0.5;
        const rewards: RewardDetails[] = [reward1, reward2];
        const countryCode = 'ID';
        const rewardDisplayKey = ' Reward';
        const expectedRewardPrice = 'Rp600 ~ 720';
        const expectedRewardRate = ' (5~6%)';
        const expected = 'Rp600 ~ 720 Reward (5~6%)';
        spyOn( underTest, 'formatRewardPrice' ).and.returnValue( expectedRewardPrice );
        spyOn( underTest, 'formatRewardRate' ).and.returnValue( expectedRewardRate );
        spyOn( underTest, 'formatRewardDisplayKey' ).and.returnValue( rewardDisplayKey );

        // when
        const actual = underTest.transform( rewards, countryCode, rewardDisplayKey );

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method transform SHOULD set return correct data WHEN rewards have fix amount and amount sold', () => {
        // given
        const reward1: RewardDetails = new RewardDetails();
        let reward2: RewardDetails = new RewardDetails();
        reward2.rate = 0.5;
        const rewards: RewardDetails[] = [reward1, reward2];
        const fixAmount: RewardDetails[] = [reward1];
        const amountSold: RewardDetails[] = [reward2];
        const countryCode = 'ID';
        const rewardDisplayKey = ' Reward';
        const currency = 'Rp';
        const expectedRewardPrice = 'Rp600 ~ 720';
        const expectedRewardRate = ' (5~6%)';
        const expected = 'Rp600 ~ 720 Reward<br>Rp600 ~ 720 Reward (5~6%)';
        spyOn( underTest, 'formatRewardPrice' ).withArgs( fixAmount, countryCode, currency ).and.returnValue( expectedRewardPrice )
            .withArgs( amountSold, countryCode, currency ).and.returnValue( expectedRewardPrice );
        spyOn( underTest, 'formatRewardRate' ).withArgs( amountSold ).and.returnValue( expectedRewardRate )
            .withArgs( fixAmount ).and.returnValue( '' );
        spyOn( underTest, 'formatRewardDisplayKey' ).and.returnValue( rewardDisplayKey );

        // when
        const actual = underTest.transform( rewards, countryCode, rewardDisplayKey );

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method transform SHOULD return empty string WHEN rewards is empty', () => {
        // given
        const rewards: RewardDetails[] = [];
        const countryCode = 'ID';
        const rewardDisplayKey = ' Reward';
        const expected = '';
        spyOn( underTest, 'formatRewardDisplayKey' ).and.returnValue( rewardDisplayKey );

        // when
        const actual = underTest.transform( rewards, countryCode, rewardDisplayKey );

        // then
        expect( expected ).toEqual( actual );
    } );

    it( 'Method formatRewardPrice SHOULD return correct data WHEN maxReward is not zero', () => {
        // given
        const reward1: RewardDetails = new RewardDetails();
        const reward2: RewardDetails = new RewardDetails();
        const rewards: RewardDetails[] = [reward1, reward2];
        const countryCode = 'ID';
        const curency = 'Rp';
        const expected = 'Rp600~700';
        spyOn( underTest, 'formatAmount' ).and.returnValues( 600, 700 );
        spyOn( Math, 'min' ).and.returnValue( 600 );
        spyOn( Math, 'max' ).and.returnValue( 700 );
        

        // when
        const actual = underTest.formatRewardPrice( rewards, countryCode, curency );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method formatRewardPrice SHOULD return empty string WHEN maxReward is zero', () => {
        // given
        const rewards: RewardDetails[] = [];
        const countryCode = 'ID';
        const curency = 'Rp';
        const expected = '';
        spyOn( Math, 'min' ).and.returnValue( 0 );
        spyOn( Math, 'max' ).and.returnValue( 0 );

        // when
        const actual = underTest.formatRewardPrice( rewards, countryCode, curency );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method formatRewardRate SHOULD return correct data WHEN maxRate is not zero', () => {
        // given
        const reward1: RewardDetails = new RewardDetails();
        const reward2: RewardDetails = new RewardDetails();
        const rewards: RewardDetails[] = [reward1, reward2];
        const expected = ' (5~6%)';
        spyOn( underTest, 'getPercentage' ).and.returnValues( 5, 6 );

        // when
        const actual = underTest.formatRewardRate( rewards );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method formatRewardRate SHOULD return empty string WHEN maxRate is zero', () => {
        // given
        const rewards: RewardDetails[] = [];
        const expected = '';
        spyOn( Math, 'min' ).and.returnValue( 0 );
        spyOn( Math, 'max' ).and.returnValue( 0 );

        // when
        const actual = underTest.formatRewardRate( rewards );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method formatAmount SHOULD return correct data WHEN amount is not null', () => {
        // given
        const amount = 1024.01;
        const curency = 'Rp';
        const expected = 'Rp1.025';
        spyOn( underTest, 'roundAmount' ).and.returnValue( 'Rp1.025' );

        // when
        const actual = underTest.formatAmount( amount, curency );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method formatAmount SHOULD return empty string WHEN amount is null', () => {
        // given
        const amount = null;
        const curency = 'Rp';
        const expected = '';

        // when
        const actual = underTest.formatAmount( amount, curency );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method roundAmount SHOULD return correct data WHEN countryCode is MY', () => {
        // given
        const amount = 1024.016;
        const countryCode = 'MY';
        const expected = '1024.02';

        // when
        const actual = underTest.roundAmount( amount, countryCode );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method roundAmount SHOULD return correct data WHEN countryCode is SG', () => {
        // given
        const amount = 1024.016;
        const countryCode = 'SG';
        const expected = '1024.02';

        // when
        const actual = underTest.roundAmount( amount, countryCode );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method roundAmount SHOULD return correct data WHEN countryCode is TH and is double', () => {
        // given
        const amount = 1024.016;
        const countryCode = 'TH';
        const expected = '1024.02';
        spyOn( underTest, 'isDouble' ).and.returnValue( true );

        // when
        const actual = underTest.roundAmount( amount, countryCode );

        // then
        expect( expected ).toEqual( actual );
    });

    it( 'Method roundAmount SHOULD return correct data WHEN countryCode is not in MY, SG, TH and is not double', () => {
        // given
        const amount = 1024.016;
        const countryCode = 'ID';
        const expected = '1025';

        // when
        const actual = underTest.roundAmount( amount, countryCode );

        // then
        expect( expected ).toEqual( actual );
    });

    
    it( 'Method formatRewardDisplayKey SHOULD return correct string WHEN called', () => {
        // given
        const rewardKey = 'Reward'
        const expectedRewardKey = ' Reward'
        spyOn( mockLocalizationService, 'localize' ).withArgs(rewardKey).and.returnValue(rewardKey);

        // when
        const actual = underTest.formatRewardDisplayKey( rewardKey );

        // then
        expect( expectedRewardKey ).toEqual( actual );
    });
});
