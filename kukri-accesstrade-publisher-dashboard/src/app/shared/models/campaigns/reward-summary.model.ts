export class RewardSummary {
    reward: number;
    rewardByPublisherCurrency: number;
    type: string;
    isAllSameReward:boolean;

    constructor( reward: number, rewardByPublisherCurrency: number, type: string,
        isAllSameReward: boolean ) {
        this.reward = reward;
        this.rewardByPublisherCurrency = rewardByPublisherCurrency;
        this.type = type;
        this.isAllSameReward = isAllSameReward;
    }
}