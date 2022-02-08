export class HighestRewardSummaries {
    type: string;
    reward: number;
    rewardByPublisherCurrency: number;
    isAllSameRewardAmount: boolean;

    constructor( type: string, reward: number,
        rewardByPublisherCurrency: number, isAllSameRewardAmount: boolean ) {
        this.type = type;
        this.reward = reward;
        this.rewardByPublisherCurrency = rewardByPublisherCurrency;
        this.isAllSameRewardAmount = isAllSameRewardAmount
    }
}