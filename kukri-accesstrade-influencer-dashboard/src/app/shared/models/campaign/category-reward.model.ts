import { Reward } from "./reward.model";

export class CategoryReward {
    maxReward: Reward;
    allCategoryRewards: Reward[];

    constructor( maxReward: Reward, allCategoryRewards: Reward[]) {
        this.maxReward = maxReward;
        this.allCategoryRewards = allCategoryRewards;
    }
}