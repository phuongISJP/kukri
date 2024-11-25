export class Reward {
    id: string;
    name: string;
    reward: number;
    maxPublisherReward: number;
    rewardByPublisherCurrency: number;
    type: string;
    customerType: string;
    customerTypeName: string;
    isAllSameRewardAmount: boolean;

    constructor( id: string, name: string = '', reward: number, maxPublisherReward: number,
                 rewardByPublisherCurrency: number, type: string, customerType: string,
                 customerTypeName: string, isAllSameRewardAmount: boolean ) {
        this.id = id;
        this.name = name;
        this.reward = reward;
        this.maxPublisherReward = maxPublisherReward;
        this.rewardByPublisherCurrency = rewardByPublisherCurrency;
        this.type = type;
        this.customerType = customerType;
        this.customerTypeName = customerTypeName;
        this.isAllSameRewardAmount = isAllSameRewardAmount
    }
}