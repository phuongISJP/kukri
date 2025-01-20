export class Reward {
    id: string;
    name: string;
    previousReward: number;
    reward: number;
    maxPublisherReward: number;
    rewardByPublisherCurrency: number;
    type: string;
    customerType: string;
    customerTypeName: string;
    isAllSameRewardAmount: boolean;
    targetTimeFrom: string;
    targetTimeTo: string;
    isExpired: boolean;

    constructor( id: string, name: string, previousReward: number, reward: number, maxPublisherReward: number, rewardByPublisherCurrency: number, type: string, customerType: string, customerTypeName: string, isAllSameRewardAmount: boolean, targetTimeFrom: string, targetTimeTo: string, isExpired: boolean ) {
        this.id = id;
        this.name = name;
        this.previousReward = previousReward;
        this.reward = reward;
        this.maxPublisherReward = maxPublisherReward;
        this.rewardByPublisherCurrency = rewardByPublisherCurrency;
        this.type = type;
        this.customerType = customerType;
        this.customerTypeName = customerTypeName;
        this.isAllSameRewardAmount = isAllSameRewardAmount;
        this.targetTimeFrom = targetTimeFrom;
        this.targetTimeTo = targetTimeTo;
        this.isExpired = isExpired;
    }
}
