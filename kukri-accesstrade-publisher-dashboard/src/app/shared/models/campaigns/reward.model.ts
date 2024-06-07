import { UpsizedReward } from './upsized-reward.model';

export class Reward extends UpsizedReward {
    public id: string;
    public isAllSameRewardAmount?: boolean;
    public customerTypeName?: string;
    public rewardByPublisherCurrency?: number;

    constructor(
        id: string,
        type: string,
        name: string,
        reward: number,
        customerType: string,
        targetTimeFrom: string,
        targetTimeTo: string,
        isExpired: boolean,
        isAllSameRewardAmount?: boolean,
        rewardByPublisherCurrency?: number,
        customerTypeName?: string
    ) {
        super( type, name, reward, customerType, targetTimeFrom, targetTimeTo, isExpired );
        this.id = id;
        this.rewardByPublisherCurrency = rewardByPublisherCurrency;
        this.customerType = customerType;
        this.customerTypeName = customerTypeName;
        this.isAllSameRewardAmount = isAllSameRewardAmount;
    }
}
