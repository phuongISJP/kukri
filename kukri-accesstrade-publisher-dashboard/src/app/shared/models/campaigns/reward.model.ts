import { UpsizedReward } from './upsized-reward.model';

export class Reward extends UpsizedReward {
    public id: string;
    public name: string;
    public reward: number;
    public maxPublisherReward?: number;
    public rewardByPublisherCurrency?: number;
    public type: string;
    public customerType: string;
    public customerTypeName?: string;
    public isAllSameRewardAmount?: boolean;
    public isExpired?: boolean;
    public targetTimeFrom?: string;
    public targetTimeTo?: string;

    constructor(
        id: string,
        type: string,
        name: string,
        reward: number,
        customerType: string,
        targetTimeFrom?: string,
        targetTimeTo?: string,
        isExpired?: boolean,
        isAllSameRewardAmount?: boolean,
        rewardByPublisherCurrency?: number,
        customerTypeName?: string,
        maxPublisherReward?: number
    ) {
        super(type, name, reward, customerType, targetTimeFrom, targetTimeTo, isExpired);
        this.id = id;
        this.name = name;
        this.reward = reward;
        this.type = type;
        this.customerType = customerType;
        this.targetTimeFrom = targetTimeFrom;
        this.targetTimeTo = targetTimeTo;
        this.isExpired = isExpired;
        this.isAllSameRewardAmount = isAllSameRewardAmount;
        this.rewardByPublisherCurrency = rewardByPublisherCurrency;
        this.customerTypeName = customerTypeName;
        this.maxPublisherReward = maxPublisherReward;
    }
}
