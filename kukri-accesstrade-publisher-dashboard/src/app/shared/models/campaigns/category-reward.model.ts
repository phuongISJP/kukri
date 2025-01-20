import { UpsizedReward } from './upsized-reward.model';
import { Reward } from './reward.model';

export class CategoryReward extends UpsizedReward {
    id: string;

    constructor( id: string,
                 type: string,
                 name: string,
                 previousReward: number,
                 reward: number,
                 customerType: string,
                 targetTimeFrom: string,
                 targetTimeTo: string,
                 isExpired: boolean ) {
        super( type, name, previousReward, reward, customerType, targetTimeFrom, targetTimeTo, isExpired );
        this.id = id;
    }
}

export class CategoryRewards {
    maxReward: Reward;
    allCategoryRewards: CategoryReward[];

    constructor( reward: Reward, allCategoryRewards: CategoryReward[] ) {
        this.maxReward = reward;
        this.allCategoryRewards = allCategoryRewards;
    }
}
